/*!
 * mongory-js v0.4.0 (MIT License) - Zero-dependency Browser/Node UMD Bundle
 * Source: https://github.com/mongoryhq/mongory-js
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  }
  if (root) {
    root.Mongory = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this), function () {
  var __modules = {
  "./combinators.js": function(exports, require, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.and = and;
exports.or = or;
exports.nor = nor;
exports.not = not;
const compare_js_1 = require("./utils/compare.js");
const guards_js_1 = require("./utils/guards.js");
const object_js_1 = require("./utils/object.js");
function clonePlainObject(src) {
    const out = {};
    for (const k of (0, object_js_1.sortedOwnKeys)(src)) {
        (0, object_js_1.setOwnProp)(out, k, src[k]);
    }
    return out;
}
function isPureOpMap(v) {
    if (!(0, guards_js_1.isPlainObject)(v)) {
        return false;
    }
    const keys = Object.keys(v);
    if (keys.length === 0) {
        return false;
    }
    for (const k of keys) {
        if (!k.startsWith("$") || k === "$regex" || k === "$options") {
            return false;
        }
    }
    return true;
}
function mapsCompatible(a, b) {
    for (const k of Object.keys(b)) {
        if (Object.hasOwn(a, k) && !(0, compare_js_1.valuesEqual)(a[k], b[k])) {
            return false;
        }
    }
    return true;
}
function mergeNewMaps(a, b) {
    const out = clonePlainObject(a);
    for (const k of (0, object_js_1.sortedOwnKeys)(b)) {
        (0, object_js_1.setOwnProp)(out, k, b[k]);
    }
    return out;
}
function appendUniqueDoc(list, doc) {
    for (const existing of list) {
        if ((0, compare_js_1.valuesEqual)(existing, doc)) {
            return;
        }
    }
    list.push(doc);
}
function appendFlattenedAnd(out, c) {
    if (!(0, guards_js_1.isPlainObject)(c)) {
        return;
    }
    const keys = (0, object_js_1.sortedOwnKeys)(c);
    if (keys.length === 0) {
        return;
    }
    const hasAnd = Object.hasOwn(c, "$and");
    if (!hasAnd || !Array.isArray(c.$and) || !c.$and.every((item) => item === null || item === undefined || (0, guards_js_1.isPlainObject)(item))) {
        out.push(c);
        return;
    }
    if (keys.length > 1) {
        const rest = {};
        for (const k of keys) {
            if (k !== "$and") {
                (0, object_js_1.setOwnProp)(rest, k, c[k]);
            }
        }
        out.push(rest);
    }
    for (const sub of c.$and) {
        appendFlattenedAnd(out, sub);
    }
}
function appendFlattenedOr(out, c) {
    if (c === null || c === undefined || !(0, guards_js_1.isPlainObject)(c)) {
        return false;
    }
    const keys = (0, object_js_1.sortedOwnKeys)(c);
    if (keys.length === 0) {
        return true;
    }
    if (keys.length === 1 &&
        keys[0] === "$or" &&
        Array.isArray(c.$or) &&
        c.$or.every((item) => item === null || item === undefined || (0, guards_js_1.isPlainObject)(item))) {
        for (const sub of c.$or) {
            if (appendFlattenedOr(out, sub)) {
                return true;
            }
        }
        return false;
    }
    appendUniqueDoc(out, clonePlainObject(c));
    return false;
}
/**
 * Combines multiple query conditions with conjunction semantics without mutating
 * caller objects:
 * - `null`, `undefined`, and `{}` act as identity elements and are omitted.
 * - Nested `$and` arrays are flattened.
 * - Disjoint keys and compatible pure-`$` operator subdocuments (`$gte` + `$lte`,
 *   excluding coupled `$regex`/`$options`) are merged.
 * - Identical clauses are deduplicated; conflicting keys remain inside `$and`.
 */
function and(...conditions) {
    const flat = [];
    for (const c of conditions) {
        appendFlattenedAnd(flat, c);
    }
    const merged = {};
    const conflicts = [];
    for (const clause of flat) {
        for (const k of (0, object_js_1.sortedOwnKeys)(clause)) {
            const sv = clause[k];
            if (!Object.hasOwn(merged, k)) {
                (0, object_js_1.setOwnProp)(merged, k, sv);
                continue;
            }
            const dv = merged[k];
            if ((0, compare_js_1.valuesEqual)(dv, sv)) {
                continue;
            }
            if (isPureOpMap(dv) && isPureOpMap(sv) && mapsCompatible(dv, sv)) {
                (0, object_js_1.setOwnProp)(merged, k, mergeNewMaps(dv, sv));
                continue;
            }
            const conflict = {};
            (0, object_js_1.setOwnProp)(conflict, k, sv);
            appendUniqueDoc(conflicts, conflict);
        }
    }
    if (conflicts.length === 0) {
        return merged;
    }
    if (Object.keys(merged).length === 0 && conflicts.length === 1) {
        return clonePlainObject(conflicts[0]);
    }
    (0, object_js_1.setOwnProp)(merged, "$and", conflicts);
    return merged;
}
/**
 * Combines multiple query conditions with disjunction semantics without mutating
 * caller objects:
 * - `null` and `undefined` are skipped as omitted branches.
 * - An explicit empty object `{}` represents match-all and absorbs the disjunction to `{}`.
 * - Nested `$or` arrays are flattened and branches deduplicated.
 * - When no non-null branches remain, returns `{ $or: [] }` (fail-closed, matches nothing).
 */
function or(...conditions) {
    const branches = [];
    for (const c of conditions) {
        if (appendFlattenedOr(branches, c)) {
            return {};
        }
    }
    if (branches.length === 0) {
        return { $or: [] };
    }
    if (branches.length === 1) {
        return branches[0];
    }
    return { $or: branches };
}
/**
 * Combines multiple query conditions with `$nor` (none-of) semantics without mutating
 * caller objects:
 * - `null` and `undefined` are skipped as omitted branches.
 * - Nested `$or` arrays are flattened (`!(A || (B || C)) === !(A || B || C)`) and
 *   identical branches are deduplicated.
 * - An explicit empty object `{}` matches everything, so `$nor` collapses to `{ $nor: [{}] }`
 *   (matches nothing).
 * - When no non-null branches remain, returns `{ $nor: [] }` (vacuously matches everything).
 */
function nor(...conditions) {
    const branches = [];
    for (const c of conditions) {
        if (appendFlattenedOr(branches, c)) {
            return { $nor: [{}] };
        }
    }
    return { $nor: branches };
}
/**
 * Negates a query condition with `$not` without mutating the caller object.
 * `null`, `undefined`, and `{}` negate match-all to `{ $not: {} }` (matches nothing).
 */
function not(condition) {
    if (condition === null || condition === undefined || !(0, guards_js_1.isPlainObject)(condition)) {
        return { $not: {} };
    }
    return { $not: clonePlainObject(condition) };
}
  },
  "./compile/context.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile (compilation context & limit tracking)
 *
 * Tracks recursion depth, node budget, field-path nesting, and operator
 * builder hooks during query compilation. Never used during hot-path matching.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompileContext = void 0;
exports.invalidCondition = invalidCondition;
const errors_js_1 = require("../errors.js");
class CompileContext {
    cfg;
    hooks;
    builders;
    enforceLimits;
    depth = 0;
    nodes = 0;
    fieldDepth = 0;
    constructor(cfg, hooks, builders, enforceLimits = true) {
        this.cfg = cfg;
        this.hooks = hooks;
        this.builders = builders;
        this.enforceLimits = enforceLimits;
    }
    withoutLimits() {
        if (!this.cfg.hasExtensions()) {
            return undefined;
        }
        return new CompileContext(this.cfg, this.hooks, this.builders, false);
    }
    hasConverters() {
        return this.cfg.hasConverters();
    }
    addNode() {
        if (!this.enforceLimits || this.cfg.maxNodes <= 0) {
            return;
        }
        if (this.nodes >= this.cfg.maxNodes) {
            throw new errors_js_1.MongoryLimitExceededError(`mongory: invalid condition: matcher node count exceeds max nodes ${this.cfg.maxNodes}`);
        }
        this.nodes++;
    }
    addNodeMatcher(node) {
        this.addNode();
        return node;
    }
    enter() {
        const prev = this.depth;
        this.depth++;
        if (this.enforceLimits && this.cfg.maxDepth > 0 && this.depth > this.cfg.maxDepth) {
            throw new errors_js_1.MongoryLimitExceededError(`mongory: invalid condition: condition depth ${this.depth} exceeds max depth ${this.cfg.maxDepth}`);
        }
        return prev;
    }
    leave(prev) {
        this.depth = prev;
    }
    inField() {
        return this.fieldDepth > 0;
    }
    enterField() {
        this.fieldDepth++;
    }
    leaveField() {
        if (this.fieldDepth > 0) {
            this.fieldDepth--;
        }
    }
    resetField() {
        const saved = this.fieldDepth;
        this.fieldDepth = 0;
        return saved;
    }
    restoreField(saved) {
        this.fieldDepth = saved;
    }
}
exports.CompileContext = CompileContext;
function invalidCondition(message) {
    return new errors_js_1.MongoryInvalidConditionError(`mongory: invalid condition: ${message}`);
}
  },
  "./compile/matcher.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile (public compile & one-shot match entrypoints)
 *
 * Bridges option resolution -> condition normalization -> AST compilation
 * -> callable runtime `Matcher<T>`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.compileMatcher = compileMatcher;
exports.matchCondition = matchCondition;
const matcher_js_1 = require("../match/matcher.js");
const options_js_1 = require("../options.js");
const normalize_js_1 = require("./normalize.js");
const tree_js_1 = require("./tree.js");
/**
 * Compiles a Mongory condition once into a callable {@link Matcher}.
 */
function compileMatcher(condition, ...options) {
    const cfg = (0, options_js_1.resolveCompileConfig)(options);
    const doc = (0, normalize_js_1.convertRootCondition)(condition, cfg);
    const root = (0, tree_js_1.compileRoot)(cfg, doc);
    return matcher_js_1.Matcher._fromRoot(root);
}
/**
 * Convenience one-shot compile and evaluate helper.
 */
function matchCondition(condition, record, ...options) {
    return compileMatcher(condition, ...options)(record);
}
  },
  "./compile/negations.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile (field compilation & MongoDB null-negation lifting)
 *
 * Compiles field conditions into `FieldNode`/`ExtFieldNode`, lifting nested
 * null negations (`$ne: null`, `$nin` containing `null`) out to `NotNode` over
 * the full field path so missing parents and arrays match MongoDB semantics.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFieldNode = buildFieldNode;
const composite_js_1 = require("../match/composite.js");
const field_js_1 = require("../match/field.js");
const node_js_1 = require("../match/node.js");
const guards_js_1 = require("../utils/guards.js");
const object_js_1 = require("../utils/object.js");
const path_js_1 = require("../utils/path.js");
/**
 * Compiles a field condition. Null negations (`$ne: null`, `$nin` with a null item), including
 * ones nested under sub-fields, are lifted out and compiled as the negation of their positive
 * form over the whole field path, so missing parents and arrays along the path behave as in
 * MongoDB. Other negative operators are compiled in place.
 */
function buildFieldNode(ctx, field, condition) {
    const { pos, hasPos, negs } = splitNegations(condition);
    if (negs.length === 0) {
        return buildPathFieldNode(ctx, field, condition);
    }
    // Field resolvers may turn non-array objects (e.g. a Map or class instance) into a document,
    // while leaving unhandled objects like Date/RegExp/Uint8Array as non-documents.
    const isDocument = ctx.inField()
        ? undefined
        : ctx.cfg.hasFieldHooks()
            ? (rec) => (0, guards_js_1.isFieldContainer)(rec) ||
                ((0, guards_js_1.isObject)(rec) && ctx.cfg.resolveCustomField(rec, field).handled)
            : guards_js_1.isFieldContainer;
    const children = [];
    if (hasPos) {
        children.push(buildPathFieldNode(ctx, field, pos));
    }
    for (const neg of negs) {
        ctx.addNode();
        children.push(new composite_js_1.NotNode(buildPathFieldNode(ctx, field, neg), isDocument));
    }
    if (children.length === 1) {
        return children[0];
    }
    ctx.addNode();
    (0, node_js_1.sortByPriority)(children);
    return new composite_js_1.AllOfNode(children);
}
/**
 * Separates null negations from a field condition. Each negation is returned in its positive
 * form, re-rooted at the field; `hasPos` is false when nothing else remains. Sub-field
 * conditions are searched recursively; operator arguments are left as is.
 */
function splitNegations(condition) {
    if (!(0, guards_js_1.isPlainObject)(condition)) {
        return { pos: condition, hasPos: true, negs: [] };
    }
    const rest = {};
    const negs = [];
    let hasRest = false;
    for (const key of (0, object_js_1.sortedOwnKeys)(condition)) {
        const value = condition[key];
        if (key === "$ne" && (value === null || value === undefined)) {
            negs.push({ $eq: null });
        }
        else if (key === "$nin" && Array.isArray(value) && value.includes(null)) {
            negs.push({ $in: value });
        }
        else if (key.startsWith("$")) {
            (0, object_js_1.setOwnProp)(rest, key, value);
            hasRest = true;
        }
        else {
            const sub = splitNegations(value);
            for (const n of sub.negs) {
                const wrapped = {};
                (0, object_js_1.setOwnProp)(wrapped, key, n);
                negs.push(wrapped);
            }
            if (sub.hasPos) {
                (0, object_js_1.setOwnProp)(rest, key, sub.pos);
                hasRest = true;
            }
        }
    }
    if (negs.length === 0) {
        return { pos: condition, hasPos: true, negs };
    }
    return { pos: hasRest ? rest : undefined, hasPos: hasRest, negs };
}
/** Compiles a condition without null negations on one field. */
function buildPathFieldNode(ctx, field, condition) {
    ctx.addNode();
    const isNested = ctx.inField();
    ctx.enterField();
    let literal;
    try {
        literal = ctx.hooks.buildLiteral(ctx, condition);
    }
    finally {
        ctx.leaveField();
    }
    const index = (0, path_js_1.parseIndexKey)(field);
    if (ctx.cfg.hasFieldHooks()) {
        return new field_js_1.ExtFieldNode(field, index, literal, isNested, ctx.cfg);
    }
    return new field_js_1.FieldNode(field, index, literal, isNested);
}
  },
  "./compile/normalize.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile (condition normalization & dotted-key expansion)
 *
 * Normalizes raw user condition objects before AST construction:
 * - Rejects circular references & enforces `maxDepth`
 * - Expands dotted keys (`"a.b": 1`) and lifts collisions into `$and`
 * - Snapshots RegExp/Date values and applies registered converters once
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkDepthLimit = checkDepthLimit;
exports.mergeExpandedNode = mergeExpandedNode;
exports.convertRootCondition = convertRootCondition;
const errors_js_1 = require("../errors.js");
const compare_js_1 = require("../utils/compare.js");
const guards_js_1 = require("../utils/guards.js");
const object_js_1 = require("../utils/object.js");
const path_js_1 = require("../utils/path.js");
const regex_js_1 = require("../utils/regex.js");
function checkDepthLimit(depth, maxDepth) {
    if (maxDepth > 0 && depth > maxDepth) {
        throw new errors_js_1.MongoryLimitExceededError(`mongory: invalid condition: condition depth ${depth} exceeds max depth ${maxDepth}`);
    }
}
/**
 * Merges a single dotted-path expansion object `src` into `dst`.
 * Disjoint sub-objects merge recursively; leaf collisions return the residual
 * branch so the caller appends it to `$and` instead of silently overwriting.
 */
function mergeExpandedNode(dst, src) {
    let residual;
    for (const k of (0, object_js_1.sortedOwnKeys)(src)) {
        const sv = src[k];
        if (!Object.hasOwn(dst, k)) {
            (0, object_js_1.setOwnProp)(dst, k, sv);
            continue;
        }
        const dv = dst[k];
        if ((0, compare_js_1.valuesEqual)(dv, sv)) {
            continue;
        }
        if ((0, guards_js_1.isPlainObject)(dv) && (0, guards_js_1.isPlainObject)(sv)) {
            const subResidual = mergeExpandedNode(dv, sv);
            if (subResidual) {
                residual ??= {};
                (0, object_js_1.setOwnProp)(residual, k, subResidual);
            }
            continue;
        }
        residual ??= {};
        (0, object_js_1.setOwnProp)(residual, k, sv);
    }
    return residual;
}
/**
 * Normalizes a top-level condition document:
 * - `null` / `undefined` -> `{}`
 * - Non-document -> throws `MongoryInvalidConditionError`
 * - Rejects circular object/array references
 * - Expands dotted keys while converting leaf collisions into `$and`
 * - Applies registered converters to non-custom-op values once
 * - Enforces `maxDepth`
 */
