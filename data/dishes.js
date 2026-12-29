(function (app) {
  app.DISH_TAGS = [
  "中式家常",
  "台式",
  "川菜",
  "粵菜／閩菜",
  "江浙／魯豫",
  "日式",
  "西式／法餐",
  "快手熱炒",
  "燉滷煲湯",
  "蒸烤油炸",
  "麵點主食",
  "國宴功夫菜",
  "懶人簡化"
];

  app.TIER_META = {
  "1": {
    "name": "第一階：入門階",
    "goal": "建立刀火安全感、熱鍋防沾、基礎熟度判斷與單純調味。"
  },
  "2": {
    "name": "第二階：初級階",
    "goal": "掌握均勻切配、上漿滑油、清蒸控時、家常紅燒、基礎勾芡與掛粉油炸。"
  },
  "3": {
    "name": "第三階：中級階",
    "goal": "精準掌控鑊氣與秒級翻炒、經典複合味型、糖色與乳化醬汁、內臟去腥及麵點發酵。"
  },
  "4": {
    "name": "第四階：高級階",
    "goal": "征服高難度整料改刀、極窄溫區與秒級油爆、高階乾貨漲發、法式開酥與清湯澄清技術。"
  },
  "5": {
    "name": "第五階：大成階",
    "badge": "大成",
    "goal": "技近乎道，涵蓋中、西、日廚藝極限工藝——極致微雕刀工、全禽脫骨、極限炒功、麵點塑形與風味至境。"
  },
  "6": {
    "name": "第六階：終極階（Ultimate）",
    "badge": "終極 Ultimate",
    "goal": "集結中、法、日六大技藝巔峰——每道皆要求 6～8 項核心技能同時大成，近乎零容錯的殿堂級考驗。"
  }
};

  app.DISHES = [
  {
    "id": "d1-1",
    "tier": 1,
    "num": 1,
    "name": "番茄炒蛋",
    "analysis": "番茄切滾刀塊、蛋液打勻；先炒蛋盛出防過老，再炒軟番茄出汁合炒並調酸甜鹹。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "番茄炒蛋 by T.J.cooking",
    "recipeUrl": "https://icook.tw/recipes/490841"
  },
  {
    "id": "d1-2",
    "tier": 1,
    "num": 2,
    "name": "蒜蓉清炒時蔬",
    "analysis": "蔬菜洗淨切段瀝乾、拍蒜切末；大火爆香快炒至剛斷生翠綠，起鍋前下鹽保脆。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "好男人料理 | 蒜炒空心菜 by 葉小新",
    "recipeUrl": "https://icook.tw/recipes/443300"
  },
  {
    "id": "d1-3",
    "tier": 1,
    "num": 3,
    "name": "香煎荷包蛋／蔥花蛋",
    "analysis": "掌握熱鍋冷油防沾鍋原則；控制中小火避免焦苦，翻面定型並簡單調味。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥花蛋（家常版）",
    "recipeUrl": "https://icook.tw/recipes/463791"
  },
  {
    "id": "d1-4",
    "tier": 1,
    "num": 4,
    "name": "豆腐海帶芽味噌湯",
    "analysis": "豆腐切丁、昆布或高湯粉煮底；關鍵在於關火或微火溶開味噌，避免滾煮流失香氣。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "#282 雞肉豆腐味噌湯 by 阿紘ㄟ灶咖🍖",
    "recipeUrl": "https://icook.tw/recipes/482782"
  },
  {
    "id": "d1-5",
    "tier": 1,
    "num": 5,
    "name": "家常蛋炒飯",
    "analysis": "使用乾爽隔夜飯與備料先行；油溫足夠時下蛋與飯翻炒壓散不結團，單純鹹香調味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "統籌": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【美國稻米】臘肉蛋炒飯 by 見習熟手",
    "recipeUrl": "https://icook.tw/recipes/496947"
  },
  {
    "id": "d1-6",
    "tier": 1,
    "num": 6,
    "name": "電鍋瓜仔肉",
    "analysis": "脆瓜切碎與豬絞肉拌合，掌握基本肉水比例使蒸後不乾柴，電鍋蒸熟定型。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電鍋料理-瓜仔肉 by 青の不專業廚房",
    "recipeUrl": "https://icook.tw/recipes/419057"
  },
  {
    "id": "d1-7",
    "tier": 1,
    "num": 7,
    "name": "日式親子丼",
    "analysis": "洋蔥切絲、雞腿切塊；以醬油味醂糖煮滾定味，蛋液分兩次淋入利用餘溫半凝固起鍋。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "雞腿親子丼（雙層滑蛋） by Bosh",
    "recipeUrl": "https://icook.tw/recipes/496707"
  },
  {
    "id": "d1-8",
    "tier": 1,
    "num": 8,
    "name": "香煎去骨雞腿排",
    "analysis": "雞腿肉面劃刀防捲縮；雞皮朝下冷鍋中小火逼出雞油煎至金黃，翻面煎熟撒鹽胡椒。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "義式香煎雞腿排 by 餐2-1  11子宜Yvonne",
    "recipeUrl": "https://icook.tw/recipes/496375"
  },
  {
    "id": "d1-9",
    "tier": 1,
    "num": 9,
    "name": "蒜香烘烤時蔬",
    "analysis": "根莖與花椰菜切等大塊確保同時熟成；均勻拌油鹽香料，烤箱定溫定時烘烤上色。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "白醬奶香烤時蔬 by Kalu Tsai",
    "recipeUrl": "https://icook.tw/recipes/344695"
  },
  {
    "id": "d1-10",
    "tier": 1,
    "num": 10,
    "name": "白蘿蔔排骨湯",
    "analysis": "排骨冷水下鍋焯水去血沫雜質，白蘿蔔去皮切塊，中小火慢煮至蘿蔔透明入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "零廚藝系列：元氣洋蔥蘿蔔排骨湯 by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/488011"
  },
  {
    "id": "lazy-1",
    "tier": 1,
    "num": 11,
    "name": "紅燒肉（電鍋懶人版）",
    "isLazy": true,
    "parentName": "家常紅燒肉（初級）",
    "analysis": "五花肉切塊焯水略炒後直接移入電鍋外鍋 2 杯水反覆蒸軟，省去爐火長時間看顧與炒糖色風險，輕鬆燉出軟糯家常紅燒肉。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "[黃豆紅燒肉]電鍋菜料理 by 朱麗安廚房",
    "recipeUrl": "https://icook.tw/recipes/231281"
  },
  {
    "id": "lazy-2",
    "tier": 1,
    "num": 12,
    "name": "糖醋排骨（免油炸懶人版）",
    "isLazy": true,
    "parentName": "家常糖醋排骨（初級）",
    "analysis": "改用平底鍋小火加蓋煎熟豬小排取代高溫深油炸（移除炸烤門檻），再倒入調勻糖醋醬汁小火煨至收汁掛醬，清爽免處理廢油。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "免油炸糖醋排骨 (果醋入菜懶人包) by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/483198"
  },
  {
    "id": "lazy-3",
    "tier": 1,
    "num": 13,
    "name": "法式可頌（市售酥皮簡化版）",
    "isLazy": true,
    "parentName": "法式手工可頌（高級）",
    "analysis": "直接使用市售冷凍起酥片斜角對切捲起，入小烤箱 160°C 烤 10 分鐘後翻面 200°C 搶酥 2 分鐘，完全省去低溫發酵與三折開酥。",
    "reqs": {
      "火候": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "酥皮小可頌~簡單隨手做 by 簡單隨手做の筆記",
    "recipeUrl": "https://icook.tw/recipes/447912"
  },
  {
    "id": "d2-1",
    "tier": 2,
    "num": 1,
    "name": "青椒肉絲",
    "analysis": "豬肉逆紋切勻絲並抓醃上漿（蛋清/太白粉）；低油溫滑散斷生，再與青椒絲大火合炒。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "大鍋炒青椒肉絲 by 灶頭鑊尾",
    "recipeUrl": "https://icook.tw/recipes/482586"
  },
  {
    "id": "d2-2",
    "tier": 2,
    "num": 2,
    "name": "家常紅燒肉",
    "analysis": "五花肉切均勻方塊焯水；冰糖基礎上色或醬油煸香，加香料小火燜燉至軟糯並大火收汁。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2,
      "煎炒": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "家常料理｜紅燒肉拌拉麵 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/492568"
  },
  {
    "id": "d2-3",
    "tier": 2,
    "num": 3,
    "name": "清蒸鮮魚（鱸魚）",
    "analysis": "徹底清除魚腹貼骨血塊去腥、魚身劃刀；水大滾後上鍋精準計時蒸至剛熟，淋油激香蔥絲。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "破布子油淋清蒸鱸魚 by Amy廚房",
    "recipeUrl": "https://icook.tw/recipes/489171"
  },
  {
    "id": "d2-4",
    "tier": 2,
    "num": 4,
    "name": "日式滑嫩茶碗蒸",
    "analysis": "熬基礎柴魚昆布高湯；蛋液與湯採黃金比例（約 1:2.5–3）過篩去氣泡，中小火留縫慢蒸無蜂窩。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "湯汁": 2,
      "塑形": 2
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式茶碗蒸｜茶わん蒸し by 愛料理の仟仟",
    "recipeUrl": "https://icook.tw/recipes/448066"
  },
  {
    "id": "d2-5",
    "tier": 2,
    "num": 5,
    "name": "家常糖醋排骨",
    "analysis": "排骨醃漬拍粉以五六成油溫炸熟定型；調標準糖醋比例並小火收至酸甜濃稠裹上排骨。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "糖醋排骨 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/496644"
  },
  {
    "id": "d2-6",
    "tier": 2,
    "num": 6,
    "name": "日式酥炸豬排",
    "analysis": "豬里肌切斷筋膜拍鬆防捲縮；依序裹麵粉、蛋液、麵包糠，控制油溫炸至外酥金黃內多汁。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "炸烤": 2
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式炸豬排 by Sophie Hsieh🍳",
    "recipeUrl": "https://icook.tw/recipes/451981"
  },
  {
    "id": "d2-7",
    "tier": 2,
    "num": 7,
    "name": "台式三杯雞",
    "analysis": "麻油小火煸乾老薑至捲曲不發苦；雞肉煎香後下米酒、醬油、冰糖燜煮收乾，起鍋拌九層塔。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "杏鮑三杯雞 by 瑜瑜",
    "recipeUrl": "https://icook.tw/recipes/494096"
  },
  {
    "id": "d2-8",
    "tier": 2,
    "num": 8,
    "name": "經典酸辣湯",
    "analysis": "豆腐、木耳、筍子、紅蘿蔔切勻細絲；依熟度分批下料，淋芡不結塊、滑出細蛋花，起鍋點醋胡椒。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西紅柿酸辣湯 by 灶頭鑊尾",
    "recipeUrl": "https://icook.tw/recipes/487140"
  },
  {
    "id": "d2-9",
    "tier": 2,
    "num": 9,
    "name": "手工燙麵蔥油餅",
    "analysis": "以沸水與冷水調和半燙麵團、醒麵出筋；擀薄刷油撒鹽與蔥花捲起壓扁，中小火煎至層次酥脆。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "塑形": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早午餐系列：外酥內軟蔥油餅 by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/492739"
  },
  {
    "id": "d2-10",
    "tier": 2,
    "num": 10,
    "name": "台式手切滷肉飯",
    "analysis": "帶皮五花切均勻小丁；紅蔥頭切細小火炸成金黃油蔥酥（控火不焦苦），慢滷出膠質與鹹甜平衡。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香菇滷肉飯 by WAN",
    "recipeUrl": "https://icook.tw/recipes/489027"
  },
  {
    "id": "lazy-4",
    "tier": 2,
    "num": 11,
    "name": "麻婆豆腐（懶人快手版）",
    "isLazy": true,
    "parentName": "麻婆豆腐（中級）",
    "analysis": "板豆腐切塊免鹽水焯水，絞肉逼油炒香豆瓣醬與蒜末後淋米酒燒燉自然收濃，省去三次精準勾芡與煉製複合紅油，快速零失敗。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "川菜",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "麻婆豆腐 (家常菜懶人包) by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/487877"
  },
  {
    "id": "lazy-5",
    "tier": 2,
    "num": 12,
    "name": "香煎鮭魚佐荷蘭醬（懶人版）",
    "isLazy": true,
    "parentName": "香煎鮭魚佐荷蘭醬（中級）",
    "analysis": "以 5 步驟快手簡化荷蘭醬搭配平底鍋香煎鮭魚，省去繁瑣澄清奶油與長時間隔水控溫打發，大幅降低油水分離風險。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "冰火香鮭 - 荷蘭醬佐香煎鮭魚 by 八七先生的懶人料理",
    "recipeUrl": "https://icook.tw/recipes/238718"
  },
  {
    "id": "lazy-6",
    "tier": 2,
    "num": 13,
    "name": "東坡肉（電鍋簡化版）",
    "isLazy": true,
    "parentName": "正統砂鍋東坡肉（中級）",
    "analysis": "五花肉焯水略上色後，全程交由電鍋外鍋 2 杯水反覆蒸燉並冷藏撇油，省去砂鍋數小時極微火顧爐，輕鬆達成入口即化。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "梅干東坡肉_電鍋年菜料理 by 18食堂♥︎",
    "recipeUrl": "https://icook.tw/recipes/364578"
  },
  {
    "id": "lazy-7",
    "tier": 2,
    "num": 14,
    "name": "紅燒牛肉麵（電鍋免炒糖色懶人版）",
    "isLazy": true,
    "parentName": "紅燒牛肉麵（中級）",
    "analysis": "牛腱切片煎香拌炒豆瓣沙茶醬後直接入大同電鍋外鍋 2.5 杯水蒸悶兩次，省去炒糖色與長時盯火，新手也能燉出濃郁湯頭。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電鍋料理 紅燒牛肉麵 by 蔡仙蒂",
    "recipeUrl": "https://icook.tw/recipes/262598"
  },
  {
    "id": "lazy-8",
    "tier": 2,
    "num": 15,
    "name": "佛跳牆（電鍋簡化版）",
    "isLazy": true,
    "parentName": "傳統閩台佛跳牆（高級）",
    "analysis": "僅需 3 步驟：乾香菇、魷魚與干貝絲爆香後，與白蘿蔔、娃娃菜及現成高湯同入電鍋外鍋 2 杯水蒸熟，省去多日分批漲發與油炸。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "粵菜／閩菜",
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "佛跳牆（電鍋簡易版） by Sophie Hsieh🍳",
    "recipeUrl": "https://icook.tw/recipes/366348"
  },
  {
    "id": "d3-1",
    "tier": 3,
    "num": 1,
    "name": "麻婆豆腐",
    "analysis": "豆腐切勻丁鹽水焯透防碎去腥；牛肉末煸酥、豆瓣炒出紅油；分三次勾芡讓紅油芡緊包不瀉水。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "煎炒": 3,
      "調味": 3,
      "湯汁": 3
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "麻婆豆腐飯 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/496243"
  },
  {
    "id": "d3-2",
    "tier": 3,
    "num": 2,
    "name": "宮保雞丁",
    "analysis": "雞腿去骨切勻丁上漿滑油；乾辣椒花椒嗆鍋不發黑；預調「小荔枝口」汁大火快炒包芡配脆花生。",
    "reqs": {
      "刀工": 3,
      "備料": 2,
      "火候": 3,
      "煎炒": 3,
      "調味": 3,
      "湯汁": 3,
      "統籌": 3
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "宮保雞丁 by 木子太太",
    "recipeUrl": "https://icook.tw/recipes/483784"
  },
  {
    "id": "d3-3",
    "tier": 3,
    "num": 3,
    "name": "魚香肉絲",
    "analysis": "肉絲與配料皆切均勻細絲；剁細泡椒炒出紅油，精準拿捏鹹甜酸辣鮮「魚香味型」與急火收芡。",
    "reqs": {
      "刀工": 3,
      "備料": 2,
      "火候": 3,
      "煎炒": 3,
      "調味": 3,
      "湯汁": 3
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "酸菜魚+魚香肉絲 by 蛋塔",
    "recipeUrl": "https://icook.tw/recipes/445299"
  },
  {
    "id": "d3-4",
    "tier": 3,
    "num": 4,
    "name": "紅燒牛肉麵",
    "analysis": "牛腱/牛腩徹底焯水去腥；炒糖色與豆瓣香料爆炒，文火燉至筋軟肉不散，同步統籌煮麵與燙菜。",
    "reqs": {
      "刀工": 2,
      "備料": 3,
      "火候": 3,
      "蒸燉": 3,
      "調味": 3,
      "湯汁": 3,
      "統籌": 3
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "紅燒牛肉麵 （免滷包） by 米仔在德國的家常菜",
    "recipeUrl": "https://icook.tw/recipes/494369"
  },
  {
    "id": "d3-5",
    "tier": 3,
    "num": 5,
    "name": "火爆腰花",
    "analysis": "豬腰片開徹底去除白色腰騷，精準刻十字或麥穗花刀、漂洗上漿；高油溫瞬時滑油、大火急炒脆嫩不老。",
    "reqs": {
      "刀工": 3,
      "備料": 3,
      "火候": 3,
      "煎炒": 3,
      "調味": 3,
      "湯汁": 3
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "愛妻便當:爆炒腰花配蘆筍炒杏鮑菇及西洋參枸杞雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/6719735"
  },
  {
    "id": "d3-6",
    "tier": 3,
    "num": 6,
    "name": "香煎鮭魚佐荷蘭醬",
    "analysis": "鮭魚控溫煎至皮脆心微粉並靜置回溫；隔水控溫打發蛋黃與澄清奶油達成穩定油水乳化不分離。",
    "reqs": {
      "火候": 3,
      "煎炒": 3,
      "調味": 3,
      "湯汁": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "BBC Good Food",
    "recipeTitle": "Salmon with tarragon hollandaise",
    "recipeUrl": "https://www.bbcgoodfood.com/recipes/salmon-tarragon-hollandaise"
  },
  {
    "id": "d3-7",
    "tier": 3,
    "num": 7,
    "name": "鮮蝦時蔬天婦羅",
    "analysis": "鮮蝦去殼去腸泥並腹部斷筋拉直防捲；低筋粉配冰水輕拌留麵疙瘩防出筋，控油溫炸出輕脆衣。",
    "reqs": {
      "刀工": 3,
      "備料": 3,
      "火候": 3,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "炸蝦天婦羅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2070219"
  },
  {
    "id": "d3-8",
    "tier": 3,
    "num": 8,
    "name": "正統砂鍋東坡肉",
    "analysis": "五花肉烙皮刮淨去腥、綁草繩定型；蔥薑墊底，以紹酒醬油冰糖密閉極微火長時間燜煨至肥而不膩、形整肉酥。",
    "reqs": {
      "刀工": 2,
      "備料": 3,
      "火候": 3,
      "蒸燉": 3,
      "調味": 3,
      "湯汁": 3
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "東坡肉 by MI Ko",
    "recipeUrl": "https://icook.tw/recipes/470276"
  },
  {
    "id": "d3-9",
    "tier": 3,
    "num": 9,
    "name": "手工鮮肉小籠包",
    "analysis": "熬製豬皮凍切丁混入打水上勁肉餡；揉麵醒發擀出中厚邊薄皮、均勻捏褶，大火足汽蒸熟防塌皮。",
    "reqs": {
      "備料": 3,
      "火候": 3,
      "蒸燉": 3,
      "湯汁": 3,
      "塑形": 3
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "手工小籠包 by Doris紀錄媽媽的味道",
    "recipeUrl": "https://icook.tw/recipes/382098"
  },
  {
    "id": "d3-10",
    "tier": 3,
    "num": 10,
    "name": "正統羅馬培根蛋奶麵",
    "analysis": "義式醃豬頰肉小火逼油；控麵硬度（Al dente），離火利用鍋身與煮麵水餘溫將蛋黃、起司、澱粉水乳化成絲滑醬汁。",
    "reqs": {
      "火候": 3,
      "煎炒": 3,
      "調味": 3,
      "湯汁": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "BBC Good Food",
    "recipeTitle": "Ultimate spaghetti carbonara recipe",
    "recipeUrl": "https://www.bbcgoodfood.com/recipes/ultimate-spaghetti-carbonara-recipe"
  },
  {
    "id": "lazy-9",
    "tier": 3,
    "num": 11,
    "name": "脆皮燒肉（氣炸鍋懶人版）",
    "isLazy": true,
    "parentName": "廣式化皮脆皮燒肉（高級）",
    "analysis": "保留豬皮戳洞與粗鹽吸濕冷藏風乾關鍵備料，但改用氣炸鍋 200°C／180°C 分段定溫烘烤，大幅降低傳統烤箱控火爆皮門檻。",
    "reqs": {
      "刀工": 2,
      "備料": 3,
      "火候": 2,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "脆皮燒肉（氣炸鍋） by 姸媽咪",
    "recipeUrl": "https://icook.tw/recipes/414540"
  },
  {
    "id": "lazy-10",
    "tier": 3,
    "num": 12,
    "name": "威靈頓牛排（冷凍酥皮簡化版）",
    "isLazy": true,
    "parentName": "威靈頓牛排（高級）",
    "analysis": "改用市售 20cm 正方冷凍起酥片省去自製千層開酥，專注於菲力牛排煎封靜置、炒乾蘑菇泥、火腿捲縛冷藏定型與 220°C 烘烤。",
    "reqs": {
      "刀工": 2,
      "備料": 3,
      "火候": 3,
      "煎炒": 2,
      "炸烤": 3,
      "調味": 2,
      "塑形": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "一人饗宴：豪華版威靈頓鵝肝牛排 by 【天使姊姊Angel廚房】",
    "recipeUrl": "https://icook.tw/recipes/443962"
  },
  {
    "id": "d4-1",
    "tier": 4,
    "num": 1,
    "name": "松鼠桂魚",
    "analysis": "全魚去骨留尾連皮，魚肉打精準斜十字花刀（深至皮不斷）；拍粉抖散，兩段油溫定型翻花搶酥，澆滾燙糖醋鮮汁。",
    "reqs": {
      "刀工": 4,
      "備料": 3,
      "火候": 4,
      "炸烤": 4,
      "調味": 3,
      "湯汁": 4,
      "統籌": 4
    },
    "tags": [
      "江浙／魯豫",
      "蒸烤油炸",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "五味八珍的歲月-松鼠黃魚 by 五味八珍的歲月 傅培梅(安心亞)",
    "recipeUrl": "https://icook.tw/recipes/208304"
  },
  {
    "id": "d4-2",
    "tier": 4,
    "num": 2,
    "name": "油爆雙脆",
    "analysis": "豬肚尖與雞胗徹底剝除筋膜，切極細密花刀；精準油溫拉油、數秒急火翻炒明油亮芡，早一秒生、晚一秒嚼不動。",
    "reqs": {
      "刀工": 4,
      "備料": 4,
      "火候": 4,
      "煎炒": 4,
      "調味": 3,
      "湯汁": 4
    },
    "tags": [
      "江浙／魯豫",
      "快手熱炒",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "油爆雙脆 by 阿卿-輕鬆學料理鄧正中老師指導",
    "recipeUrl": "https://icook.tw/recipes/337352"
  },
  {
    "id": "d4-3",
    "tier": 4,
    "num": 3,
    "name": "清燉蟹粉獅子頭",
    "analysis": "三肥七瘦五花肉「細切粗斬」成石榴粒（絕不絞碎），免澱粉靠摔打蔥薑水上勁抱團；文火微沸覆菜葉慢養，入口即化而不散。",
    "reqs": {
      "刀工": 4,
      "備料": 3,
      "火候": 4,
      "蒸燉": 4,
      "調味": 4,
      "湯汁": 3,
      "塑形": 4
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "手切清燉獅子頭 by immigo",
    "recipeUrl": "https://icook.tw/recipes/473437"
  },
  {
    "id": "d4-4",
    "tier": 4,
    "num": 4,
    "name": "威靈頓牛排",
    "analysis": "菲力大火封汁控三至五分熟；蘑菇泥徹底煸乾防濕皮；帕瑪火腿與酥皮緊密捲裹定型，精準烤溫達外殼金黃酥脆、內心粉嫩。",
    "reqs": {
      "刀工": 3,
      "備料": 4,
      "火候": 4,
      "煎炒": 3,
      "炸烤": 4,
      "調味": 3,
      "塑形": 4,
      "統籌": 4
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "威靈頓牛排 by 余優里",
    "recipeUrl": "https://icook.tw/recipes/397502"
  },
  {
    "id": "d4-5",
    "tier": 4,
    "num": 5,
    "name": "廣式化皮脆皮燒肉",
    "analysis": "五花肉修平，豬皮焯水後均勻插滿細密針孔排油、抹白醋與鹽殼長時間風乾；多段爐溫先烤熟再高溫爆出細密酥化芝麻皮。",
    "reqs": {
      "刀工": 3,
      "備料": 4,
      "火候": 4,
      "炸烤": 4,
      "調味": 3
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "脆皮燒肉 by 粿哥的好味道👅",
    "recipeUrl": "https://icook.tw/recipes/476643"
  },
  {
    "id": "d4-6",
    "tier": 4,
    "num": 6,
    "name": "魯菜蔥燒海參",
    "analysis": "乾刺參多日反覆冷水浸泡、煮發、去內筋至軟糯彈性；慢火煉製濃郁蔥油，高湯煨煮讓無味海參吸飽鮮香，明油亮芡緊包。",
    "reqs": {
      "備料": 4,
      "火候": 4,
      "蒸燉": 4,
      "調味": 4,
      "湯汁": 4
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "[🐟海鮮] 蔥燒海參 by Angel",
    "recipeUrl": "https://icook.tw/recipes/368322"
  },
  {
    "id": "d4-7",
    "tier": 4,
    "num": 7,
    "name": "九轉大腸",
    "analysis": "豬大腸徹底去油去腥後套腸增厚；先煮、再炸、炒糖色，以酸甜香辣鹹五味俱全且互不搶味的比例文火慢煨收濃至紅潤發亮。",
    "reqs": {
      "刀工": 3,
      "備料": 4,
      "火候": 4,
      "蒸燉": 4,
      "炸烤": 3,
      "調味": 4,
      "湯汁": 4
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "九转大肠",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E4%B9%9D%E8%BD%AC%E5%A4%A7%E8%82%A0"
  },
  {
    "id": "d4-8",
    "tier": 4,
    "num": 8,
    "name": "法式澄清清湯（Consommé）",
    "analysis": "高湯冷卻後加入蛋白、瘦肉末與芳香蔬菜，微火緩升溫凝結成「湯餅（Raft）」吸附雜質；全程嚴禁攪拌與大滾，開氣孔萃取至琥珀透亮。",
    "reqs": {
      "刀工": 3,
      "備料": 3,
      "火候": 4,
      "蒸燉": 4,
      "調味": 4,
      "湯汁": 4
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "English Wikipedia（工藝條目）",
    "recipeTitle": "Consommé",
    "recipeUrl": "https://en.wikipedia.org/wiki/Consomm%C3%A9"
  },
  {
    "id": "d4-9",
    "tier": 4,
    "num": 9,
    "name": "法式手工可頌",
    "analysis": "低溫水合麵團包裹片狀發酵奶油，嚴控室溫與麵溫完成三折開酥防混油斷層；精準溫濕度終發不融油，高溫烘烤出蜂窩氣孔與薄脆層次。",
    "reqs": {
      "火候": 4,
      "炸烤": 4,
      "塑形": 4,
      "統籌": 4
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "蒸烤油炸"
    ],
    "recipeSource": "BBC Good Food",
    "recipeTitle": "How to make croissants",
    "recipeUrl": "https://www.bbcgoodfood.com/recipes/croissants"
  },
  {
    "id": "d4-10",
    "tier": 4,
    "num": 10,
    "name": "傳統閩台佛跳牆",
    "analysis": "鮑魚、干貝、花膠、海參、蹄筋等珍饈各別獨立漲發與去腥調味；熬製濃郁老母雞火腿湯，依耐煮度層層裝罈密封，文火隔水煨燉融合百味。",
    "reqs": {
      "刀工": 3,
      "備料": 4,
      "火候": 4,
      "蒸燉": 4,
      "炸烤": 3,
      "調味": 4,
      "湯汁": 4,
      "統籌": 4
    },
    "tags": [
      "粵菜／閩菜",
      "台式",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "佛跳牆 by 珍妮花",
    "recipeUrl": "https://icook.tw/recipes/486816"
  },
  {
    "id": "d5-1",
    "tier": 5,
    "num": 1,
    "name": "文思豆腐羹",
    "analysis": "將極脆弱嫩豆腐精準平片與推切，切成數千根粗細均勻、細如髮絲且不斷裂的豆腐絲，入清鮮高湯輕勾玻璃薄芡，綻放如菊不沉底。",
    "reqs": {
      "刀工": 5,
      "火候": 4,
      "蒸燉": 3,
      "調味": 4,
      "湯汁": 4,
      "統籌": 4
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "文思豆腐羹 by 阿卿-輕鬆學料理鄧正中老師指導",
    "recipeUrl": "https://icook.tw/recipes/161822"
  },
  {
    "id": "d5-2",
    "tier": 5,
    "num": 2,
    "name": "豫菜三不沾",
    "analysis": "蛋黃、綠豆澱粉、糖、水依極致比例調勻，熱鍋中全程高速推攪敲打數百次並分次補油，精準拿捏糊化臨界點，成菜不沾盤、不沾筷、不沾牙。",
    "reqs": {
      "火候": 5,
      "煎炒": 5,
      "調味": 3,
      "塑形": 5
    },
    "tags": [
      "江浙／魯豫",
      "快手熱炒",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "三不沾",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E4%B8%89%E4%B8%8D%E6%B2%BE"
  },
  {
    "id": "d5-3",
    "tier": 5,
    "num": 3,
    "name": "北京掛爐烤鴨",
    "analysis": "填鴨充氣分離皮肉、小口掏膛不破皮、沸水燙皮、掛糖水控濕長時風乾；果木明火精準烤至棗紅酥化，桌邊俐落片鴨（皮肉分離或連皮帶肉）。",
    "reqs": {
      "刀工": 5,
      "備料": 5,
      "火候": 5,
      "炸烤": 5,
      "調味": 4,
      "統籌": 5
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "北京烤鴨。一鴨兩吃 - 完美聖誕大餐 by Vivian Shang",
    "recipeUrl": "https://icook.tw/recipes/182351"
  },
  {
    "id": "d5-4",
    "tier": 5,
    "num": 4,
    "name": "八寶葫蘆鴨",
    "analysis": "不破鴨皮前提下自頸部完整剔除全鴨骨骼，釀入八寶珍饈糯米餡後塑形成葫蘆狀；經上色定型與清湯長時蒸煨至酥爛不斷形，淋原汁亮芡。",
    "reqs": {
      "刀工": 5,
      "備料": 4,
      "火候": 4,
      "蒸燉": 5,
      "炸烤": 4,
      "調味": 4,
      "湯汁": 4,
      "塑形": 4,
      "統籌": 5
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "養生八寶鴨 by Memory Taste 戀百味",
    "recipeUrl": "https://icook.tw/recipes/346130"
  },
  {
    "id": "d5-5",
    "tier": 5,
    "num": 5,
    "name": "揚州三套鴨",
    "analysis": "依次將野鴨、家鴨、乳鴿完整整禽脫骨而不破皮，層層相套（鴿入家鴨、家鴨入野鴨），佐火腿冬筍以極微火文燉，三禽鮮香層疊且湯清肉酥。",
    "reqs": {
      "刀工": 5,
      "備料": 5,
      "火候": 5,
      "蒸燉": 5,
      "調味": 5,
      "湯汁": 4
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "揚州菜・三套鴨",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E6%B7%AE%E6%89%AC%E8%8F%9C"
  },
  {
    "id": "d5-6",
    "tier": 5,
    "num": 6,
    "name": "川菜燈影牛肉",
    "analysis": "牛後腿精肉逆紋精片至薄如蟬翼（透光見影且大片不斷）；精準醃漬脫水、低溫烘乾後上籠蒸透回軟，再以極窄低油溫慢炸與小火快速拌炒紅油花椒糖酒，酥脆化渣。",
    "reqs": {
      "刀工": 5,
      "備料": 4,
      "火候": 5,
      "煎炒": 4,
      "炸烤": 5,
      "調味": 5,
      "蒸燉": 2
    },
    "tags": [
      "川菜",
      "蒸烤油炸",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "川菜",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E5%B7%9D%E8%8F%9C"
  },
  {
    "id": "d5-7",
    "tier": 5,
    "num": 7,
    "name": "手工龍鬚拉麵",
    "analysis": "精控麵粉筋性、水溫、鹽鹼與反覆遛條，純手工憑力道與節奏連續拉抻 12–14 扣成數千根細如銀絲、均勻不黏連的麵條，入水瞬熟佐清湯。",
    "reqs": {
      "火候": 4,
      "蒸燉": 3,
      "湯汁": 4,
      "塑形": 5
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "龙须面",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E9%BE%99%E9%A1%BB%E9%9D%A2"
  },
  {
    "id": "d5-8",
    "tier": 5,
    "num": 8,
    "name": "法式酥皮肉凍派（Pâté en Croûte）",
    "analysis": "多部位肉類精細醃漬與鴨肝幾何鑲嵌；燙麵酥皮塑型防漏油，精準烤溫使外酥內嫩；冷卻後自煙囪灌入自製澄清琥珀肉凍填滿空隙，切面如畫。",
    "reqs": {
      "刀工": 4,
      "備料": 5,
      "火候": 5,
      "炸烤": 5,
      "調味": 5,
      "湯汁": 5,
      "塑形": 5,
      "統籌": 5
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "國宴功夫菜"
    ],
    "recipeSource": "English Wikipedia（工藝條目）",
    "recipeTitle": "Pâté",
    "recipeUrl": "https://en.wikipedia.org/wiki/P%C3%A2t%C3%A9"
  },
  {
    "id": "d5-9",
    "tier": 5,
    "num": 9,
    "name": "粵菜江南百花雞",
    "analysis": "整雞完整起皮（剔盡雞肉與骨骼且全張雞皮零破洞），將手工摔打至極致彈牙的百花蝦膠均勻貼合釀於雞皮內側，精準熟成切件，皮脆膠彈。",
    "reqs": {
      "刀工": 5,
      "備料": 5,
      "火候": 5,
      "蒸燉": 4,
      "炸烤": 4,
      "塑形": 5,
      "統籌": 5
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "江南百花雞",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E6%B1%9F%E5%8D%97%E7%99%BE%E8%8A%B1%E9%9B%9E"
  },
  {
    "id": "d5-10",
    "tier": 5,
    "num": 10,
    "name": "懷石極致椀物（一番出汁佐真丈）",
    "analysis": "陳年昆布 60°C 慢萃防苦澀黏液，85°C 瞬泡現刨本枯節柴魚花不擠壓，得清冽高雅一番出汁；配手工雲朵真丈、時令精雕野菜與預溫漆碗呈味。",
    "reqs": {
      "刀工": 4,
      "備料": 5,
      "火候": 5,
      "蒸燉": 4,
      "調味": 5,
      "湯汁": 5,
      "塑形": 4,
      "統籌": 5
    },
    "tags": [
      "日式",
      "燉滷煲湯",
      "國宴功夫菜"
    ],
    "recipeSource": "中文維基百科（工藝條目）",
    "recipeTitle": "懷石料理",
    "recipeUrl": "https://zh.wikipedia.org/wiki/%E6%87%B7%E7%9F%B3%E6%96%99%E7%90%86"
  }
];
})(window.CulinaryApp = window.CulinaryApp || {});