function convertRootCondition(condition, cfg) {
    if (condition === null || condition === undefined) {
        return {};
    }
    const seen = new Set();
    let target = condition;
    if (cfg.hasConverters()) {
        target = cfg.applyConverter(condition);
        if (target === null || target === undefined) {
            return {};
        }
    }
    if (!(0, guards_js_1.isPlainObject)(target)) {
        throw new errors_js_1.MongoryInvalidConditionError(`mongory: invalid condition: condition must be a plain object, got ${(0, guards_js_1.describeType)(condition)}`);
    }
    if (Object.keys(target).length === 0) {
        return {};
    }
    return normalizeConditionObject(target, 0, cfg, cfg.hasConverters(), seen);
}
function normalizeConditionObject(obj, depth, cfg, applyConv, seen) {
    if (seen.has(obj)) {
        throw new errors_js_1.MongoryInvalidConditionError("mongory: invalid condition: condition contains a cyclic reference");
    }
    seen.add(obj);
    try {
        const out = {};
        const conflicts = [];
        for (const key of (0, object_js_1.sortedOwnKeys)(obj)) {
            const parts = (0, path_js_1.splitKey)(key);
            const nextDepth = depth + parts.length;
            checkDepthLimit(nextDepth, cfg.maxDepth);
            const lastKey = parts[parts.length - 1];
            const rawVal = obj[key];
            let val;
            if (cfg.customOperators.has(lastKey)) {
                // Custom operators receive raw caller arguments intact (B1 invariant).
                val = rawVal;
            }
            else {
                val = normalizeValue(rawVal, nextDepth, cfg, applyConv, seen);
            }
            const residual = mergeExpandedNode(out, (0, path_js_1.expandParts)(parts, val));
            if (residual) {
                conflicts.push(residual);
            }
        }
        if (conflicts.length > 0) {
            if (Object.hasOwn(out, "$and") && Array.isArray(out.$and)) {
                out.$and = [...out.$and, ...conflicts];
            }
            else {
                (0, object_js_1.setOwnProp)(out, "$and", conflicts);
            }
        }
        return out;
    }
    finally {
        seen.delete(obj);
    }
}
function normalizeValue(value, depth, cfg, applyConv, seen) {
    if (applyConv && value !== null && value !== undefined) {
        const converted = cfg.applyConverter(value);
        if (converted !== value) {
            // Apply converter at most once to avoid chained converter cycles (B1).
            return normalizeValue(converted, depth, cfg, false, seen);
        }
    }
    if (value === null || value === undefined || typeof value !== "object") {
        return value;
    }
    if (value instanceof RegExp) {
        return (0, regex_js_1.cloneStatelessRegExp)(value);
    }
    if (value instanceof Date) {
        return new Date(value.getTime());
    }
    if (Array.isArray(value)) {
        if (seen.has(value)) {
            throw new errors_js_1.MongoryInvalidConditionError("mongory: invalid condition: condition contains a cyclic reference");
        }
        seen.add(value);
        try {
            const out = new Array(value.length);
            for (let i = 0; i < value.length; i++) {
                const elem = value[i];
                let elemDepth = depth;
                if (isNestedContainer(elem)) {
                    elemDepth = depth + 1;
                    checkDepthLimit(elemDepth, cfg.maxDepth);
                }
                out[i] = normalizeValue(elem, elemDepth, cfg, applyConv, seen);
            }
            return out;
        }
        finally {
            seen.delete(value);
        }
    }
    if ((0, guards_js_1.isPlainObject)(value)) {
        return normalizeConditionObject(value, depth, cfg, applyConv, seen);
    }
    return value;
}
function isNestedContainer(value) {
    if (value === null || typeof value !== "object") {
        return false;
    }
    return Array.isArray(value) || (0, guards_js_1.isPlainObject)(value);
}
  },
  "./compile/operators/array.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — array operator builders (`$elemMatch`, `$every`, `$size`)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildElemMatchNode = buildElemMatchNode;
exports.registerArrayOperators = registerArrayOperators;
const array_js_1 = require("../../match/array.js");
const guards_js_1 = require("../../utils/guards.js");
const context_js_1 = require("../context.js");
function buildElementCondition(ctx, operator, condition) {
    if (!(0, guards_js_1.isPlainObject)(condition)) {
        throw (0, context_js_1.invalidCondition)(`${operator} needs an object, got ${(0, guards_js_1.describeType)(condition)}`);
    }
    ctx.addNode();
    const savedField = ctx.resetField();
    try {
        return ctx.hooks.buildHashCondition(ctx, condition);
    }
    finally {
        ctx.restoreField(savedField);
    }
}
function buildElemMatchNode(ctx, condition) {
    const inner = buildElementCondition(ctx, "$elemMatch", condition);
    return new array_js_1.ArrayElementsNode("ElemMatch", inner, true);
}
function registerArrayOperators(registry) {
    registry.set("$elemMatch", buildElemMatchNode);
    registry.set("$every", (ctx, condition) => {
        const inner = buildElementCondition(ctx, "$every", condition);
        return new array_js_1.ArrayElementsNode("Every", inner, false);
    });
    registry.set("$size", (ctx, condition) => {
        ctx.addNode();
        const inner = ctx.hooks.buildLiteral(ctx, condition);
        return new array_js_1.SizeNode(inner);
    });
}
  },
  "./compile/operators/compare.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — comparison operator builders (`$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`)
 *
 * Selects primitive fast-path nodes (`src/match/compare_fast.ts`) when safe,
 * falling back to general semantic or converter-aware nodes (`src/match/compare_semantic.ts`).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildNullNode = buildNullNode;
exports.buildEqNode = buildEqNode;
exports.registerCompareOperators = registerCompareOperators;
const compare_fast_js_1 = require("../../match/compare_fast.js");
const compare_semantic_js_1 = require("../../match/compare_semantic.js");
const composite_js_1 = require("../../match/composite.js");
const node_js_1 = require("../../match/node.js");
/** Compiles a null condition, converting record values first when converters are registered. */
function buildNullNode(ctx) {
    return ctx.addNodeMatcher(ctx.hasConverters() ? new compare_semantic_js_1.NullConvNode(ctx.cfg) : new compare_semantic_js_1.NullNode());
}
function buildEqNode(ctx, condition, negate = false) {
    if (ctx.hasConverters()) {
        return ctx.addNodeMatcher(new compare_semantic_js_1.EqConvNode(condition, ctx.cfg, negate));
    }
    if (typeof condition === "string" ||
        typeof condition === "boolean" ||
        (typeof condition === "number" && !Number.isNaN(condition))) {
        return ctx.addNodeMatcher(new compare_fast_js_1.EqScalarNode(condition, negate));
    }
    return ctx.addNodeMatcher(new compare_semantic_js_1.EqNode(condition, negate));
}
function makeOrderBuilder(kind) {
    return (ctx, condition) => {
        let raw;
        if (typeof condition === "number" && !Number.isNaN(condition)) {
            raw = new compare_fast_js_1.OrderNumberNode(kind, condition);
        }
        else if (typeof condition === "string") {
            raw = new compare_fast_js_1.OrderStringNode(kind, condition);
        }
        else if (condition instanceof Date && !Number.isNaN(condition.getTime())) {
            raw = new compare_fast_js_1.OrderDateNode(kind, condition);
        }
        else {
            raw = new compare_semantic_js_1.OrderNode(kind, condition);
        }
        const node = ctx.addNodeMatcher(raw);
        if (ctx.hasConverters()) {
            return new node_js_1.ConvValueNode(ctx.cfg, node);
        }
        return node;
    };
}
function registerCompareOperators(registry) {
    registry.set("$eq", (ctx, cond) => cond === null || cond === undefined ? buildNullNode(ctx) : buildEqNode(ctx, cond, false));
    registry.set("$ne", (ctx, cond) => {
        if (cond === null || cond === undefined) {
            // Not lifted here (e.g. under $not or $elemMatch): negate the null condition.
            ctx.addNode();
            return new composite_js_1.NotNode(buildNullNode(ctx));
        }
        return buildEqNode(ctx, cond, true);
    });
    registry.set("$gt", makeOrderBuilder(compare_semantic_js_1.OrderKind.Gt));
    registry.set("$gte", makeOrderBuilder(compare_semantic_js_1.OrderKind.Gte));
    registry.set("$lt", makeOrderBuilder(compare_semantic_js_1.OrderKind.Lt));
    registry.set("$lte", makeOrderBuilder(compare_semantic_js_1.OrderKind.Lte));
}
  },
  "./compile/operators/composite.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — composite operator builders (`$and`, `$or`, `$nor`, `$not`)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCompositeOperators = registerCompositeOperators;
const composite_js_1 = require("../../match/composite.js");
const node_js_1 = require("../../match/node.js");
const guards_js_1 = require("../../utils/guards.js");
const context_js_1 = require("../context.js");
function buildConditionList(ctx, operator, condition) {
    if (!Array.isArray(condition)) {
        throw (0, context_js_1.invalidCondition)(`${operator} needs an array, got ${(0, guards_js_1.describeType)(condition)}`);
    }
    ctx.addNode();
    const children = [];
    for (let i = 0; i < condition.length; i++) {
        const item = condition[i];
        if (!(0, guards_js_1.isPlainObject)(item)) {
            throw (0, context_js_1.invalidCondition)(`${operator} needs an array of objects, got ${(0, guards_js_1.describeType)(item)}`);
        }
        children.push(ctx.hooks.buildHashCondition(ctx, item));
    }
    (0, node_js_1.sortByPriority)(children);
    return children;
}
function registerCompositeOperators(registry) {
    registry.set("$and", (ctx, condition) => {
        const children = buildConditionList(ctx, "$and", condition);
        const flat = [];
        for (const child of children) {
            if (child instanceof composite_js_1.AllOfNode) {
                for (const sub of child.children) {
                    flat.push(sub);
                }
            }
            else {
                flat.push(child);
            }
        }
        (0, node_js_1.sortByPriority)(flat);
        return new composite_js_1.AllOfNode(flat);
    });
    registry.set("$or", (ctx, condition) => {
        const children = buildConditionList(ctx, "$or", condition);
        return new composite_js_1.AnyOfNode(children);
    });
    registry.set("$nor", (ctx, condition) => {
        const children = buildConditionList(ctx, "$nor", condition);
        return new composite_js_1.NoneOfNode(children);
    });
    registry.set("$not", (ctx, condition) => {
        ctx.addNode();
        const inner = ctx.hooks.buildLiteral(ctx, condition);
        return new composite_js_1.NotNode(inner);
    });
}
  },
  "./compile/operators/custom.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — custom operator builder (`withOperator`)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCustomOpNode = buildCustomOpNode;
const custom_js_1 = require("../../match/custom.js");
const context_js_1 = require("../context.js");
function buildCustomOpNode(ctx, name, op, arg) {
    ctx.addNode();
    let pred;
    try {
        pred = op.compile(arg);
    }
    catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw (0, context_js_1.invalidCondition)(`${name}: ${msg}`);
    }
    if (typeof pred !== "function") {
        throw (0, context_js_1.invalidCondition)(`${name}: compile returned non-function predicate`);
    }
    return new custom_js_1.CustomOpNode(name, arg, pred, op.priority);
}
  },
  "./compile/operators/existence.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — existence & presence operator builders (`$exists`, `$present`)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerExistenceOperators = registerExistenceOperators;
const existence_js_1 = require("../../match/existence.js");
const node_js_1 = require("../../match/node.js");
const types_js_1 = require("../../types.js");
const compare_js_1 = require("../../utils/compare.js");
const guards_js_1 = require("../../utils/guards.js");
const context_js_1 = require("../context.js");
function buildBoolOperator(operator, opLabel, useConverter, predicate) {
    return (ctx, condition) => {
        if (typeof condition !== "boolean") {
            throw (0, context_js_1.invalidCondition)(`${operator} needs a boolean, got ${(0, guards_js_1.describeType)(condition)}`);
        }
        const node = ctx.addNodeMatcher(new existence_js_1.BoolOperatorNode(opLabel, operator, condition, predicate));
        if (useConverter && ctx.hasConverters()) {
            return new node_js_1.ConvValueNode(ctx.cfg, node);
        }
        return node;
    };
}
function registerExistenceOperators(registry) {
    registry.set("$exists", buildBoolOperator("$exists", "Exists", false, (record, want) => (record !== types_js_1.MISSING && record !== undefined) === want));
    registry.set("$present", buildBoolOperator("$present", "Present", true, (record, want) => (0, compare_js_1.isPresent)(record) === want));
}
  },
  "./compile/operators/inclusion.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — inclusion operator builders (`$in`, `$nin`)
 *
 * Picks the pure-string fast path (`StringInNode`) when eligible, otherwise
 * constructs `InNode` / `InConvNode`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerInclusionOperators = registerInclusionOperators;
const inclusion_fast_js_1 = require("../../match/inclusion_fast.js");
const inclusion_semantic_js_1 = require("../../match/inclusion_semantic.js");
const guards_js_1 = require("../../utils/guards.js");
const context_js_1 = require("../context.js");
function buildIn(operator, negate) {
    return (ctx, condition) => {
        if (!Array.isArray(condition)) {
            throw (0, context_js_1.invalidCondition)(`${operator} needs an array, got ${(0, guards_js_1.describeType)(condition)}`);
        }
        ctx.addNode();
        if (!ctx.hasConverters() && condition.length > 0 && condition.every((x) => typeof x === "string")) {
            return new inclusion_fast_js_1.StringInNode(condition, negate);
        }
        const base = new inclusion_semantic_js_1.InNode(condition, negate);
        if (ctx.hasConverters()) {
            return new inclusion_semantic_js_1.InConvNode(base, ctx.cfg);
        }
        return base;
    };
}
function registerInclusionOperators(registry) {
    registry.set("$in", buildIn("$in", false));
    registry.set("$nin", buildIn("$nin", true));
}
  },
  "./compile/operators/regex.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile — regex operator builder (`$regex` + `$options`)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseRegexOptions = parseRegexOptions;
exports.buildRegexNode = buildRegexNode;
const node_js_1 = require("../../match/node.js");
const regex_js_1 = require("../../match/regex.js");
const guards_js_1 = require("../../utils/guards.js");
const regex_js_2 = require("../../utils/regex.js");
const context_js_1 = require("../context.js");
const VALID_OPTIONS = new Set(["i", "m", "s"]);
function parseRegexOptions(options) {
    if (options === undefined) {
        return "";
    }
    if (typeof options !== "string") {
        throw (0, context_js_1.invalidCondition)(`$options needs a string, got ${(0, guards_js_1.describeType)(options)}`);
    }
    let hasI = false;
    let hasM = false;
    let hasS = false;
    for (const ch of options) {
        if (!VALID_OPTIONS.has(ch)) {
            throw (0, context_js_1.invalidCondition)(`unsupported $options flag ${JSON.stringify(ch)}`);
        }
        if (ch === "i")
            hasI = true;
        if (ch === "m")
            hasM = true;
        if (ch === "s")
            hasS = true;
    }
    return `${hasI ? "i" : ""}${hasM ? "m" : ""}${hasS ? "s" : ""}`;
}
function buildRegexNode(ctx, condition, options) {
    const flags = parseRegexOptions(options);
    let re;
    if (condition instanceof RegExp) {
        if (flags !== "") {
            throw (0, context_js_1.invalidCondition)("$options cannot modify a compiled RegExp");
        }
        re = (0, regex_js_2.cloneStatelessRegExp)(condition);
    }
    else if (typeof condition === "string") {
        try {
            re = new RegExp(condition, flags);
        }
        catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            throw (0, context_js_1.invalidCondition)(`$regex: ${msg}`);
        }
    }
    else {
        throw (0, context_js_1.invalidCondition)(`$regex needs a string or RegExp, got ${(0, guards_js_1.describeType)(condition)}`);
    }
    const node = ctx.addNodeMatcher(new regex_js_1.RegexNode(re));
    if (ctx.hasConverters()) {
        return new node_js_1.ConvValueNode(ctx.cfg, node);
    }
    return node;
}
  },
  "./compile/tree.js": function(exports, require, module) {
"use strict";
/**
 * Layer: compile (AST tree builder & built-in operator registry)
 *
 * Compiles normalized condition documents into a runtime `MatcherNode` tree:
 * - Registers all built-in operator builders (`BUILTIN_BUILDERS`)
 * - Builds hash conditions (`buildHashCondition`) and literals (`buildLiteral`)
 * - Injects lazy `buildArrayRecord` thunks into `LiteralNode`/`ExtLiteralNode`
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildLiteral = buildLiteral;
exports.buildHashCondition = buildHashCondition;
exports.compileRoot = compileRoot;
const config_js_1 = require("../config.js");
const compare_semantic_js_1 = require("../match/compare_semantic.js");
const composite_js_1 = require("../match/composite.js");
const field_js_1 = require("../match/field.js");
const node_js_1 = require("../match/node.js");
const regex_js_1 = require("../match/regex.js");
const guards_js_1 = require("../utils/guards.js");
const object_js_1 = require("../utils/object.js");
const path_js_1 = require("../utils/path.js");
const regex_js_2 = require("../utils/regex.js");
const context_js_1 = require("./context.js");
const negations_js_1 = require("./negations.js");
const array_js_1 = require("./operators/array.js");
const compare_js_1 = require("./operators/compare.js");
const composite_js_2 = require("./operators/composite.js");
const custom_js_1 = require("./operators/custom.js");
const existence_js_1 = require("./operators/existence.js");
const inclusion_js_1 = require("./operators/inclusion.js");
const regex_js_3 = require("./operators/regex.js");
const BUILTIN_BUILDERS = new Map();
(0, compare_js_1.registerCompareOperators)(BUILTIN_BUILDERS);
(0, inclusion_js_1.registerInclusionOperators)(BUILTIN_BUILDERS);
(0, existence_js_1.registerExistenceOperators)(BUILTIN_BUILDERS);
(0, composite_js_2.registerCompositeOperators)(BUILTIN_BUILDERS);
(0, array_js_1.registerArrayOperators)(BUILTIN_BUILDERS);
const ELEMENT_OPERATORS = new Set(["$gt", "$gte", "$lt", "$lte", "$regex"]);
function hasDirectCustomOperator(condition, customOperators) {
    if (customOperators.size === 0 || !(0, guards_js_1.isPlainObject)(condition)) {
        return false;
    }
    for (const key of Object.keys(condition)) {
        if (customOperators.has(key)) {
            return true;
        }
        if (key === "$not") {
            if (hasDirectCustomOperator(condition[key], customOperators)) {
                return true;
            }
        }
        else if ((key === "$and" || key === "$or" || key === "$nor") && Array.isArray(condition[key])) {
            for (const item of condition[key]) {
                if (hasDirectCustomOperator(item, customOperators)) {
                    return true;
                }
            }
        }
    }
    return false;
}
function buildLiteral(ctx, condition) {
    let dispatched;
    if ((0, guards_js_1.isPlainObject)(condition)) {
        dispatched = buildHashCondition(ctx, condition);
    }
    else if (condition instanceof RegExp) {
        const node = ctx.addNodeMatcher(new regex_js_1.RegexNode((0, regex_js_2.cloneStatelessRegExp)(condition)));
        dispatched = ctx.hasConverters() ? new node_js_1.ConvValueNode(ctx.cfg, node) : node;
    }
    else if (condition === null || condition === undefined) {
        dispatched = (0, compare_js_1.buildNullNode)(ctx);
    }
    else {
        dispatched = (0, compare_js_1.buildEqNode)(ctx, condition, false);
    }
    const extCtx = ctx.withoutLimits();
    if (!extCtx) {
        return new field_js_1.LiteralNode(dispatched, () => buildArrayRecord(condition, undefined));
    }
    const convertArrayContainer = extCtx.hasConverters() && !hasDirectCustomOperator(condition, extCtx.cfg.customOperators);
    return new field_js_1.ExtLiteralNode(dispatched, () => buildArrayRecord(condition, extCtx), extCtx.cfg, convertArrayContainer);
}
function buildHashCondition(ctx, condition) {
    const children = [];
    let rawCount = 0;
    for (const key of (0, object_js_1.sortedOwnKeys)(condition)) {
        const customOp = ctx.cfg.customOperators.get(key);
        const builtinBuilder = ctx.builders.get(key);
        let child;
        if (customOp) {
            const prev = ctx.enter();
            try {
                child = (0, custom_js_1.buildCustomOpNode)(ctx, key, customOp, condition[key]);
            }
            finally {
                ctx.leave(prev);
            }
        }
        else if (key === "$options") {
            if (Object.hasOwn(condition, "$regex")) {
                continue;
            }
            throw (0, context_js_1.invalidCondition)("$options needs a sibling $regex");
        }
        else if (key === "$regex") {
            const prev = ctx.enter();
            try {
                const opts = Object.hasOwn(condition, "$options") ? condition.$options : undefined;
                child = (0, regex_js_3.buildRegexNode)(ctx, condition[key], opts);
            }
            finally {
                ctx.leave(prev);
            }
        }
        else if (builtinBuilder) {
            const prev = ctx.enter();
            try {
                child = builtinBuilder(ctx, condition[key]);
            }
            finally {
                ctx.leave(prev);
            }
        }
        else if (key.startsWith("$")) {
            throw (0, context_js_1.invalidCondition)(`unknown operator ${key}`);
        }
        else {
            const prev = ctx.enter();
            try {
                child = (0, negations_js_1.buildFieldNode)(ctx, key, condition[key]);
            }
            finally {
                ctx.leave(prev);
            }
        }
        rawCount++;
        if (child instanceof composite_js_1.AllOfNode) {
            for (const sub of child.children) {
                children.push(sub);
            }
        }
        else {
            children.push(child);
        }
    }
    if (rawCount === 1) {
        if (children.length === 1) {
            return children[0];
        }
        (0, node_js_1.sortByPriority)(children);
        return new composite_js_1.AllOfNode(children);
    }
    ctx.addNode();
    (0, node_js_1.sortByPriority)(children);
    return new composite_js_1.AllOfNode(children);
}
function isElementOperator(key, value) {
    if (key === "$eq") {
        return !Array.isArray(value);
    }
    return ELEMENT_OPERATORS.has(key);
}
function splitArrayCondition(ctx, condition) {
    const parsed = {};
    const elem = {};
    let explicitElemMatch = false;
    for (const key of (0, object_js_1.sortedOwnKeys)(condition)) {
        const value = condition[key];
        const isIndex = (0, path_js_1.parseIndexKey)(key) !== undefined;
        const customOp = ctx.cfg.customOperators.get(key);
        const isBuiltin = ctx.builders.has(key);
        if (isIndex) {
            (0, object_js_1.setOwnProp)(parsed, key, value);
        }
        else if (key === "$elemMatch") {
            if ((0, guards_js_1.isPlainObject)(value)) {
                explicitElemMatch = true;
                for (const ek of (0, object_js_1.sortedOwnKeys)(value)) {
                    (0, object_js_1.setOwnProp)(elem, ek, value[ek]);
                }
            }
            else {
                (0, object_js_1.setOwnProp)(parsed, key, value);
            }
        }
        else if (customOp) {
            if (customOp.matchElements) {
                (0, object_js_1.setOwnProp)(elem, key, value);
            }
            else {
                (0, object_js_1.setOwnProp)(parsed, key, value);
            }
        }
        else if (isBuiltin) {
            if (isElementOperator(key, value)) {
                (0, object_js_1.setOwnProp)(elem, key, value);
            }
            else {
                (0, object_js_1.setOwnProp)(parsed, key, value);
            }
        }
        else {
            (0, object_js_1.setOwnProp)(elem, key, value);
        }
    }
    // An explicit $elemMatch still needs an element, even when its condition is empty.
    if (explicitElemMatch || Object.keys(elem).length > 0) {
        (0, object_js_1.setOwnProp)(parsed, "$elemMatch", elem);
    }
    return parsed;
}
function buildArrayRecord(condition, existingCtx) {
    const ctx = existingCtx ?? new context_js_1.CompileContext(new config_js_1.CompileConfig(), TREE_HOOKS, BUILTIN_BUILDERS, false);
    ctx.fieldDepth = 1;
    const children = [];
    if (Array.isArray(condition)) {
        children.push(ctx.hasConverters() ? new compare_semantic_js_1.EqConvNode(condition, ctx.cfg, false) : new compare_semantic_js_1.EqNode(condition, false));
    }
    let child;
    if ((0, guards_js_1.isPlainObject)(condition)) {
        child = buildHashCondition(ctx, splitArrayCondition(ctx, condition));
    }
    else if (condition instanceof RegExp) {
        child = (0, array_js_1.buildElemMatchNode)(ctx, { $regex: condition });
    }
    else if (condition === null || condition === undefined) {
        child = (0, array_js_1.buildElemMatchNode)(ctx, { $eq: null });
    }
    else {
        child = (0, array_js_1.buildElemMatchNode)(ctx, { $eq: condition });
    }
    children.push(child);
    if (children.length === 1) {
        return children[0];
    }
    (0, node_js_1.sortByPriority)(children);
    return new composite_js_1.AnyOfNode(children);
}
const TREE_HOOKS = {
    buildHashCondition,
    buildLiteral,
};
function compileRoot(cfg, doc) {
    const ctx = new context_js_1.CompileContext(cfg, TREE_HOOKS, BUILTIN_BUILDERS, true);
    return buildHashCondition(ctx, doc);
}
  },
  "./config.js": function(exports, require, module) {
"use strict";
/**
 * Layer: config (shared compile & runtime extension configuration)
 *
 * Holds `CompileConfig` and its hook registries (converters, field getters,
 * field resolvers, custom operators) so both `src/compile/` and `src/match/`
 * can read configuration without depending on the public `with*` option DSL.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompileConfig = exports.BUILTIN_OPERATORS = exports.APPLY_OPTION = void 0;
const types_js_1 = require("./types.js");
exports.APPLY_OPTION = Symbol("mongory.applyOption");
exports.BUILTIN_OPERATORS = new Set([
    "$eq",
    "$ne",
    "$gt",
    "$gte",
    "$lt",
    "$lte",
    "$in",
    "$nin",
    "$exists",
    "$present",
    "$and",
    "$or",
    "$nor",
    "$not",
    "$elemMatch",
    "$every",
    "$size",
    "$regex",
    "$options",
]);
class CompileConfig {
    maxDepth = types_js_1.DEFAULT_MAX_DEPTH;
    maxNodes = types_js_1.DEFAULT_MAX_NODES;
    optionErrors = [];
    converters = [];
    fieldGetters = new Map();
    fieldResolvers = [];
    customOperators = new Map();
    addError(msg) {
        this.optionErrors.push(msg);
    }
    hasExtensions() {
        return (this.converters.length > 0 ||
            this.fieldGetters.size > 0 ||
            this.fieldResolvers.length > 0 ||
            this.customOperators.size > 0);
    }
    hasConverters() {
        return this.converters.length > 0;
    }
    hasFieldHooks() {
        return this.fieldGetters.size > 0 || this.fieldResolvers.length > 0;
    }
    applyConverter(value) {
        if (value === types_js_1.MISSING || value === null || value === undefined || this.converters.length === 0) {
            return value;
        }
        // Iterate newest-first so later options win on overlapping guards.
        for (let i = this.converters.length - 1; i >= 0; i--) {
            const entry = this.converters[i];
            if (entry.guard(value)) {
                return entry.convert(value);
            }
        }
        return value;
    }
    resolveCustomField(record, field) {
        const getters = this.fieldGetters.get(field);
        if (getters) {
            for (let i = getters.length - 1; i >= 0; i--) {
                const g = getters[i];
                if (!g.guard || g.guard(record)) {
                    const v = g.get(record);
                    return { handled: true, value: v === undefined ? types_js_1.MISSING : v };
                }
            }
        }
        for (let i = this.fieldResolvers.length - 1; i >= 0; i--) {
            const r = this.fieldResolvers[i];
            if (!r.guard || r.guard(record)) {
                const res = r.resolve(record, field);
                if (res !== undefined) {
                    return { handled: true, value: res };
                }
            }
        }
        return { handled: false, value: types_js_1.MISSING };
    }
}
exports.CompileConfig = CompileConfig;
  },
  "./errors.js": function(exports, require, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MongoryInvalidOptionError = exports.MongoryLimitExceededError = exports.MongoryInvalidConditionError = exports.MongoryError = void 0;
/**
 * Base error thrown for all Mongory compilation or option errors.
 */
class MongoryError extends Error {
    constructor(message) {
        super(message);
        this.name = new.target.name;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.MongoryError = MongoryError;
/**
 * Thrown by `compile` and `match` when a query condition is malformed,
 * contains an unknown `$` operator, or violates operator argument rules.
 */
class MongoryInvalidConditionError extends MongoryError {
}
exports.MongoryInvalidConditionError = MongoryInvalidConditionError;
/**
 * Thrown when a condition exceeds the configured `maxDepth` or `maxNodes`
 * compile-time limit. Extends {@link MongoryInvalidConditionError}.
 */
class MongoryLimitExceededError extends MongoryInvalidConditionError {
}
exports.MongoryLimitExceededError = MongoryLimitExceededError;
/**
 * Thrown by `compile` and `match` when a compile option (`withOperator`,
 * `withConverter`, `withField`, etc.) is misconfigured. Separate from
 * {@link MongoryInvalidConditionError} so callers can distinguish setup bugs
 * from untrusted query inputs.
 */
class MongoryInvalidOptionError extends MongoryError {
}
exports.MongoryInvalidOptionError = MongoryInvalidOptionError;
  },
  "./index.js": function(exports, require, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mongory = exports.matchCondition = exports.compileMatcher = exports.Matcher = exports.mongoryOr = exports.mongoryNot = exports.mongoryNor = exports.mongoryAnd = exports.withOptions = exports.withOperator = exports.withMaxNodes = exports.withMaxDepth = exports.withFieldResolver = exports.withField = exports.withConverter = exports.MongoryLimitExceededError = exports.MongoryInvalidOptionError = exports.MongoryInvalidConditionError = exports.MongoryError = exports.MISSING = exports.DEFAULT_MAX_NODES = exports.DEFAULT_MAX_DEPTH = void 0;
const combinators_js_1 = require("./combinators.js");
Object.defineProperty(exports, "mongoryAnd", { enumerable: true, get: function () { return combinators_js_1.and; } });
Object.defineProperty(exports, "mongoryNor", { enumerable: true, get: function () { return combinators_js_1.nor; } });
Object.defineProperty(exports, "mongoryNot", { enumerable: true, get: function () { return combinators_js_1.not; } });
Object.defineProperty(exports, "mongoryOr", { enumerable: true, get: function () { return combinators_js_1.or; } });
const matcher_js_1 = require("./compile/matcher.js");
Object.defineProperty(exports, "compileMatcher", { enumerable: true, get: function () { return matcher_js_1.compileMatcher; } });
Object.defineProperty(exports, "matchCondition", { enumerable: true, get: function () { return matcher_js_1.matchCondition; } });
const matcher_js_2 = require("./match/matcher.js");
Object.defineProperty(exports, "Matcher", { enumerable: true, get: function () { return matcher_js_2.Matcher; } });
const options_js_1 = require("./options.js");
const types_js_1 = require("./types.js");
var types_js_2 = require("./types.js");
Object.defineProperty(exports, "DEFAULT_MAX_DEPTH", { enumerable: true, get: function () { return types_js_2.DEFAULT_MAX_DEPTH; } });
Object.defineProperty(exports, "DEFAULT_MAX_NODES", { enumerable: true, get: function () { return types_js_2.DEFAULT_MAX_NODES; } });
Object.defineProperty(exports, "MISSING", { enumerable: true, get: function () { return types_js_2.MISSING; } });
var errors_js_1 = require("./errors.js");
Object.defineProperty(exports, "MongoryError", { enumerable: true, get: function () { return errors_js_1.MongoryError; } });
Object.defineProperty(exports, "MongoryInvalidConditionError", { enumerable: true, get: function () { return errors_js_1.MongoryInvalidConditionError; } });
Object.defineProperty(exports, "MongoryInvalidOptionError", { enumerable: true, get: function () { return errors_js_1.MongoryInvalidOptionError; } });
Object.defineProperty(exports, "MongoryLimitExceededError", { enumerable: true, get: function () { return errors_js_1.MongoryLimitExceededError; } });
var options_js_2 = require("./options.js");
Object.defineProperty(exports, "withConverter", { enumerable: true, get: function () { return options_js_2.withConverter; } });
Object.defineProperty(exports, "withField", { enumerable: true, get: function () { return options_js_2.withField; } });
Object.defineProperty(exports, "withFieldResolver", { enumerable: true, get: function () { return options_js_2.withFieldResolver; } });
Object.defineProperty(exports, "withMaxDepth", { enumerable: true, get: function () { return options_js_2.withMaxDepth; } });
Object.defineProperty(exports, "withMaxNodes", { enumerable: true, get: function () { return options_js_2.withMaxNodes; } });
Object.defineProperty(exports, "withOperator", { enumerable: true, get: function () { return options_js_2.withOperator; } });
Object.defineProperty(exports, "withOptions", { enumerable: true, get: function () { return options_js_2.withOptions; } });
function mongoryCompile(condition, ...options) {
    return (0, matcher_js_1.compileMatcher)(condition, ...options);
}
/**
 * Callable namespace entrypoint for idiomatic usage:
 *
 * ```ts
 * import mongory from "mongory-js";
 *
 * // Concise sift-style predicate:
 * users.filter(mongory({ age: { $gte: 18 } }));
 *
 * // Reusable matcher with options object & debugging:
 * const isAdult = mongory<User>({ age: { $gte: 18 } }, { maxDepth: 32 });
 * isAdult.traceTree(users[0]);
 * ```
 */
exports.mongory = Object.assign(mongoryCompile, {
    compile: matcher_js_1.compileMatcher,
    match: matcher_js_1.matchCondition,
    and: combinators_js_1.and,
    or: combinators_js_1.or,
    nor: combinators_js_1.nor,
    not: combinators_js_1.not,
    filter: (records, matcher) => matcher.filter(records),
    filterLimit: (records, matcher, limit) => matcher.filterLimit(records, limit),
    find: (records, matcher) => matcher.find(records),
    any: (records, matcher) => matcher.any(records),
    count: (records, matcher) => matcher.count(records),
    withOptions: options_js_1.withOptions,
    withMaxDepth: options_js_1.withMaxDepth,
    withMaxNodes: options_js_1.withMaxNodes,
    withConverter: options_js_1.withConverter,
    withField: options_js_1.withField,
    withFieldResolver: options_js_1.withFieldResolver,
    withOperator: options_js_1.withOperator,
    Matcher: matcher_js_2.Matcher,
    MISSING: types_js_1.MISSING,
    DEFAULT_MAX_DEPTH: types_js_1.DEFAULT_MAX_DEPTH,
    DEFAULT_MAX_NODES: types_js_1.DEFAULT_MAX_NODES,
});
exports.default = exports.mongory;
  },
  "./match/array.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime array matchers)
 *
 * Implements `$elemMatch`, `$every` (`ArrayElementsNode`), and `$size` (`SizeNode`).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.SizeNode = exports.ArrayElementsNode = void 0;
const format_js_1 = require("../utils/format.js");
const explain_js_1 = require("./explain.js");
function traceArrayElements(record, lines, prefix, isLast, isRoot, op, inner, stopOn) {
    if (!Array.isArray(record) || record.length === 0) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, `[FAIL] ${op} | value=${(0, format_js_1.formatTraceValue)(record)}`);
        return false;
    }
    const childPrefix = (0, explain_js_1.childPrefixFor)(prefix, isLast, isRoot);
    const childLines = [];
    let matched = !stopOn;
    for (let i = 0; i < record.length; i++) {
        const elem = record[i];
        const elemLast = i === record.length - 1;
        const elemChildPrefix = (0, explain_js_1.childPrefixFor)(childPrefix, elemLast, false);
        const elemLines = [];
        const res = inner.trace(elem, elemLines, elemChildPrefix, true, false);
        (0, explain_js_1.writeTreeLine)(childLines, childPrefix, elemLast, false, `[${(0, explain_js_1.statusLabel)(res)}] [${i}] | value=${(0, format_js_1.formatTraceValue)(elem)}`);
        for (const l of elemLines) {
            childLines.push(l);
        }
        if (res === stopOn) {
            matched = stopOn;
            const rem = record.length - i - 1;
            if (rem > 0) {
                (0, explain_js_1.writeTreeLine)(childLines, childPrefix, true, false, `[SKIP] ${rem} remaining element(s) (short-circuited)`);
            }
            break;
        }
    }
    (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, `[${(0, explain_js_1.statusLabel)(matched)}] ${op} | value=${(0, format_js_1.formatTraceValue)(record)}`);
    for (const l of childLines) {
        lines.push(l);
    }
    return matched;
}
class ArrayElementsNode {
    op;
    inner;
    stopOn;
    parent;
    constructor(op, inner, stopOn) {
        this.op = op;
        this.inner = inner;
        this.stopOn = stopOn;
        inner.setParent?.(this);
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this.parent?.onChildPriorityChanged();
    }
    match(record) {
        if (!Array.isArray(record) || record.length === 0) {
            return false;
        }
        for (let i = 0; i < record.length; i++) {
            if (this.inner.match(record[i]) === this.stopOn) {
                return this.stopOn;
            }
        }
        return !this.stopOn;
    }
    priority() {
        return 8 + 2 * this.inner.priority();
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, this.op, [this.inner]);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return traceArrayElements(record, lines, prefix, isLast, isRoot, this.op, this.inner, this.stopOn);
    }
    nodeKind() {
        return this.op === "ElemMatch" ? "elemMatch" : "every";
    }
    opName() {
        return this.op === "ElemMatch" ? "$elemMatch" : "$every";
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)(this.nodeKind(), this.op, this.priority(), [this.inner.explainTree()], {
            order,
            operator: this.opName(),
        });
    }
    traceTree(record, order) {
        const kind = this.nodeKind();
        const operator = this.opName();
        if (!Array.isArray(record) || record.length === 0) {
            const reason = Array.isArray(record) ? "empty-array" : "non-array";
            return (0, explain_js_1.makeTraceNode)(kind, false, this.op, this.priority(), record, [(0, explain_js_1.markTreeSkipped)(this.inner.explainTree(), reason)], { order, operator, detail: reason });
        }
        const childTrees = [];
        let matched = !this.stopOn;
        for (let i = 0; i < record.length; i++) {
            const elem = record[i];
            const elemTree = this.inner.traceTree(elem);
            const passed = elemTree.status === "pass";
            childTrees.push({
                kind: "element",
                status: (0, explain_js_1.traceStatus)(passed),
                label: `[${i}]`,
                priority: elemTree.priority,
                index: i,
                valueText: (0, format_js_1.formatTraceValue)(elem),
                value: (0, format_js_1.snapshotTraceValue)(elem),
                exists: true,
                children: [elemTree],
            });
            if (passed === this.stopOn) {
                matched = this.stopOn;
                const rem = record.length - i - 1;
                if (rem > 0) {
                    childTrees.push({
                        kind: "skip",
                        status: "skip",
                        label: `${rem} remaining element(s) (short-circuited)`,
                        priority: this.inner.priority(),
                        skippedCount: rem,
                        detail: "short-circuited",
                        children: [],
                    });
                }
                break;
            }
        }
        return (0, explain_js_1.makeTraceNode)(kind, matched, this.op, this.priority(), record, childTrees, {
            order,
            operator,
        });
    }
}
exports.ArrayElementsNode = ArrayElementsNode;
class SizeNode {
    inner;
    parent;
    constructor(inner) {
        this.inner = inner;
        inner.setParent?.(this);
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this.parent?.onChildPriorityChanged();
    }
    match(record) {
        return Array.isArray(record) && this.inner.match(record.length);
    }
    priority() {
        return 1 + Math.floor(this.inner.priority() / 2);
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, "Size", [this.inner]);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        if (!Array.isArray(record)) {
            (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, `[FAIL] Size | value=${(0, format_js_1.formatTraceValue)(record)}`);
            return false;
        }
        return (0, explain_js_1.traceWrapped)(record.length, lines, prefix, isLast, isRoot, `Size(len=${record.length})`, this.inner, false);
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("size", "Size", this.priority(), [this.inner.explainTree()], {
            order,
            operator: "$size",
        });
    }
    traceTree(record, order) {
        if (!Array.isArray(record)) {
            return (0, explain_js_1.makeTraceNode)("size", false, "Size", this.priority(), record, [(0, explain_js_1.markTreeSkipped)(this.inner.explainTree(), "non-array")], { order, operator: "$size", detail: "non-array" });
        }
        return (0, explain_js_1.traceWrappedTree)(this, record.length, "size", `Size(len=${record.length})`, this.inner, false, { order, operator: "$size" });
    }
}
exports.SizeNode = SizeNode;
  },
  "./match/compare_fast.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match — comparison performance fast paths
 *
 * Specialized primitive matchers (`EqScalarNode`, `OrderNumberNode`,
 * `OrderStringNode`, `OrderDateNode`) selected at compile time when the target
 * literal is a known primitive and no converters interfere.
 *
 * General semantic fallbacks live in `./compare_semantic.ts`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderDateNode = exports.OrderStringNode = exports.OrderNumberNode = exports.EqScalarNode = void 0;
const compare_js_1 = require("../utils/compare.js");
const compare_semantic_js_1 = require("./compare_semantic.js");
class EqScalarNode extends compare_semantic_js_1.BaseEqNode {
    isNumber;
    constructor(condition, negate) {
        super(condition, negate);
        this.isNumber = typeof condition === "number";
    }
    equalsScalar(v) {
        if (v === this.condition) {
            return true;
        }
        if (this.isNumber && typeof v === "bigint") {
            return (0, compare_js_1.compareNumbers)(v, this.condition) === 0;
        }
        return false;
    }
    match(record) {
        if (this.equalsScalar(record)) {
            return !this.negate;
        }
        if (Array.isArray(record)) {
            for (let i = 0, len = record.length; i < len; i++) {
                if (this.equalsScalar(record[i])) {
                    return !this.negate;
                }
            }
        }
        return this.negate;
    }
}
exports.EqScalarNode = EqScalarNode;
class OrderNumberNode extends compare_semantic_js_1.BaseOrderNode {
    target;
    constructor(kind, target) {
        super(kind, target);
        this.target = target;
    }
    match(record) {
        if (typeof record === "number") {
            switch (this.kind) {
                case compare_semantic_js_1.OrderKind.Gt:
                    return record > this.target;
                case compare_semantic_js_1.OrderKind.Gte:
                    return record >= this.target;
                case compare_semantic_js_1.OrderKind.Lt:
                    return record < this.target;
                case compare_semantic_js_1.OrderKind.Lte:
                    return record <= this.target;
            }
        }
        if (typeof record === "bigint") {
            const cmp = (0, compare_js_1.compareNumbers)(record, this.target);
            if (cmp === undefined) {
                return false;
            }
            switch (this.kind) {
                case compare_semantic_js_1.OrderKind.Gt:
                    return cmp > 0;
                case compare_semantic_js_1.OrderKind.Gte:
                    return cmp >= 0;
                case compare_semantic_js_1.OrderKind.Lt:
                    return cmp < 0;
                case compare_semantic_js_1.OrderKind.Lte:
                    return cmp <= 0;
            }
        }
        return false;
    }
}
exports.OrderNumberNode = OrderNumberNode;
class OrderStringNode extends compare_semantic_js_1.BaseOrderNode {
    target;
    constructor(kind, target) {
        super(kind, target);
        this.target = target;
    }
    match(record) {
        if (typeof record !== "string") {
            return false;
        }
        switch (this.kind) {
            case compare_semantic_js_1.OrderKind.Gt:
                return record > this.target;
            case compare_semantic_js_1.OrderKind.Gte:
                return record >= this.target;
            case compare_semantic_js_1.OrderKind.Lt:
                return record < this.target;
            case compare_semantic_js_1.OrderKind.Lte:
                return record <= this.target;
        }
    }
}
exports.OrderStringNode = OrderStringNode;
class OrderDateNode extends compare_semantic_js_1.BaseOrderNode {
    targetTs;
    constructor(kind, target) {
        super(kind, target);
        this.targetTs = target.getTime();
    }
    match(record) {
        if (!(record instanceof Date)) {
            return false;
        }
        const ts = record.getTime();
        if (Number.isNaN(ts)) {
            return false;
        }
        switch (this.kind) {
            case compare_semantic_js_1.OrderKind.Gt:
                return ts > this.targetTs;
            case compare_semantic_js_1.OrderKind.Gte:
                return ts >= this.targetTs;
            case compare_semantic_js_1.OrderKind.Lt:
                return ts < this.targetTs;
            case compare_semantic_js_1.OrderKind.Lte:
                return ts <= this.targetTs;
        }
    }
}
exports.OrderDateNode = OrderDateNode;
  },
  "./match/compare_semantic.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match — semantic comparison matchers
 *
 * Implements general deep-equality (`EqNode`), converter-aware equality
 * (`EqConvNode`), null/missing semantics (`NullNode`, `NullConvNode`), and
 * generic multi-type ordering (`OrderNode`).
 *
 * Primitive scalar fast paths live separately in `./compare_fast.ts`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderNode = exports.BaseOrderNode = exports.ORDER_NAMES = exports.OrderKind = exports.NullConvNode = exports.NullNode = exports.EqConvNode = exports.EqNode = exports.BaseEqNode = void 0;
exports.valuesEqualConv = valuesEqualConv;
const types_js_1 = require("../types.js");
const compare_js_1 = require("../utils/compare.js");
const format_js_1 = require("../utils/format.js");
const guards_js_1 = require("../utils/guards.js");
const object_js_1 = require("../utils/object.js");
const explain_js_1 = require("./explain.js");
/**
 * Deep structural equality applying `cfg` converters once per convertible object.
 * Leaves scalar/no-converter paths strictly inside `valuesEqual`.
 */
function valuesEqualConv(a, b, cfg, seen) {
    if (a === types_js_1.MISSING || b === types_js_1.MISSING || a === undefined || b === undefined) {
        return false;
    }
    const ca = a !== null && typeof a === "object" ? cfg.applyConverter(a) : a;
    if (ca !== a) {
        return (0, compare_js_1.valuesEqual)(ca, b, seen);
    }
    if (a === null || b === null) {
        return a === null && b === null;
    }
    if (typeof a !== "object" || typeof b !== "object") {
        return (0, compare_js_1.valuesEqual)(a, b, seen);
    }
    if (a instanceof Date ||
        b instanceof Date ||
        a instanceof RegExp ||
        b instanceof RegExp ||
        a instanceof Uint8Array ||
        b instanceof Uint8Array) {
        return (0, compare_js_1.valuesEqual)(a, b, seen);
    }
    const pairMap = seen ?? new WeakMap();
    let set = pairMap.get(a);
    if (set?.has(b)) {
        return true;
    }
    if (!set) {
        set = new WeakSet();
        pairMap.set(a, set);
    }
    set.add(b);
    try {
        if (Array.isArray(a) || Array.isArray(b)) {
            if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
                return false;
            }
            for (let i = 0; i < a.length; i++) {
                if (!valuesEqualConv(a[i], b[i], cfg, pairMap)) {
                    return false;
                }
            }
            return true;
        }
        if (!(0, guards_js_1.isRecordObject)(a) || !(0, guards_js_1.isRecordObject)(b)) {
            return a === b;
        }
        const keysA = (0, object_js_1.sortedOwnKeys)(a).filter((k) => a[k] !== undefined);
        const keysB = (0, object_js_1.sortedOwnKeys)(b).filter((k) => b[k] !== undefined);
        if (keysA.length !== keysB.length) {
            return false;
        }
        for (let i = 0; i < keysA.length; i++) {
            const k = keysA[i];
            if (keysB[i] !== k || !valuesEqualConv(a[k], b[k], cfg, pairMap)) {
                return false;
            }
        }
        return true;
    }
    finally {
        set.delete(b);
    }
}
function matchEqWith(record, condition, eqFn) {
    if (eqFn(record, condition)) {
        return true;
    }
    if (Array.isArray(record)) {
        for (let i = 0; i < record.length; i++) {
            if (eqFn(record[i], condition)) {
                return true;
            }
        }
    }
    return false;
}
class BaseEqNode {
    condition;
    negate;
    constructor(condition, negate) {
        this.condition = condition;
        this.negate = negate;
    }
    priority() {
        return this.negate ? 2 : 1;
    }
    label() {
        return `${this.negate ? "Ne" : "Eq"}(${(0, format_js_1.formatValue)(this.condition)})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    explainTree(order) {
        const op = this.negate ? "$ne" : "$eq";
        return (0, explain_js_1.makeExplainNode)("operator", this.label(), this.priority(), [], {
            order,
            operator: op,
        });
    }
    traceTree(record, order) {
        const op = this.negate ? "$ne" : "$eq";
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.label(), {
            order,
            operator: op,
        });
    }
}
exports.BaseEqNode = BaseEqNode;
class EqNode extends BaseEqNode {
    match(record) {
        return matchEqWith(record, this.condition, compare_js_1.valuesEqual) !== this.negate;
    }
}
exports.EqNode = EqNode;
class EqConvNode extends BaseEqNode {
    cfg;
    constructor(condition, cfg, negate = false) {
        super(condition, negate);
        this.cfg = cfg;
    }
    match(record) {
        return (matchEqWith(record, this.condition, (a, b) => valuesEqualConv(a, b, this.cfg)) !== this.negate);
    }
}
exports.EqConvNode = EqConvNode;
/** Null condition (literal null, `$eq: null`): explicit null, missing, or array containing null. */
class NullNode {
    match(record) {
        if (record === null || record === undefined || record === types_js_1.MISSING) {
            return true;
        }
        if (Array.isArray(record)) {
            for (let i = 0, len = record.length; i < len; i++) {
                if (record[i] === null || record[i] === undefined) {
                    return true;
                }
            }
        }
        return false;
    }
    priority() {
        return 2;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, "Eq(nil) | NotExists");
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, "Eq(nil) | NotExists");
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("operator", "Eq(nil) | NotExists", this.priority(), [], {
            order,
            operator: "$eq",
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", "Eq(nil) | NotExists", {
            order,
            operator: "$eq",
        });
    }
}
exports.NullNode = NullNode;
/** Null condition with converter support for scalars and array elements. */
class NullConvNode extends NullNode {
    cfg;
    constructor(cfg) {
        super();
        this.cfg = cfg;
    }
    isNullConverted(value) {
        if (value === null || value === undefined || value === types_js_1.MISSING) {
            return true;
        }
        const converted = this.cfg.applyConverter(value);
        return converted === null || converted === undefined;
    }
    match(record) {
        if (this.isNullConverted(record)) {
            return true;
        }
        if (Array.isArray(record)) {
            for (let i = 0, len = record.length; i < len; i++) {
                if (this.isNullConverted(record[i])) {
                    return true;
                }
            }
        }
        return false;
    }
}
exports.NullConvNode = NullConvNode;
exports.OrderKind = {
    Gt: 0,
    Gte: 1,
    Lt: 2,
    Lte: 3,
};
exports.ORDER_NAMES = ["Gt", "Gte", "Lt", "Lte"];
class BaseOrderNode {
    kind;
    condition;
    constructor(kind, condition) {
        this.kind = kind;
        this.condition = condition;
    }
    priority() {
        return 2;
    }
    label() {
        return `${exports.ORDER_NAMES[this.kind]}(${(0, format_js_1.formatValue)(this.condition)})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    opName() {
        return `$${exports.ORDER_NAMES[this.kind].toLowerCase()}`;
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("operator", this.label(), this.priority(), [], {
            order,
            operator: this.opName(),
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.label(), {
            order,
            operator: this.opName(),
        });
    }
}
exports.BaseOrderNode = BaseOrderNode;
class OrderNode extends BaseOrderNode {
    match(record) {
        const cmp = (0, compare_js_1.compareValues)(record, this.condition);
        if (cmp === undefined) {
            return false;
        }
        switch (this.kind) {
            case exports.OrderKind.Gt:
                return cmp > 0;
            case exports.OrderKind.Gte:
                return cmp >= 0;
            case exports.OrderKind.Lt:
                return cmp < 0;
            case exports.OrderKind.Lte:
                return cmp <= 0;
        }
    }
}
exports.OrderNode = OrderNode;
  },
  "./match/composite.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime composite logical matchers)
 *
 * Implements `$and` (`AllOfNode`), `$or` (`AnyOfNode`), `$nor` (`NoneOfNode`),
 * and `$not` (`NotNode`). Supports dynamic child re-sorting when lazy array
 * matchers change priority at runtime.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotNode = exports.NoneOfNode = exports.AnyOfNode = exports.AllOfNode = void 0;
const format_js_1 = require("../utils/format.js");
const explain_js_1 = require("./explain.js");
const node_js_1 = require("./node.js");
function resortGroupChildren(children) {
    if (children.length <= 1) {
        return children;
    }
    const next = children.slice();
    (0, node_js_1.sortByPriority)(next);
    return next;
}
class AllOfNode {
    parent;
    _children;
    constructor(children) {
        this._children = children;
        for (let i = 0; i < children.length; i++) {
            children[i].setParent?.(this);
        }
    }
    get children() {
        return this._children;
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this._children = resortGroupChildren(this._children);
        this.parent?.onChildPriorityChanged();
    }
    match(record) {
        const children = this._children;
        for (let i = 0; i < children.length; i++) {
            if (!children[i].match(record)) {
                return false;
            }
        }
        return true;
    }
    priority() {
        const children = this._children;
        let total = 1;
        for (let i = 0; i < children.length; i++) {
            total += children[i].priority();
        }
        return total;
    }
    explain(lines, prefix, isLast, isRoot) {
        const children = this._children;
        if (children.length === 0) {
            (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, "And (empty)");
            return;
        }
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, "And", children);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceGroup)(record, lines, prefix, isLast, isRoot, "And", this._children, false);
    }
    explainTree(order) {
        return (0, explain_js_1.explainGroupTree)(this, "and", "And", "$and", this._children, order);
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceGroupTree)(this, record, "and", "And", "$and", this._children, false, order);
    }
}
exports.AllOfNode = AllOfNode;
class AnyOfNode {
    parent;
    _children;
    constructor(children) {
        this._children = children;
        for (let i = 0; i < children.length; i++) {
            children[i].setParent?.(this);
        }
    }
    get children() {
        return this._children;
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this._children = resortGroupChildren(this._children);
        this.parent?.onChildPriorityChanged();
    }
    match(record) {
        const children = this._children;
        for (let i = 0; i < children.length; i++) {
            if (children[i].match(record)) {
                return true;
            }
        }
        return false;
    }
    priority() {
        const children = this._children;
        let total = 1;
        for (let i = 0; i < children.length; i++) {
            total += children[i].priority();
        }
        return total;
    }
    explain(lines, prefix, isLast, isRoot) {
        const children = this._children;
        if (children.length === 0) {
            (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, "Or (empty)");
            return;
        }
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, "Or", children);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceGroup)(record, lines, prefix, isLast, isRoot, "Or", this._children, true);
    }
    explainTree(order) {
        return (0, explain_js_1.explainGroupTree)(this, "or", "Or", "$or", this._children, order);
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceGroupTree)(this, record, "or", "Or", "$or", this._children, true, order);
    }
}
exports.AnyOfNode = AnyOfNode;
class NoneOfNode {
    parent;
    _children;
    constructor(children) {
        this._children = children;
        for (let i = 0; i < children.length; i++) {
            children[i].setParent?.(this);
        }
    }
    get children() {
        return this._children;
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this._children = resortGroupChildren(this._children);
        this.parent?.onChildPriorityChanged();
    }
    match(record) {
        const children = this._children;
        for (let i = 0; i < children.length; i++) {
            if (children[i].match(record)) {
                return false;
            }
        }
        return true;
    }
    priority() {
        const children = this._children;
        let total = 2;
        for (let i = 0; i < children.length; i++) {
            total += children[i].priority();
        }
        return total;
    }
    explain(lines, prefix, isLast, isRoot) {
        const children = this._children;
        if (children.length === 0) {
            (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, "Nor (empty)");
            return;
        }
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, "Nor", children);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceGroup)(record, lines, prefix, isLast, isRoot, "Nor", this._children, true, true);
    }
    explainTree(order) {
        return (0, explain_js_1.explainGroupTree)(this, "nor", "Nor", "$nor", this._children, order);
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceGroupTree)(this, record, "nor", "Nor", "$nor", this._children, true, order, true);
    }
}
exports.NoneOfNode = NoneOfNode;
/**
 * Negates a condition, so it also matches missing fields. `isDocument` is set for negated field
 * paths in a document context: a record it rejects (null, a scalar, a non-document array
 * element) never matches, as MongoDB never evaluates a field path against it.
 */
class NotNode {
    inner;
    isDocument;
    parent;
    constructor(inner, isDocument) {
        this.inner = inner;
        this.isDocument = isDocument;
        inner.setParent?.(this);
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this.parent?.onChildPriorityChanged();
    }
    rejects(record) {
        return this.isDocument !== undefined && !this.isDocument(record);
    }
    match(record) {
        if (this.rejects(record)) {
            return false;
        }
        return !this.inner.match(record);
    }
    priority() {
        return 2 + this.inner.priority();
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, "Not", [this.inner]);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        if (this.rejects(record)) {
            (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, `[FAIL] Not | value=${(0, format_js_1.formatTraceValue)(record)}`);
            return false;
        }
        return (0, explain_js_1.traceWrapped)(record, lines, prefix, isLast, isRoot, "Not", this.inner, true);
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("not", "Not", this.priority(), [this.inner.explainTree()], {
            order,
            operator: "$not",
        });
    }
    traceTree(record, order) {
        if (this.rejects(record)) {
            return (0, explain_js_1.makeTraceNode)("not", false, "Not", this.priority(), record, [(0, explain_js_1.markTreeSkipped)(this.inner.explainTree(), "non-container")], { order, operator: "$not", detail: "non-container" });
        }
        return (0, explain_js_1.traceWrappedTree)(this, record, "not", "Not", this.inner, true, {
            order,
            operator: "$not",
        });
    }
}
exports.NotNode = NotNode;
  },
  "./match/custom.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime custom operator matcher)
 *
 * Wraps user-defined `withOperator(...)` predicates in a `MatcherNode`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomOpNode = void 0;
const types_js_1 = require("../types.js");
const format_js_1 = require("../utils/format.js");
const explain_js_1 = require("./explain.js");
class CustomOpNode {
    name;
    arg;
    pred;
    priorityWeight;
    constructor(name, arg, pred, priorityHint) {
        this.name = name;
        this.arg = arg;
        this.pred = pred;
        this.priorityWeight = priorityHint !== undefined && priorityHint > 0 ? priorityHint : 3;
    }
    match(record) {
        if (record === types_js_1.MISSING) {
            return this.pred(undefined, false);
        }
        return this.pred(record, true);
    }
    priority() {
        return this.priorityWeight;
    }
    label() {
        return `${this.name}(${(0, format_js_1.formatValue)(this.arg)})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("custom", this.label(), this.priority(), [], {
            order,
            operator: this.name,
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "custom", this.label(), {
            order,
            operator: this.name,
        });
    }
}
exports.CustomOpNode = CustomOpNode;
  },
  "./match/existence.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime existence / presence matchers)
 *
 * Implements `$exists` and `$present` via `BoolOperatorNode`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoolOperatorNode = void 0;
const explain_js_1 = require("./explain.js");
class BoolOperatorNode {
    op;
    operatorName;
    want;
    predicate;
    constructor(op, operatorName, want, predicate) {
        this.op = op;
        this.operatorName = operatorName;
        this.want = want;
        this.predicate = predicate;
    }
    match(record) {
        return this.predicate(record, this.want);
    }
    priority() {
        return 2;
    }
    label() {
        return `${this.op}(${this.want})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("operator", this.label(), this.priority(), [], {
            order,
            operator: this.operatorName,
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.label(), {
            order,
            operator: this.operatorName,
        });
    }
}
exports.BoolOperatorNode = BoolOperatorNode;
  },
  "./match/explain.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime explain & trace rendering)
 *
 * Shared ASCII tree formatting and structured `ExplainNode`/`TraceNode`
 * builders used by all runtime `MatcherNode` implementations.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.childPrefixFor = childPrefixFor;
exports.writeTreeLine = writeTreeLine;
exports.statusLabel = statusLabel;
exports.traceStatus = traceStatus;
exports.traceLeaf = traceLeaf;
exports.explainBranch = explainBranch;
exports.traceGroup = traceGroup;
exports.traceWrapped = traceWrapped;
exports.valueSnapshotFields = valueSnapshotFields;
exports.makeExplainNode = makeExplainNode;
exports.makeTraceNode = makeTraceNode;
exports.traceLeafTreeNode = traceLeafTreeNode;
exports.markTreeSkipped = markTreeSkipped;
exports.explainGroupTree = explainGroupTree;
exports.traceGroupTree = traceGroupTree;
exports.traceWrappedTree = traceWrappedTree;
const types_js_1 = require("../types.js");
const format_js_1 = require("../utils/format.js");
function childPrefixFor(prefix, isLast, isRoot) {
    if (isRoot) {
        return "";
    }
    return isLast ? `${prefix}    ` : `${prefix}│   `;
}
function writeTreeLine(lines, prefix, isLast, isRoot, line) {
    if (isRoot) {
        lines.push(line);
        return "";
    }
    lines.push(`${prefix}${isLast ? "└── " : "├── "}${line}`);
    return childPrefixFor(prefix, isLast, false);
}
function statusLabel(matched) {
    return matched ? "PASS" : "FAIL";
}
function traceStatus(matched) {
    return matched ? "pass" : "fail";
}
function traceLeaf(node, record, lines, prefix, isLast, isRoot, label) {
    const matched = node.match(record);
    writeTreeLine(lines, prefix, isLast, isRoot, `[${statusLabel(matched)}] ${label} | value=${(0, format_js_1.formatTraceValue)(record)}`);
    return matched;
}
function explainBranch(lines, prefix, isLast, isRoot, label, children) {
    const childPrefix = writeTreeLine(lines, prefix, isLast, isRoot, label);
    for (let i = 0; i < children.length; i++) {
        children[i].explain(lines, childPrefix, i === children.length - 1, false);
    }
}
function traceGroup(record, lines, prefix, isLast, isRoot, op, children, stopOn, invert = false) {
    if (children.length === 0) {
        const matched = invert ? stopOn : !stopOn;
        writeTreeLine(lines, prefix, isLast, isRoot, `[${statusLabel(matched)}] ${op} (empty) | value=${(0, format_js_1.formatTraceValue)(record)}`);
        return matched;
    }
    const childPrefix = childPrefixFor(prefix, isLast, isRoot);
    const childLines = [];
    let matched = !stopOn;
    for (let i = 0; i < children.length; i++) {
        const res = children[i].trace(record, childLines, childPrefix, i === children.length - 1, false);
        if (res === stopOn) {
            matched = stopOn;
            const rem = children.length - i - 1;
            if (rem > 0) {
                writeTreeLine(childLines, childPrefix, true, false, `[SKIP] ${rem} remaining branch(es) (short-circuited)`);
            }
            break;
        }
    }
    if (invert) {
        matched = !matched;
    }
    writeTreeLine(lines, prefix, isLast, isRoot, `[${statusLabel(matched)}] ${op} | value=${(0, format_js_1.formatTraceValue)(record)}`);
    for (const line of childLines) {
        lines.push(line);
    }
    return matched;
}
function traceWrapped(record, lines, prefix, isLast, isRoot, label, inner, invert) {
    const childPrefix = childPrefixFor(prefix, isLast, isRoot);
    const childLines = [];
    let matched = inner.trace(record, childLines, childPrefix, true, false);
    if (invert) {
        matched = !matched;
    }
    writeTreeLine(lines, prefix, isLast, isRoot, `[${statusLabel(matched)}] ${label} | value=${(0, format_js_1.formatTraceValue)(record)}`);
    for (const line of childLines) {
        lines.push(line);
    }
    return matched;
}
function valueSnapshotFields(record) {
    if (record === types_js_1.MISSING || record === undefined) {
        return { valueText: "<missing>", value: undefined, exists: false };
    }
    return {
        valueText: (0, format_js_1.formatTraceValue)(record),
        value: (0, format_js_1.snapshotTraceValue)(record),
        exists: true,
    };
}
function makeExplainNode(kind, label, priority, children, meta) {
    const node = { kind, label, priority, children };
    if (meta?.order !== undefined)
        node.order = meta.order;
    if (meta?.operator !== undefined)
        node.operator = meta.operator;
    if (meta?.field !== undefined)
        node.field = meta.field;
    if (meta?.detail !== undefined)
        node.detail = meta.detail;
    return node;
}
function makeTraceNode(kind, matched, label, priority, record, children, meta) {
    const snap = valueSnapshotFields(record);
    const node = {
        kind,
        status: traceStatus(matched),
        label,
        priority,
        valueText: snap.valueText,
        exists: snap.exists,
        children,
    };
    if (snap.exists)
        node.value = snap.value;
    if (meta?.order !== undefined)
        node.order = meta.order;
    if (meta?.operator !== undefined)
        node.operator = meta.operator;
    if (meta?.field !== undefined)
        node.field = meta.field;
    if (meta?.detail !== undefined)
        node.detail = meta.detail;
    return node;
}
function traceLeafTreeNode(node, record, kind, label, meta) {
    return makeTraceNode(kind, node.match(record), label, node.priority(), record, [], meta);
}
function markTreeSkipped(explain, detail = "short-circuited") {
    const out = {
        kind: explain.kind,
        status: "skip",
        label: explain.label,
        priority: explain.priority,
        detail,
        children: explain.children.map((c) => markTreeSkipped(c, detail)),
    };
    if (explain.order !== undefined)
        out.order = explain.order;
    if (explain.operator !== undefined)
        out.operator = explain.operator;
    if (explain.field !== undefined)
        out.field = explain.field;
    return out;
}
function explainGroupTree(node, kind, opName, operator, children, order) {
    const isEmpty = children.length === 0;
    return makeExplainNode(kind, isEmpty ? `${opName} (empty)` : opName, node.priority(), children.map((c, i) => c.explainTree(i)), {
        order,
        operator,
        detail: isEmpty ? "empty" : undefined,
    });
}
function traceGroupTree(node, record, kind, opName, operator, children, stopOn, order, invert = false) {
    if (children.length === 0) {
        return makeTraceNode(kind, invert ? stopOn : !stopOn, `${opName} (empty)`, node.priority(), record, [], {
            order,
            operator,
            detail: "empty",
        });
    }
    const childTrees = [];
    let matched = !stopOn;
    for (let i = 0; i < children.length; i++) {
        const childTrace = children[i].traceTree(record, i);
        childTrees.push(childTrace);
        if ((childTrace.status === "pass") === stopOn) {
            matched = stopOn;
            for (let j = i + 1; j < children.length; j++) {
                childTrees.push(markTreeSkipped(children[j].explainTree(j)));
            }
            break;
        }
    }
    if (invert) {
        matched = !matched;
    }
    return makeTraceNode(kind, matched, opName, node.priority(), record, childTrees, {
        order,
        operator,
    });
}
function traceWrappedTree(node, record, kind, label, inner, invert, meta) {
    const innerTree = inner.traceTree(record);
    const innerPassed = innerTree.status === "pass";
    const matched = invert ? !innerPassed : innerPassed;
    return makeTraceNode(kind, matched, label, node.priority(), record, [innerTree], meta);
}
  },
  "./match/field.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime field extraction & literal array-record dispatch)
 *
 * Implements `FieldNode`, `ExtFieldNode` (custom field hooks), `LiteralNode`,
 * and `ExtLiteralNode` (converter-aware lazy array-record matching).
 *
 * Note: `LiteralNode` receives an injected `buildArrayMatcher` thunk from the
 * compile layer so `src/match/` has zero imports from `src/compile/`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExtLiteralNode = exports.LiteralNode = exports.ExtFieldNode = exports.FieldNode = void 0;
const types_js_1 = require("../types.js");
const format_js_1 = require("../utils/format.js");
const guards_js_1 = require("../utils/guards.js");
const explain_js_1 = require("./explain.js");
const INVALID_CONTAINER = Symbol("mongory.invalidContainer");
class FieldNode {
    field;
    index;
    literal;
    isNested;
    parent;
    constructor(field, index, literal, isNested) {
        this.field = field;
        this.index = index;
        this.literal = literal;
        this.isNested = isNested;
        literal.setParent?.(this);
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this.parent?.onChildPriorityChanged();
    }
    extract(record) {
        if (!(0, guards_js_1.isFieldContainer)(record)) {
            return INVALID_CONTAINER;
        }
        if (Array.isArray(record)) {
            if (this.index !== undefined) {
                let idx = this.index;
                if (idx < 0) {
                    idx += record.length;
                }
                if (idx >= 0 && idx < record.length) {
                    return record[idx];
                }
            }
            return types_js_1.MISSING;
        }
        if (Object.hasOwn(record, this.field)) {
            const val = record[this.field];
            return val === undefined ? types_js_1.MISSING : val;
        }
        return types_js_1.MISSING;
    }
    match(record) {
        const val = this.extract(record);
        if (val === INVALID_CONTAINER) {
            if (this.isNested) {
                return this.literal.match(types_js_1.MISSING);
            }
            return false;
        }
        return this.literal.match(val);
    }
    priority() {
        return 1 + this.literal.priority();
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.explainBranch)(lines, prefix, isLast, isRoot, `Field(${JSON.stringify(this.field)})`, [this.literal]);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        const val = this.extract(record);
        if (val === INVALID_CONTAINER) {
            if (this.isNested) {
                return (0, explain_js_1.traceWrapped)(types_js_1.MISSING, lines, prefix, isLast, isRoot, `Field(${JSON.stringify(this.field)})`, this.literal, false);
            }
            (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, `[FAIL] Field(${JSON.stringify(this.field)}) | value=${(0, format_js_1.formatTraceValue)(record)}`);
            return false;
        }
        return (0, explain_js_1.traceWrapped)(val, lines, prefix, isLast, isRoot, `Field(${JSON.stringify(this.field)})`, this.literal, false);
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("field", `Field(${JSON.stringify(this.field)})`, this.priority(), [this.literal.explainTree()], { order, field: this.field });
    }
    traceTree(record, order) {
        const label = `Field(${JSON.stringify(this.field)})`;
        const val = this.extract(record);
        if (val === INVALID_CONTAINER) {
            if (this.isNested) {
                return (0, explain_js_1.traceWrappedTree)(this, types_js_1.MISSING, "field", label, this.literal, false, {
                    order,
                    field: this.field,
                });
            }
            return (0, explain_js_1.makeTraceNode)("field", false, label, this.priority(), record, [(0, explain_js_1.markTreeSkipped)(this.literal.explainTree(), "non-container")], { order, field: this.field, detail: "non-container" });
        }
        return (0, explain_js_1.traceWrappedTree)(this, val, "field", label, this.literal, false, {
            order,
            field: this.field,
        });
    }
}
exports.FieldNode = FieldNode;
class ExtFieldNode extends FieldNode {
    cfg;
    constructor(field, index, literal, isNested, cfg) {
        super(field, index, literal, isNested);
        this.cfg = cfg;
    }
    extract(record) {
        if (record !== null &&
            record !== undefined &&
            record !== types_js_1.MISSING &&
            typeof record === "object" &&
            !Array.isArray(record)) {
            const custom = this.cfg.resolveCustomField(record, this.field);
            if (custom.handled) {
                return custom.value;
            }
        }
        return super.extract(record);
    }
}
exports.ExtFieldNode = ExtFieldNode;
class LiteralNode {
    dispatched;
    buildArrayMatcher;
    arrayRecord;
    parent;
    constructor(dispatched, buildArrayMatcher) {
        this.dispatched = dispatched;
        this.buildArrayMatcher = buildArrayMatcher;
        dispatched.setParent?.(this);
    }
    setParent(parent) {
        this.parent = parent;
    }
    onChildPriorityChanged() {
        this.parent?.onChildPriorityChanged();
    }
    ensureArrayRecord() {
        if (!this.arrayRecord) {
            const prevPriority = this.priority();
            const built = this.buildArrayMatcher();
            built.setParent?.(this);
            this.arrayRecord = built;
            if (this.priority() !== prevPriority) {
                this.parent?.onChildPriorityChanged();
            }
        }
        return this.arrayRecord;
    }
    match(record) {
        if (Array.isArray(record)) {
            return this.ensureArrayRecord().match(record);
        }
        return this.dispatched.match(record);
    }
    priority() {
        return (this.arrayRecord ?? this.dispatched).priority();
    }
    explain(lines, prefix, isLast, isRoot) {
        (this.arrayRecord ?? this.dispatched).explain(lines, prefix, isLast, isRoot);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        if (Array.isArray(record)) {
            return this.ensureArrayRecord().trace(record, lines, prefix, isLast, isRoot);
        }
        return this.dispatched.trace(record, lines, prefix, isLast, isRoot);
    }
    explainTree(order) {
        return (this.arrayRecord ?? this.dispatched).explainTree(order);
    }
    traceTree(record, order) {
        if (Array.isArray(record)) {
            return this.ensureArrayRecord().traceTree(record, order);
        }
        return this.dispatched.traceTree(record, order);
    }
}
exports.LiteralNode = LiteralNode;
class ExtLiteralNode extends LiteralNode {
    cfg;
    convertArrayContainer;
    constructor(dispatched, buildArrayMatcher, cfg, convertArrayContainer) {
        super(dispatched, buildArrayMatcher);
        this.cfg = cfg;
        this.convertArrayContainer = convertArrayContainer;
    }
    match(record) {
        if (Array.isArray(record)) {
            return this.ensureArrayRecord().match(record);
        }
        if (this.convertArrayContainer && record !== null && typeof record === "object") {
            const converted = this.cfg.applyConverter(record);
            if (Array.isArray(converted)) {
                return this.ensureArrayRecord().match(converted);
            }
        }
        return this.dispatched.match(record);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        if (Array.isArray(record)) {
            return this.ensureArrayRecord().trace(record, lines, prefix, isLast, isRoot);
        }
        if (this.convertArrayContainer && record !== null && typeof record === "object") {
            const converted = this.cfg.applyConverter(record);
            if (Array.isArray(converted)) {
                return this.ensureArrayRecord().trace(converted, lines, prefix, isLast, isRoot);
            }
        }
        return this.dispatched.trace(record, lines, prefix, isLast, isRoot);
    }
    traceTree(record, order) {
        if (Array.isArray(record)) {
            return this.ensureArrayRecord().traceTree(record, order);
        }
        if (this.convertArrayContainer && record !== null && typeof record === "object") {
            const converted = this.cfg.applyConverter(record);
            if (Array.isArray(converted)) {
                return this.ensureArrayRecord().traceTree(converted, order);
            }
        }
        return this.dispatched.traceTree(record, order);
    }
}
exports.ExtLiteralNode = ExtLiteralNode;
  },
  "./match/inclusion_fast.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match — inclusion performance fast paths
 *
 * O(1) type-bucketed hash lookup (`InLookup`) for large `$in`/`$nin` lists
 * (`>= IN_SET_THRESHOLD`) and `StringInNode` for pure-string lists.
 *
 * General semantic inclusion matchers live in `./inclusion_semantic.ts`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.StringInNode = exports.IN_SET_THRESHOLD = void 0;
exports.buildInLookup = buildInLookup;
exports.lookupContains = lookupContains;
const types_js_1 = require("../types.js");
const compare_js_1 = require("../utils/compare.js");
const format_js_1 = require("../utils/format.js");
const explain_js_1 = require("./explain.js");
exports.IN_SET_THRESHOLD = 16;
function buildInLookup(items) {
    const lookup = {
        hasNull: false,
        hasTrue: false,
        hasFalse: false,
        strings: undefined,
        numbers: undefined,
        bigints: undefined,
        dates: undefined,
        fallback: [],
    };
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item === null) {
            lookup.hasNull = true;
        }
        else if (item === true) {
            lookup.hasTrue = true;
        }
        else if (item === false) {
            lookup.hasFalse = true;
        }
        else if (typeof item === "string") {
            lookup.strings ??= new Set();
            lookup.strings.add(item);
        }
        else if (typeof item === "number") {
            // IEEE-754: NaN never equals anything, whereas JS Set uses SameValueZero.
            if (!Number.isNaN(item)) {
                lookup.numbers ??= new Set();
                lookup.numbers.add(item);
            }
        }
        else if (typeof item === "bigint") {
            lookup.bigints ??= new Set();
            lookup.bigints.add(item);
        }
        else if (item instanceof Date) {
            const ts = item.getTime();
            if (!Number.isNaN(ts)) {
                lookup.dates ??= new Set();
                lookup.dates.add(ts);
            }
        }
        else if (item !== undefined && item !== types_js_1.MISSING) {
            lookup.fallback.push(item);
        }
    }
    return lookup;
}
function lookupContains(lookup, value) {
    if (value === types_js_1.MISSING || value === undefined) {
        return false;
    }
    if (value === null) {
        return lookup.hasNull;
    }
    if (typeof value === "boolean") {
        return value ? lookup.hasTrue : lookup.hasFalse;
    }
    if (typeof value === "string") {
        return lookup.strings?.has(value) === true;
    }
    if (typeof value === "number") {
        if (Number.isNaN(value)) {
            return false;
        }
        if (lookup.numbers?.has(value) === true) {
            return true;
        }
        if (lookup.bigints && Number.isInteger(value)) {
            return lookup.bigints.has(BigInt(value));
        }
        return false;
    }
    if (typeof value === "bigint") {
        if (lookup.bigints?.has(value) === true) {
            return true;
        }
        if (lookup.numbers) {
            const asNum = Number(value);
            if (Number.isFinite(asNum) && BigInt(asNum) === value && lookup.numbers.has(asNum)) {
                return true;
            }
        }
        return false;
    }
    if (value instanceof Date) {
        const ts = value.getTime();
        return !Number.isNaN(ts) && lookup.dates?.has(ts) === true;
    }
    for (let i = 0; i < lookup.fallback.length; i++) {
        if ((0, compare_js_1.valuesEqual)(value, lookup.fallback[i])) {
            return true;
        }
    }
    return false;
}
class StringInNode {
    items;
    negate;
    set;
    constructor(items, negate) {
        this.items = items;
        this.negate = negate;
        if (items.length >= exports.IN_SET_THRESHOLD) {
            this.set = new Set(items);
        }
    }
    containsString(v) {
        if (typeof v !== "string") {
            return false;
        }
        if (this.set) {
            return this.set.has(v);
        }
        for (let i = 0, len = this.items.length; i < len; i++) {
            if (v === this.items[i]) {
                return true;
            }
        }
        return false;
    }
    match(record) {
        let found = false;
        if (Array.isArray(record)) {
            for (let i = 0, len = record.length; i < len; i++) {
                if (this.containsString(record[i])) {
                    found = true;
                    break;
                }
            }
        }
        else {
            found = this.containsString(record);
        }
        return found !== this.negate;
    }
    priority() {
        const base = this.set ? 3 : 2 + Math.floor(this.items.length / 8);
        return this.negate ? base + 1 : base;
    }
    label() {
        return `${this.negate ? "Nin" : "In"}(${(0, format_js_1.formatValue)(this.items)})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("operator", this.label(), this.priority(), [], {
            order,
            operator: this.negate ? "$nin" : "$in",
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.label(), {
            order,
            operator: this.negate ? "$nin" : "$in",
        });
    }
}
exports.StringInNode = StringInNode;
  },
  "./match/inclusion_semantic.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match — semantic inclusion matchers
 *
 * Implements general `$in`/`$nin` (`InNode`) and converter-aware inclusion
 * (`InConvNode`), delegating large mixed sets to `./inclusion_fast.ts`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.InConvNode = exports.InNode = void 0;
const types_js_1 = require("../types.js");
const compare_js_1 = require("../utils/compare.js");
const format_js_1 = require("../utils/format.js");
const compare_semantic_js_1 = require("./compare_semantic.js");
const explain_js_1 = require("./explain.js");
const inclusion_fast_js_1 = require("./inclusion_fast.js");
/** A null item also matches a missing field, as in MongoDB. */
class InNode {
    items;
    negate;
    lookup;
    hasNull;
    constructor(items, negate) {
        this.items = items;
        this.negate = negate;
        if (items.length >= inclusion_fast_js_1.IN_SET_THRESHOLD) {
            this.lookup = (0, inclusion_fast_js_1.buildInLookup)(items);
        }
        this.hasNull = items.includes(null);
    }
    contains(v) {
        if (v === types_js_1.MISSING || v === undefined) {
            return this.hasNull;
        }
        if (this.lookup) {
            return (0, inclusion_fast_js_1.lookupContains)(this.lookup, v);
        }
        for (let i = 0; i < this.items.length; i++) {
            if ((0, compare_js_1.valuesEqual)(v, this.items[i])) {
                return true;
            }
        }
        return false;
    }
    match(record) {
        let found = false;
        if (Array.isArray(record)) {
            for (let i = 0, len = record.length; i < len; i++) {
                if (this.contains(record[i])) {
                    found = true;
                    break;
                }
            }
        }
        else {
            found = this.contains(record);
        }
        return found !== this.negate;
    }
    priority() {
        const base = this.lookup
            ? 3 + Math.floor(this.lookup.fallback.length / 8)
            : 2 + Math.floor(this.items.length / 8);
        return this.negate ? base + 1 : base;
    }
    label() {
        return `${this.negate ? "Nin" : "In"}(${(0, format_js_1.formatValue)(this.items)})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("operator", this.label(), this.priority(), [], {
            order,
            operator: this.negate ? "$nin" : "$in",
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.label(), {
            order,
            operator: this.negate ? "$nin" : "$in",
        });
    }
}
exports.InNode = InNode;
class InConvNode {
    base;
    cfg;
    constructor(base, cfg) {
        this.base = base;
        this.cfg = cfg;
    }
    contains(v) {
        if (v === types_js_1.MISSING || v === undefined) {
            return this.base.hasNull;
        }
        if (v !== null) {
            const converted = this.cfg.applyConverter(v);
            if (converted !== v) {
                return this.base.contains(converted);
            }
        }
        if (this.base.lookup && typeof v !== "object") {
            return (0, inclusion_fast_js_1.lookupContains)(this.base.lookup, v);
        }
        if (this.base.lookup) {
            if ((0, inclusion_fast_js_1.lookupContains)(this.base.lookup, v)) {
                return true;
            }
            for (let i = 0; i < this.base.lookup.fallback.length; i++) {
                if ((0, compare_semantic_js_1.valuesEqualConv)(v, this.base.lookup.fallback[i], this.cfg)) {
                    return true;
                }
            }
            return false;
        }
        for (let i = 0; i < this.base.items.length; i++) {
            if ((0, compare_semantic_js_1.valuesEqualConv)(v, this.base.items[i], this.cfg)) {
                return true;
            }
        }
        return false;
    }
    match(record) {
        let found = false;
        if (Array.isArray(record)) {
            for (let i = 0, len = record.length; i < len; i++) {
                if (this.contains(record[i])) {
                    found = true;
                    break;
                }
            }
        }
        else {
            found = this.contains(record);
        }
        return found !== this.base.negate;
    }
    priority() {
        return this.base.priority();
    }
    explain(lines, prefix, isLast, isRoot) {
        this.base.explain(lines, prefix, isLast, isRoot);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.base.label());
    }
    explainTree(order) {
        return this.base.explainTree(order);
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.base.label(), {
            order,
            operator: this.base.negate ? "$nin" : "$in",
        });
    }
}
exports.InConvNode = InConvNode;
  },
  "./match/matcher.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (public runtime callable Matcher facade)
 *
 * Wraps the compiled root `MatcherNode` as a callable predicate function
 * (`users.filter(matcher)`) with unbound-safe evaluation, debugging, and
 * collection helper methods attached.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Matcher = void 0;
class Matcher {
    constructor() {
        // Instantiated exclusively via `Matcher._fromRoot`.
    }
    /** @internal */
    static _fromRoot(root) {
        const match = (record) => root.match(record);
        const explain = () => {
            const lines = [];
            root.explain(lines, "", true, true);
            return lines.length > 0 ? `${lines.join("\n")}\n` : "";
        };
        const explainTree = () => root.explainTree();
        const trace = (record) => {
            const lines = [];
            const matched = root.trace(record, lines, "", true, true);
            return {
                matched,
                trace: lines.length > 0 ? `${lines.join("\n")}\n` : "",
            };
        };
        const traceTree = (record) => {
            const tree = root.traceTree(record);
            return {
                matched: tree.status === "pass",
                tree,
            };
        };
        const filter = (records) => {
            const out = [];
            if (Array.isArray(records)) {
                for (let i = 0, len = records.length; i < len; i++) {
                    const r = records[i];
                    if (root.match(r)) {
                        out.push(r);
                    }
                }
                return out;
            }
            for (const r of records) {
                if (root.match(r)) {
                    out.push(r);
                }
            }
            return out;
        };
        const filterLimit = (records, limit) => {
            if (limit === 0 || Number.isNaN(limit)) {
                return [];
            }
            if (limit < 0 || !Number.isFinite(limit)) {
                return filter(records);
            }
            const max = Math.trunc(limit);
            if (max <= 0) {
                return [];
            }
            const out = [];
            if (Array.isArray(records)) {
                for (let i = 0, len = records.length; i < len; i++) {
                    const r = records[i];
                    if (root.match(r)) {
                        out.push(r);
                        if (out.length >= max) {
                            return out;
                        }
                    }
                }
                return out;
            }
            for (const r of records) {
                if (root.match(r)) {
                    out.push(r);
                    if (out.length >= max) {
                        return out;
                    }
                }
            }
            return out;
        };
        const find = (records) => {
            if (Array.isArray(records)) {
                for (let i = 0, len = records.length; i < len; i++) {
                    const r = records[i];
                    if (root.match(r)) {
                        return r;
                    }
                }
                return undefined;
            }
            for (const r of records) {
                if (root.match(r)) {
                    return r;
                }
            }
            return undefined;
        };
        const any = (records) => {
            if (Array.isArray(records)) {
                for (let i = 0, len = records.length; i < len; i++) {
                    if (root.match(records[i])) {
                        return true;
                    }
                }
                return false;
            }
            for (const r of records) {
                if (root.match(r)) {
                    return true;
                }
            }
            return false;
        };
        const count = (records) => {
            let n = 0;
            if (Array.isArray(records)) {
                for (let i = 0, len = records.length; i < len; i++) {
                    if (root.match(records[i])) {
                        n++;
                    }
                }
                return n;
            }
            for (const r of records) {
                if (root.match(r)) {
                    n++;
                }
            }
            return n;
        };
        const callable = Object.assign(match, {
            match,
            explain,
            explainTree,
            trace,
            traceTree,
            filter,
            filterLimit,
            find,
            any,
            count,
        });
        Object.setPrototypeOf(callable, Matcher.prototype);
        return callable;
    }
}
exports.Matcher = Matcher;
Object.setPrototypeOf(Matcher.prototype, Function.prototype);
  },
  "./match/node.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime core contracts)
 *
 * Defines the `MatcherNode` runtime interface, priority sorting, and the
 * `ConvValueNode` decorator that applies registered value converters at match time.
 * Zero imports from `src/compile/`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConvValueNode = void 0;
exports.sortByPriority = sortByPriority;
const types_js_1 = require("../types.js");
const format_js_1 = require("../utils/format.js");
const explain_js_1 = require("./explain.js");
function sortByPriority(children) {
    children.sort((a, b) => a.priority() - b.priority());
}
/**
 * Runtime decorator wrapping a leaf matcher when `withConverter` options are active.
 * Keeps the default (no-converter) hot path completely free of converter checks.
 */
class ConvValueNode {
    cfg;
    inner;
    fixedLabel;
    constructor(cfg, inner, fixedLabel) {
        this.cfg = cfg;
        this.inner = inner;
        this.fixedLabel = fixedLabel;
    }
    match(record) {
        if (record === types_js_1.MISSING || record === null || record === undefined) {
            return this.inner.match(record);
        }
        const converted = this.cfg.applyConverter(record);
        return this.inner.match(converted);
    }
    priority() {
        return this.inner.priority();
    }
    explain(lines, prefix, isLast, isRoot) {
        this.inner.explain(lines, prefix, isLast, isRoot);
    }
    trace(record, lines, prefix, isLast, isRoot) {
        const matched = this.match(record);
        let label = this.fixedLabel;
        if (!label) {
            const tmp = [];
            this.inner.explain(tmp, "", true, true);
            label = tmp[0] ?? "";
        }
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, `[${(0, explain_js_1.statusLabel)(matched)}] ${label} | value=${(0, format_js_1.formatTraceValue)(record)}`);
        return matched;
    }
    explainTree(order) {
        return this.inner.explainTree(order);
    }
    traceTree(record, order) {
        const matched = this.match(record);
        const exp = this.inner.explainTree(order);
        return (0, explain_js_1.makeTraceNode)(exp.kind, matched, exp.label, exp.priority, record, [], { order, operator: exp.operator });
    }
}
exports.ConvValueNode = ConvValueNode;
  },
  "./match/regex.js": function(exports, require, module) {
"use strict";
/**
 * Layer: match (runtime regex matcher)
 *
 * Implements `$regex` using a precompiled, stateless `RegExp`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegexNode = void 0;
const explain_js_1 = require("./explain.js");
class RegexNode {
    re;
    constructor(re) {
        this.re = re;
    }
    match(record) {
        return typeof record === "string" && this.re.test(record);
    }
    priority() {
        return this.re.source.startsWith("^") ? 8 : 20;
    }
    label() {
        return `Regex(${this.re.toString()})`;
    }
    explain(lines, prefix, isLast, isRoot) {
        (0, explain_js_1.writeTreeLine)(lines, prefix, isLast, isRoot, this.label());
    }
    trace(record, lines, prefix, isLast, isRoot) {
        return (0, explain_js_1.traceLeaf)(this, record, lines, prefix, isLast, isRoot, this.label());
    }
    explainTree(order) {
        return (0, explain_js_1.makeExplainNode)("operator", this.label(), this.priority(), [], {
            order,
            operator: "$regex",
        });
    }
    traceTree(record, order) {
        return (0, explain_js_1.traceLeafTreeNode)(this, record, "operator", this.label(), {
            order,
            operator: "$regex",
        });
    }
}
exports.RegexNode = RegexNode;
  },
  "./op.js": function(exports, require, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.op = void 0;
/**
 * Built-in Mongory query operator key constants.
 *
 * Using these constants avoids typos in condition keys with zero runtime
 * overhead:
 *
 * ```ts
 * import { mongory } from "mongory-js";
 * import { op } from "mongory-js/op";
 *
 * const matcher = mongory.compile({
 *   age: { [op.gte]: 18, [op.lt]: 65 },
 *   [op.or]: [
 *     { role: { [op.in]: ["admin", "editor"] } },
 *     { name: { [op.regex]: "^a", [op.options]: "i" } },
 *   ],
 * });
 * ```
 */
exports.op = Object.freeze({
    // Comparison operators
    eq: "$eq",
    ne: "$ne",
    gt: "$gt",
    gte: "$gte",
    lt: "$lt",
    lte: "$lte",
    // Inclusion operators
    in: "$in",
    nin: "$nin",
    // Existence operators
    exists: "$exists",
    present: "$present",
    // Logical operators
    and: "$and",
    or: "$or",
    nor: "$nor",
    not: "$not",
    // Array operators
    elemMatch: "$elemMatch",
    every: "$every",
    size: "$size",
    // Regex operator and its modifier key
    regex: "$regex",
    options: "$options",
});
exports.default = exports.op;
  },
  "./options.js": function(exports, require, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withOptions = withOptions;
exports.withMaxDepth = withMaxDepth;
exports.withMaxNodes = withMaxNodes;
exports.withConverter = withConverter;
exports.withField = withField;
exports.withFieldResolver = withFieldResolver;
exports.withOperator = withOperator;
exports.resolveCompileConfig = resolveCompileConfig;
const config_js_1 = require("./config.js");
const errors_js_1 = require("./errors.js");
const guards_js_1 = require("./utils/guards.js");
function makeOption(apply) {
    return { [config_js_1.APPLY_OPTION]: apply };
}
function toTypePredicate(target, optionName, cfg) {
    if (typeof target !== "function") {
        cfg.addError(`${optionName} target must be a class constructor or type-guard function`);
        return undefined;
    }
    if (target === Object) {
        cfg.addError(`${optionName} does not allow Object as a catch-all type`);
        return undefined;
    }
    if ((0, guards_js_1.isConstructorTarget)(target)) {
        return (v) => v instanceof target;
    }
    return target;
}
/**
 * Bundles multiple compile options into a reusable preset, applying them from
 * left to right (later options override earlier duplicates). Null/undefined entries
 * are ignored.
 */
function withOptions(...options) {
    const snapshot = options.slice();
    return makeOption((cfg) => {
        for (const opt of snapshot) {
            applySingleOption(cfg, opt);
        }
    });
}
/**
 * Overrides the default condition nesting depth limit (`64`).
 * A value `<= 0` disables the depth limit.
 */
function withMaxDepth(depth) {
    return makeOption((cfg) => {
        if (typeof depth !== "number" || !Number.isInteger(depth)) {
            cfg.addError(`withMaxDepth requires an integer, got ${String(depth)}`);
            return;
        }
        cfg.maxDepth = depth;
    });
}
/**
 * Overrides the default compiled AST node limit (`4096`).
 * A value `<= 0` disables the node limit.
 */
function withMaxNodes(nodes) {
    return makeOption((cfg) => {
        if (typeof nodes !== "number" || !Number.isInteger(nodes)) {
            cfg.addError(`withMaxNodes requires an integer, got ${String(nodes)}`);
            return;
        }
        cfg.maxNodes = nodes;
    });
}
function withConverter(target, convert) {
    return makeOption((cfg) => {
        const guard = toTypePredicate(target, "withConverter", cfg);
        if (!guard) {
            return;
        }
        if (typeof convert !== "function") {
            cfg.addError("withConverter converter must be a function");
            return;
        }
        cfg.converters.push({
            guard,
            convert: convert,
        });
    });
}
function withField(arg1, arg2, arg3) {
    return makeOption((cfg) => {
        let guard;
        let name;
        let getter;
        if (typeof arg1 === "string" && arg3 === undefined) {
            name = arg1;
            getter = arg2;
        }
        else {
            guard = toTypePredicate(arg1, "withField", cfg);
            if (!guard) {
                return;
            }
            name = arg2;
            getter = arg3;
        }
        if (typeof name !== "string" || name.length === 0) {
            cfg.addError("withField field name must be a non-empty string");
            return;
        }
        if (typeof getter !== "function") {
            cfg.addError(`withField(${JSON.stringify(name)}) getter must be a function`);
            return;
        }
        let list = cfg.fieldGetters.get(name);
        if (!list) {
            list = [];
            cfg.fieldGetters.set(name, list);
        }
        list.push({ guard, get: getter });
    });
}
function withFieldResolver(arg1, arg2) {
    return makeOption((cfg) => {
        let guard;
        let resolver;
        if (arg2 === undefined) {
            resolver = arg1;
        }
        else {
            guard = toTypePredicate(arg1, "withFieldResolver", cfg);
            if (!guard) {
                return;
            }
            resolver = arg2;
        }
        if (typeof resolver !== "function") {
            cfg.addError("withFieldResolver resolver must be a function");
            return;
        }
        cfg.fieldResolvers.push({
            guard,
            resolve: resolver,
        });
    });
}
/**
 * Registers a custom `$`-prefixed operator scoped strictly to this compile call.
 * Cannot override built-in operators (`$eq`, `$regex`, etc.).
 */
function withOperator(name, operator) {
    return makeOption((cfg) => {
        if (typeof name !== "string" || !name.startsWith("$") || name.length <= 1) {
            cfg.addError(`operator name ${JSON.stringify(name)} must start with "$"`);
            return;
        }
        if (config_js_1.BUILTIN_OPERATORS.has(name)) {
            cfg.addError(`cannot override built-in operator ${JSON.stringify(name)}`);
            return;
        }
        if (!operator || typeof operator.compile !== "function") {
            cfg.addError(`operator ${JSON.stringify(name)} has invalid compile function`);
            return;
        }
        cfg.customOperators.set(name, {
            compile: operator.compile,
            matchElements: Boolean(operator.matchElements),
            priority: operator.priority,
        });
    });
}
const ALLOWED_OPTION_KEYS = new Set([
    "maxDepth",
    "maxNodes",
    "converters",
    "fields",
    "fieldResolvers",
    "operators",
]);
function applyOptionsObject(cfg, obj) {
    for (const key of Object.keys(obj)) {
        if (!ALLOWED_OPTION_KEYS.has(key)) {
            cfg.addError(`unknown option ${JSON.stringify(key)}`);
        }
    }
    if (obj.maxDepth !== undefined) {
        withMaxDepth(obj.maxDepth)[config_js_1.APPLY_OPTION](cfg);
    }
    if (obj.maxNodes !== undefined) {
        withMaxNodes(obj.maxNodes)[config_js_1.APPLY_OPTION](cfg);
    }
    if (obj.converters !== undefined) {
        if (!Array.isArray(obj.converters)) {
            cfg.addError("converters option must be an array");
        }
        else {
            for (const entry of obj.converters) {
                if (Array.isArray(entry) && entry.length === 2) {
                    withConverter(entry[0], entry[1])[config_js_1.APPLY_OPTION](cfg);
                }
                else if ((0, guards_js_1.isPlainObject)(entry)) {
                    withConverter(entry.target, entry.convert)[config_js_1.APPLY_OPTION](cfg);
                }
                else {
                    cfg.addError("converters entry must be [target, convert] or { target, convert }");
                }
            }
        }
    }
    if (obj.fields !== undefined) {
        if (!(0, guards_js_1.isPlainObject)(obj.fields)) {
            cfg.addError("fields option must be a plain object");
        }
        else {
            for (const [name, spec] of Object.entries(obj.fields)) {
                if (typeof spec === "function") {
                    withField(name, spec)[config_js_1.APPLY_OPTION](cfg);
                }
                else if (Array.isArray(spec) && spec.length === 2) {
                    withField(spec[0], name, spec[1])[config_js_1.APPLY_OPTION](cfg);
                }
                else if ((0, guards_js_1.isPlainObject)(spec)) {
                    if (spec.target !== undefined) {
                        withField(spec.target, name, spec.get)[config_js_1.APPLY_OPTION](cfg);
                    }
                    else {
                        withField(name, spec.get)[config_js_1.APPLY_OPTION](cfg);
                    }
                }
                else {
                    cfg.addError(`fields[${JSON.stringify(name)}] must be a getter function, [target, getter], or { target?, get }`);
                }
            }
        }
    }
    if (obj.fieldResolvers !== undefined) {
        if (!Array.isArray(obj.fieldResolvers)) {
            cfg.addError("fieldResolvers option must be an array");
        }
        else {
            for (const entry of obj.fieldResolvers) {
                if (typeof entry === "function") {
                    withFieldResolver(entry)[config_js_1.APPLY_OPTION](cfg);
                }
                else if (Array.isArray(entry) && entry.length === 2) {
                    withFieldResolver(entry[0], entry[1])[config_js_1.APPLY_OPTION](cfg);
                }
                else if ((0, guards_js_1.isPlainObject)(entry)) {
                    if (entry.target !== undefined) {
                        withFieldResolver(entry.target, entry.resolve)[config_js_1.APPLY_OPTION](cfg);
                    }
                    else {
                        withFieldResolver(entry.resolve)[config_js_1.APPLY_OPTION](cfg);
                    }
                }
                else {
                    cfg.addError("fieldResolvers entry must be a resolver function, [target, resolver], or { target?, resolve }");
                }
            }
        }
    }
    if (obj.operators !== undefined) {
        if (!(0, guards_js_1.isPlainObject)(obj.operators)) {
            cfg.addError("operators option must be a plain object");
        }
        else {
            for (const [name, op] of Object.entries(obj.operators)) {
                withOperator(name, op)[config_js_1.APPLY_OPTION](cfg);
            }
        }
    }
}
function applySingleOption(cfg, opt) {
    if (opt === null || opt === undefined) {
        return;
    }
    if (typeof opt === "object" && typeof opt[config_js_1.APPLY_OPTION] === "function") {
        opt[config_js_1.APPLY_OPTION](cfg);
        return;
    }
    if ((0, guards_js_1.isPlainObject)(opt)) {
        applyOptionsObject(cfg, opt);
        return;
    }
    cfg.addError("invalid compile option");
}
function resolveCompileConfig(options) {
    const cfg = new config_js_1.CompileConfig();
    for (const opt of options) {
        applySingleOption(cfg, opt);
    }
    if (cfg.optionErrors.length > 0) {
        throw new errors_js_1.MongoryInvalidOptionError(`mongory: invalid option: ${cfg.optionErrors.join("; ")}`);
    }
    return cfg;
}
  },
  "./types.js": function(exports, require, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_MAX_NODES = exports.DEFAULT_MAX_DEPTH = exports.MISSING = void 0;
/**
 * Sentinel representing a field that is absent from its parent container.
 * Used internally for strict `$exists` / `$eq: null` / `$ne: null` distinction
 * and accepted as a return value from `withFieldResolver` to hide a field.
 */
exports.MISSING = Symbol("mongory.missing");
exports.DEFAULT_MAX_DEPTH = 64;
exports.DEFAULT_MAX_NODES = 4096;
  },
  "./utils/compare.js": function(exports, require, module) {
"use strict";
/**
 * Layer: utils (non-matcher pure helpers)
 *
 * Pure semantic value comparison (`compareNumbers`, `compareValues`,
 * `valuesEqual`) and presence checks (`isPresent`) matching `mongory-spec`.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareNumbers = compareNumbers;
exports.compareValues = compareValues;
exports.valuesEqual = valuesEqual;
exports.isPresent = isPresent;
const types_js_1 = require("../types.js");
const guards_js_1 = require("./guards.js");
const object_js_1 = require("./object.js");
/**
 * Compares two numeric values (`number` or `bigint`) without losing integer
 * precision near `2^53`. Returns `undefined` if either is `NaN`.
 */
function compareNumbers(a, b) {
    if (typeof a === "number") {
        if (Number.isNaN(a)) {
            return undefined;
        }
        if (typeof b === "number") {
            if (Number.isNaN(b)) {
                return undefined;
            }
            return a < b ? -1 : a > b ? 1 : 0;
        }
        const cmp = compareBigIntFloat(b, a);
        return cmp === 0 ? 0 : -cmp;
    }
    if (typeof b === "bigint") {
        return a < b ? -1 : a > b ? 1 : 0;
    }
    if (Number.isNaN(b)) {
        return undefined;
    }
    return compareBigIntFloat(a, b);
}
function compareBigIntFloat(i, f) {
    if (!Number.isFinite(f)) {
        return f > 0 ? -1 : 1;
    }
    const trunc = Math.trunc(f);
    const biTrunc = BigInt(trunc);
    if (i < biTrunc) {
        return -1;
    }
    if (i > biTrunc) {
        return 1;
    }
    const frac = f - trunc;
    if (frac > 0) {
        return -1;
    }
    if (frac < 0) {
        return 1;
    }
    return 0;
}
function isNumeric(v) {
    return typeof v === "number" || typeof v === "bigint";
}
/**
 * Orders comparable scalar pairs (`number | bigint`, `string`, `Date`).
 * Returns `undefined` when incompatible, `NaN`, invalid `Date`, or `MISSING`.
 */
function compareValues(a, b) {
    if (a === types_js_1.MISSING || b === types_js_1.MISSING) {
        return undefined;
    }
    if (isNumeric(a) && isNumeric(b)) {
        return compareNumbers(a, b);
    }
    if (typeof a === "string" && typeof b === "string") {
        return a < b ? -1 : a > b ? 1 : 0;
    }
    if (a instanceof Date && b instanceof Date) {
        const ta = a.getTime();
        const tb = b.getTime();
        if (Number.isNaN(ta) || Number.isNaN(tb)) {
            return undefined;
        }
        return ta < tb ? -1 : ta > tb ? 1 : 0;
    }
    return undefined;
}
function hasSeenPair(seen, a, b) {
    return seen.get(a)?.has(b) === true;
}
function addSeenPair(seen, a, b) {
    let set = seen.get(a);
    if (!set) {
        set = new WeakSet();
        seen.set(a, set);
    }
    set.add(b);
}
function deleteSeenPair(seen, a, b) {
    seen.get(a)?.delete(b);
}
/**
 * Deep structural equality matching `mongory-spec` semantics:
 * - `MISSING` equals nothing
 * - `NaN` equals nothing (even itself)
 * - `number` and `bigint` compare mathematically (`-0 === 0`, exact near `2^53`)
 * - Objects ignore key order and treat `undefined` properties as absent
 * - Arrays are order-sensitive
 */
function valuesEqual(a, b, seen) {
    if (a === types_js_1.MISSING || b === types_js_1.MISSING || a === undefined || b === undefined) {
        return false;
    }
    if (a === null || b === null) {
        return a === null && b === null;
    }
    if (isNumeric(a) && isNumeric(b)) {
        return compareNumbers(a, b) === 0;
    }
    if (typeof a !== "object" || typeof b !== "object") {
        return a === b;
    }
    if (a instanceof Date || b instanceof Date) {
        if (!(a instanceof Date && b instanceof Date)) {
            return false;
        }
        const ta = a.getTime();
        const tb = b.getTime();
        return !Number.isNaN(ta) && ta === tb;
    }
    if (a instanceof RegExp || b instanceof RegExp) {
        return a instanceof RegExp && b instanceof RegExp && a.source === b.source && a.flags === b.flags;
    }
    if (a instanceof Uint8Array || b instanceof Uint8Array) {
        if (!(a instanceof Uint8Array && b instanceof Uint8Array) || a.byteLength !== b.byteLength) {
            return false;
        }
        for (let i = 0; i < a.byteLength; i++) {
            if (a[i] !== b[i]) {
                return false;
            }
        }
        return true;
    }
    const pairMap = seen ?? new WeakMap();
    if (hasSeenPair(pairMap, a, b)) {
        return true;
    }
    addSeenPair(pairMap, a, b);
    try {
        if (Array.isArray(a) || Array.isArray(b)) {
            if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) {
                return false;
            }
            for (let i = 0; i < a.length; i++) {
                if (!valuesEqual(a[i], b[i], pairMap)) {
                    return false;
                }
            }
            return true;
        }
        if (!(0, guards_js_1.isRecordObject)(a) || !(0, guards_js_1.isRecordObject)(b)) {
            return a === b;
        }
        const keysA = (0, object_js_1.definedKeys)(a);
        const keysB = (0, object_js_1.definedKeys)(b);
        if (keysA.length !== keysB.length) {
            return false;
        }
        for (let i = 0; i < keysA.length; i++) {
            const k = keysA[i];
            if (keysB[i] !== k || !valuesEqual(a[k], b[k], pairMap)) {
                return false;
            }
        }
        return true;
    }
    finally {
        deleteSeenPair(pairMap, a, b);
    }
}
/**
 * Presence semantics: false for `MISSING`, `undefined`, `null`, `false`, `""`,
 * `[]`, `{}` (with no defined keys); true for everything else (including `0`).
 */
function isPresent(v) {
    if (v === types_js_1.MISSING || v === undefined || v === null) {
        return false;
    }
    if (typeof v === "boolean") {
        return v;
    }
    if (typeof v === "string") {
        return v.length > 0;
    }
    if (Array.isArray(v)) {
        return v.length > 0;
    }
    if (v instanceof Uint8Array) {
        return v.byteLength > 0;
    }
    if (typeof v === "object") {
        if (!(0, guards_js_1.isRecordObject)(v)) {
            return true;
        }
        for (const k of Object.keys(v)) {
            if (v[k] !== undefined) {
                return true;
            }
        }
        return false;
    }
    return true;
}
  },
  "./utils/format.js": function(exports, require, module) {
"use strict";
/**
 * Layer: utils (non-matcher pure helpers)
 *
 * Safe, cycle-resistant value formatting and JSON-serializable snapshotting
 * used by `explain()` and `trace()` outputs.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.snapshotTraceValue = snapshotTraceValue;
exports.formatTraceValue = formatTraceValue;
exports.formatValue = formatValue;
const types_js_1 = require("../types.js");
const guards_js_1 = require("./guards.js");
const object_js_1 = require("./object.js");
const MAX_STR_LEN = 64;
const MAX_ARR_ELEMS = 8;
const MAX_OBJ_KEYS = 8;
const MAX_FORMAT_DEPTH = 4;
function truncateString(s) {
    if (s.length <= MAX_STR_LEN) {
        return JSON.stringify(s);
    }
    return `${JSON.stringify(s.slice(0, MAX_STR_LEN))}...`;
}
function snapshotTraceValue(value, seen, depth = 0) {
    if (value === types_js_1.MISSING || value === undefined) {
        return undefined;
    }
    if (value === null || typeof value === "string" || typeof value === "boolean") {
        return typeof value === "string" && value.length > MAX_STR_LEN
            ? `${value.slice(0, MAX_STR_LEN)}...`
            : value;
    }
    if (typeof value === "number") {
        if (Number.isNaN(value))
            return "NaN";
        if (!Number.isFinite(value))
            return value > 0 ? "Infinity" : "-Infinity";
        return Object.is(value, -0) ? "-0" : value;
    }
    if (typeof value === "bigint") {
        return `${value}n`;
    }
    if (typeof value === "symbol") {
        return String(value);
    }
    if (typeof value === "function") {
        return `[Function${value.name ? `: ${value.name}` : ""}]`;
    }
    if (value instanceof Date) {
        return Number.isNaN(value.getTime()) ? "Date(Invalid)" : value.toISOString();
    }
    if (value instanceof RegExp) {
        return value.toString();
    }
    if (value instanceof Uint8Array) {
        return `Uint8Array(${value.byteLength})`;
    }
    if (typeof value !== "object") {
        return String(value);
    }
    const visited = seen ?? new Set();
    if (visited.has(value)) {
        return "<cycle>";
    }
    if (depth >= MAX_FORMAT_DEPTH) {
        return Array.isArray(value) ? `[...${value.length} items]` : "{...}";
    }
    visited.add(value);
    try {
        if (Array.isArray(value)) {
            const limit = Math.min(value.length, MAX_ARR_ELEMS);
            const out = [];
            for (let i = 0; i < limit; i++) {
                out.push(snapshotTraceValue(value[i], visited, depth + 1));
            }
            if (value.length > limit) {
                out.push(`...(+${value.length - limit})`);
            }
            return out;
        }
        if (!(0, guards_js_1.isRecordObject)(value)) {
            return Object.prototype.toString.call(value);
        }
        const keys = (0, object_js_1.sortedOwnKeys)(value);
        const limit = Math.min(keys.length, MAX_OBJ_KEYS);
        const out = {};
        for (let i = 0; i < limit; i++) {
            const k = keys[i];
            (0, object_js_1.setOwnProp)(out, k, snapshotTraceValue(value[k], visited, depth + 1));
        }
        if (keys.length > limit) {
            (0, object_js_1.setOwnProp)(out, "...", `(+${keys.length - limit} keys)`);
        }
        return out;
    }
    finally {
        visited.delete(value);
    }
}
function formatTraceValue(value, seen, depth = 0) {
    if (value === types_js_1.MISSING) {
        return "<missing>";
    }
    if (value === null) {
        return "null";
    }
    if (value === undefined) {
        return "undefined";
    }
    if (typeof value === "string") {
        return truncateString(value);
    }
    if (typeof value === "number") {
        if (Object.is(value, -0)) {
            return "-0";
        }
        return String(value);
    }
    if (typeof value === "bigint") {
        return `${value}n`;
    }
    if (typeof value === "boolean" || typeof value === "symbol") {
        return String(value);
    }
    if (typeof value === "function") {
        return `[Function${value.name ? `: ${value.name}` : ""}]`;
    }
    if (value instanceof Date) {
        return Number.isNaN(value.getTime()) ? "Date(Invalid)" : value.toISOString();
    }
    if (value instanceof RegExp) {
        return value.toString();
    }
    if (value instanceof Uint8Array) {
        return `Uint8Array(${value.byteLength})`;
    }
    if (typeof value !== "object") {
        return String(value);
    }
    const visited = seen ?? new Set();
    if (visited.has(value)) {
        return "<cycle>";
    }
    if (depth >= MAX_FORMAT_DEPTH) {
        return Array.isArray(value) ? `[...${value.length} items]` : "{...}";
    }
    visited.add(value);
    try {
        if (Array.isArray(value)) {
            const limit = Math.min(value.length, MAX_ARR_ELEMS);
            const parts = [];
            for (let i = 0; i < limit; i++) {
                parts.push(formatTraceValue(value[i], visited, depth + 1));
            }
            if (value.length > limit) {
                parts.push(`...(+${value.length - limit})`);
            }
            return `[${parts.join(", ")}]`;
        }
        if (!(0, guards_js_1.isRecordObject)(value)) {
            return Object.prototype.toString.call(value);
        }
        const keys = (0, object_js_1.sortedOwnKeys)(value);
        const limit = Math.min(keys.length, MAX_OBJ_KEYS);
        const parts = [];
        for (let i = 0; i < limit; i++) {
            const k = keys[i];
            parts.push(`${JSON.stringify(k)}: ${formatTraceValue(value[k], visited, depth + 1)}`);
        }
        if (keys.length > limit) {
            parts.push(`...(+${keys.length - limit})`);
        }
        return `{${parts.join(", ")}}`;
    }
    finally {
        visited.delete(value);
    }
}
function formatValue(value) {
    return formatTraceValue(value);
}
  },
  "./utils/guards.js": function(exports, require, module) {
"use strict";
/**
 * Layer: utils (non-matcher pure helpers)
 *
 * Runtime type guards and human-readable type descriptions shared across
 * compilation, normalization, matching, and option parsing.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPlainObject = isPlainObject;
exports.isRecordObject = isRecordObject;
exports.isFieldContainer = isFieldContainer;
exports.isObject = isObject;
exports.isConstructorTarget = isConstructorTarget;
exports.describeType = describeType;
/**
 * Returns true for plain JS objects (`{}` or `Object.create(null)`).
 */
function isPlainObject(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
}
/**
 * Returns true for plain objects or general data class instances that support
 * own-property field lookups (excluding scalar/collection built-ins such as
 * `Array`, `Date`, `RegExp`, typed arrays, `Map`, and `Set`).
 */
function isRecordObject(value) {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const proto = Object.getPrototypeOf(value);
    if (proto === Object.prototype || proto === null) {
        return true;
    }
    if (Array.isArray(value) ||
        value instanceof Date ||
        value instanceof RegExp ||
        ArrayBuffer.isView(value) ||
        value instanceof ArrayBuffer ||
        value instanceof Map ||
        value instanceof Set) {
        return false;
    }
    return true;
}
/** Reports whether a field lookup on `record` yields a value or missing rather than failing. */
function isFieldContainer(record) {
    return Array.isArray(record) || isRecordObject(record);
}
/** Returns true for non-null, non-array objects (used when inspecting condition maps). */
function isObject(v) {
    return typeof v === "object" && v !== null && !Array.isArray(v);
}
/** Distinguishes ES6+ classes / constructor functions from plain type-guard predicates. */
function isConstructorTarget(fn) {
    if (typeof fn !== "function") {
        return false;
    }
    const desc = Object.getOwnPropertyDescriptor(fn, "prototype");
    if (!desc) {
        return false;
    }
    // ES6+ classes and standard built-ins always define a non-writable .prototype.
    if (desc.writable === false) {
        return true;
    }
    const proto = fn.prototype;
    if (typeof proto === "object" && proto !== null) {
        if (Object.getOwnPropertyNames(proto).length > 1 || Object.getOwnPropertySymbols(proto).length > 0) {
            return true;
        }
        // PascalCase ES5 constructor functions without prototype methods (e.g. `function Foo() {}`).
        if (fn.name.length > 0 && fn.name[0] >= "A" && fn.name[0] <= "Z") {
            return true;
        }
    }
    return false;
}
/** Formats a concise runtime type name for diagnostic error messages. */
function describeType(v) {
    if (v === null) {
        return "null";
    }
    if (v === undefined) {
        return "undefined";
    }
    if (Array.isArray(v)) {
        return "array";
    }
    if (v instanceof RegExp) {
        return "RegExp";
    }
    if (v instanceof Date) {
        return "Date";
    }
    return typeof v;
}
  },
  "./utils/object.js": function(exports, require, module) {
"use strict";
/**
 * Layer: utils (non-matcher pure helpers)
 *
 * Safe own-property assignment (`__proto__`-safe) and deterministic key
 * enumeration helpers.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.setOwnProp = setOwnProp;
exports.sortedOwnKeys = sortedOwnKeys;
exports.definedKeys = definedKeys;
/**
 * Assigns an own data property without mutating `Object.prototype` when `key === "__proto__"`.
 */
function setOwnProp(obj, key, value) {
    if (key === "__proto__") {
        Object.defineProperty(obj, key, {
            value,
            enumerable: true,
            writable: true,
            configurable: true,
        });
    }
    else {
        obj[key] = value;
    }
}
/**
 * Returns own enumerable keys sorted deterministically by code unit order.
 */
function sortedOwnKeys(obj) {
    return Object.keys(obj).sort();
}
/**
 * Returns sorted own enumerable keys whose values are not `undefined`.
 */
function definedKeys(obj) {
    const raw = sortedOwnKeys(obj);
    const out = [];
    for (const k of raw) {
        if (obj[k] !== undefined) {
            out.push(k);
        }
    }
    return out;
}
  },
  "./utils/path.js": function(exports, require, module) {
"use strict";
/**
 * Layer: utils (non-matcher pure helpers)
 *
 * Dotted-path splitting, path expansion, and canonical array-index key parsing.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.splitKey = splitKey;
exports.expandParts = expandParts;
exports.parseIndexKey = parseIndexKey;
const object_js_1 = require("./object.js");
/**
 * Splits a condition key on unescaped dots (`.`) and unescapes `\.` to `.`.
 */
function splitKey(key) {
    const parts = [];
    let current = "";
    for (let i = 0; i < key.length; i++) {
        const ch = key[i];
        if (ch === "\\" && i + 1 < key.length && key[i + 1] === ".") {
            current += ".";
            i++;
        }
        else if (ch === ".") {
            parts.push(current);
            current = "";
        }
        else {
            current += ch;
        }
    }
    parts.push(current);
    return parts;
}
/**
 * Expands `["a", "b"]` and `value` into `{ a: { b: value } }`.
 */
function expandParts(parts, value) {
    let result = {};
    (0, object_js_1.setOwnProp)(result, parts[parts.length - 1], value);
    for (let i = parts.length - 2; i >= 0; i--) {
        const wrapped = {};
        (0, object_js_1.setOwnProp)(wrapped, parts[i], result);
        result = wrapped;
    }
    return result;
}
/**
 * Canonical base-10 integer index parser ("0", "1", "-1").
 * Rejects non-canonical spellings such as "01", "-0", "+1", and "0\nfoo".
 */
function parseIndexKey(key) {
    if (!/^(?:0|-?[1-9]\d*)$/.test(key)) {
        return undefined;
    }
    const n = Number(key);
    return Number.isSafeInteger(n) ? n : undefined;
}
  },
  "./utils/regex.js": function(exports, require, module) {
"use strict";
/**
 * Layer: utils (non-matcher pure helpers)
 *
 * Stateless `RegExp` cloning helper (strips stateful `g`/`y` flags so compiled
 * matchers remain pure across repeated calls).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.cloneStatelessRegExp = cloneStatelessRegExp;
function cloneStatelessRegExp(re) {
    const flags = re.flags.replace(/[gy]/g, "");
    return new RegExp(re.source, flags);
}
  }
  };
  var __cache = {};
  function __resolve(base, req) {
    var baseParts = base.split("/").slice(0, -1);
    var reqParts = req.split("/");
    for (var i = 0; i < reqParts.length; i++) {
      var p = reqParts[i];
      if (!p || p === ".") continue;
      if (p === "..") baseParts.pop();
      else baseParts.push(p);
    }
    var norm = baseParts.join("/");
    if (!norm.startsWith("./")) norm = "./" + norm;
    if (__modules[norm]) return norm;
    if (__modules[norm + ".js"]) return norm + ".js";
    if (__modules[norm + "/index.js"]) return norm + "/index.js";
    throw new Error("Cannot resolve mongory module: " + req + " from " + base);
  }
  function __require(id) {
    if (__cache[id]) return __cache[id].exports;
    var mod = __cache[id] = { exports: {} };
    var localRequire = function (req) { return __require(__resolve(id, req)); };
    __modules[id](mod.exports, localRequire, mod);
    return mod.exports;
  }
  var api = __require("./index.js");
  api.op = __require("./op.js").op;
  return api;
});
