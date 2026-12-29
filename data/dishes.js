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
  "韓式／南洋",
  "烘焙甜點",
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
    "id": "d1-11",
    "tier": 1,
    "num": 14,
    "name": "柚香燻鮭魚沙拉",
    "analysis": "洗淨萵苣並切配蘋果、小番茄、柳丁與藍莓，搭配煙燻鮭魚擺盤後淋上柚子醋醬汁提味即可享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香燻鮭魚沙拉 by TeresaYang",
    "recipeUrl": "https://icook.tw/recipes/497443"
  },
  {
    "id": "lazy-11",
    "tier": 1,
    "num": 15,
    "name": "滷味手撕杏鮑菇（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將既有滷汁加水稀釋後放入手撕杏鮑菇、豆干與海帶結，覆膜留縫送入電鍋以外鍋一杯水燉煮入味。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滷味手撕杏鮑菇 by Mandy隨心食光",
    "recipeUrl": "https://icook.tw/recipes/486994"
  },
  {
    "id": "lazy-12",
    "tier": 1,
    "num": 16,
    "name": "照燒漢堡排（懶人簡化版）",
    "isLazy": true,
    "analysis": "將冷凍現成漢堡排冷藏解凍後以平底鍋中火煎至兩面上色，加水加蓋小火燜熟，倒去多餘油脂後淋入醬油、味醂、糖與米酒調成的照燒醬收濃裹味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "零廚藝系列：照燒漢堡排 by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/489830"
  },
  {
    "id": "lazy-13",
    "tier": 1,
    "num": 17,
    "name": "烤照燒雞腿四季豆蓋飯（懶人簡化版）",
    "isLazy": true,
    "analysis": "將市售現成醃漬照燒雞腿與四季豆同入烤箱以 220°C 烘烤二十分鐘，同步煎荷包蛋，再將烤熟雞腿切塊鋪於白飯上淋烤盤肉汁即成。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "炸烤": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "烤照燒雞腿四季豆蓋飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26477530"
  },
  {
    "id": "d1-12",
    "tier": 1,
    "num": 18,
    "name": "熱炒瓜仔肉",
    "analysis": "先將豬絞肉炒散至肉汁略收乾，續爆香蒜末、蔥白與洋蔥丁，再加入切碎脆瓜、瓜仔湯汁與米酒拌炒收味，起鍋前撒上蔥花與辣椒拌勻。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "熱炒瓜仔肉-微微辣兒童版 by 做便當給迪爾桑吃",
    "recipeUrl": "https://icook.tw/recipes/474700"
  },
  {
    "id": "d1-13",
    "tier": 1,
    "num": 19,
    "name": "雙椒炒豬肚",
    "analysis": "將市售已處理好的豬肚絲搭配爆香蒜片入鍋，淋米酒、蠔油與胡椒粉加蓋略燜去腥入味，最後加入糯米椒與大辣椒段快炒均勻。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "雙椒炒豬肚 辣椒 糯米椒 青龍 by isa小眼睛",
    "recipeUrl": "https://icook.tw/recipes/488596"
  },
  {
    "id": "d1-14",
    "tier": 1,
    "num": 20,
    "name": "日式醬油烤飯糰",
    "analysis": "將白飯拌入香鬆並以模具壓成緊實三角飯糰，平底鍋薄抹芝麻油以中小火乾煎定型，再雙面薄刷醬油與味醂混合醬汁煎至微焦出香。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式醬油烤飯糰",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26869156"
  },
  {
    "id": "lazy-16",
    "tier": 1,
    "num": 21,
    "name": "鮮蔬粉蒸雞肉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將雞肉切塊與洋蔥絲、香菇片、薑絲及辣椒段同拌柚子醋、白胡椒與蒜粉，裹上樹薯粉後放入電鍋以外鍋一杯水蒸熟，起鍋撒上香菜末提香。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "電鍋料理-鮮蔬粉蒸雞肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27053627"
  },
  {
    "id": "lazy-17",
    "tier": 1,
    "num": 22,
    "name": "酸菜魚（懶人簡化版）",
    "isLazy": true,
    "analysis": "以既有酸菜肉湯作為湯底，另以小鍋略煮花椒、整根辣椒與蒜頭取香後併入湯中，再放入解凍石斑魚片煮熟即成簡化版酸菜魚。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "川菜",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "（偽）酸菜魚 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/496926"
  },
  {
    "id": "lazy-18",
    "tier": 1,
    "num": 23,
    "name": "馬鈴薯濃湯（懶人簡化版）",
    "isLazy": true,
    "analysis": "將馬鈴薯、紅蘿蔔切丁與玉米筍片加水煮軟，淋入蛋液攪成蛋花後拌入市售即食濃湯粉，最後以鹽、糖與胡椒微調即成。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "馬鈴薯濃湯 by Jalin  軒軒的美味料理",
    "recipeUrl": "https://icook.tw/recipes/484923"
  },
  {
    "id": "d1-15",
    "tier": 1,
    "num": 24,
    "name": "熱炒雨來菇",
    "analysis": "以食用油搭配麻油爆香蒜末與辣椒丁，加入淘洗擠乾水分的雨來菇快炒，再淋醬油膏並撒白胡椒粉提香即可上桌。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "十分鐘上菜-熱炒雨來菇",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25049149"
  },
  {
    "id": "d1-16",
    "tier": 1,
    "num": 25,
    "name": "墨西哥捲餅",
    "analysis": "將小黃瓜、牛番茄切片與甜椒、起司切條備用，現成舒肥雞胸肉煎熱切片、市售墨西哥餅皮乾煎十秒回軟，再鋪上所有配料淋醬捲起即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "墨西哥捲餅 by Julie Hung",
    "recipeUrl": "https://icook.tw/recipes/470978"
  },
  {
    "id": "d1-17",
    "tier": 1,
    "num": 26,
    "name": "柚香涼拌小黃瓜",
    "analysis": "將小黃瓜以刀背拍裂切塊，撒鹽靜置五分鐘殺青倒去生水，再拌入砂糖與柚子醋冷藏半小時醃漬入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香涼拌小黃瓜 by PK",
    "recipeUrl": "https://icook.tw/recipes/497402"
  },
  {
    "id": "d1-18",
    "tier": 1,
    "num": 27,
    "name": "馬鈴薯沙拉",
    "analysis": "將馬鈴薯與雞蛋蒸熟，紅蘿蔔與小黃瓜切丁汆燙五分鐘，再將馬鈴薯壓泥與碎水煮蛋、蘋果丁、燙熟蔬果丁及美乃滋、鹽和黑胡椒拌勻冷藏入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "馬鈴薯沙拉 by 給",
    "recipeUrl": "https://icook.tw/recipes/494368"
  },
  {
    "id": "lazy-19",
    "tier": 1,
    "num": 28,
    "name": "酥皮濃湯（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "將放涼的現成濃湯裝杯至八分滿，把市售冷凍酥皮略擀平裁切後嚴密包覆杯口並刷蛋液撒芝麻，入烤箱以 160–170°C 烘烤至蒸氣撐起酥皮金黃蓬鬆。",
    "reqs": {
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鼓起來的酥皮濃湯 by 我在芬蘭的筆記本",
    "recipeUrl": "https://icook.tw/recipes/495542"
  },
  {
    "id": "d1-19",
    "tier": 1,
    "num": 29,
    "name": "韭黃炒黑輪",
    "analysis": "將韭黃、黑輪與木耳切妥，爆香蒜頭後先下黑輪拌炒並加少許水略燜回軟，最後放入木耳與韭黃快炒並以鹽和鮮味粉調味。",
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
    "recipeTitle": "韭黃炒黑輪 by 陳樺萱",
    "recipeUrl": "https://icook.tw/recipes/497411"
  },
  {
    "id": "lazy-20",
    "tier": 1,
    "num": 30,
    "name": "黑米椰漿榴槤粥（電鍋懶人版）",
    "isLazy": true,
    "analysis": "前一晚先將黑米與桂圓以少量清水浸泡，烹煮前拌入椰漿與榴槤果泥後放入電鍋煮熟，起鍋依喜好加入紅糖調勻即可享用。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "暖暖的黑米椰漿榴槤粥~補身聖品! by GOLDTHON愛台灣",
    "recipeUrl": "https://icook.tw/recipes/336792"
  },
  {
    "id": "d1-20",
    "tier": 1,
    "num": 31,
    "name": "山藥蓮藕排骨湯",
    "analysis": "將排骨汆燙八分鐘洗淨血沫後與薑片、米酒入滾水煮約二十分鐘，再加入山藥與蓮藕塊轉中小火慢燉半小時至軟口，起鍋加枸杞與鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "山藥蓮藕排骨湯 by 美漂煮婦日記",
    "recipeUrl": "https://icook.tw/recipes/497069"
  },
  {
    "id": "lazy-22",
    "tier": 1,
    "num": 32,
    "name": "玉米濃湯（懶人簡化版）",
    "isLazy": true,
    "analysis": "將市售玉米濃湯罐頭倒入鍋中，兌入牛奶與清水拌勻加熱，待湯汁將滾時加入罐頭玉米粒與白精靈菇煮熟即成。",
    "reqs": {
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "玉米濃湯 by 菜鳥廚師 阿杰",
    "recipeUrl": "https://icook.tw/recipes/492711"
  },
  {
    "id": "lazy-23",
    "tier": 1,
    "num": 33,
    "name": "溏心蛋鮪魚蛋沙拉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "前一晚以電鍋定時蒸燜再冰鎮製成溏心蛋並泡入醬油味醂清酒醃汁，翌日煮好藜麥飯，搭配鹽漬去籽小黃瓜條、炒軟紅蘿蔔絲與罐頭鮪魚碎蛋沙拉鋪盤組裝。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "Chill！食客：溏心蛋低卡鮪魚蛋沙拉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26966114"
  },
  {
    "id": "lazy-24",
    "tier": 1,
    "num": 34,
    "name": "麻辣滷味（電鍋懶人版）",
    "isLazy": true,
    "analysis": "先以電鍋蒸熟雞蛋並剝殼，再與翅小腿、油豆腐同入內鍋，倒入市售麻辣鍋底與清水以外鍋蒸煮並續燜三十分鐘入味。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "川菜",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "電鍋麻辣滷味｜火鍋湯底變化料理",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26828335"
  },
  {
    "id": "d1-21",
    "tier": 1,
    "num": 35,
    "name": "南瓜乳酪沙拉",
    "analysis": "將南瓜蒸熟放涼後，搭配切小塊的奶油乳酪與現成杏仁小魚乾直接盛盤享用。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "南瓜沙拉（3） by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/494298"
  },
  {
    "id": "d1-22",
    "tier": 1,
    "num": 36,
    "name": "熱炒養生青椒",
    "analysis": "熱油爆香蒜末，依序加入香菇薄片、去籽切絲的青椒與洗淨擠乾的枸杞拌炒至斷生，僅以鹽巴調味即可起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "10分鐘上菜-熱炒養生青椒",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25814986"
  },
  {
    "id": "d1-23",
    "tier": 1,
    "num": 37,
    "name": "椒鹽甜不辣",
    "analysis": "將甜不辣切斜片，以中小火煎至兩面微黃焦香，再加入蒜末、蔥花與辣椒末爆香，最後撒鹽與黑胡椒拌勻起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "椒鹽甜不辣",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26686631"
  },
  {
    "id": "d1-24",
    "tier": 1,
    "num": 38,
    "name": "杏鮑菇豬肉燒",
    "analysis": "將梅花豬肉、杏鮑菇、紅蘿蔔與蒜片備妥後同鍋撒鹽加蓋燜燒熟成，起鍋收汁前撒入黑胡椒並加入秋葵略煮即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "杏鮑菇豬肉燒 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/495015"
  },
  {
    "id": "d1-25",
    "tier": 1,
    "num": 39,
    "name": "雞肉番茄蛋拉麵",
    "analysis": "先將拉麵汆燙備用並把蛋液炒至半熟盛出，原鍋續炒蒜末、洋蔥、番茄丁、高麗菜與雞肉，沖入雞湯煮滾後下麵條與炒蛋同煮並加鹽調味。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雞肉番茄蛋拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25349295"
  },
  {
    "id": "d1-26",
    "tier": 1,
    "num": 40,
    "name": "大阪燒風味杏鮑菇",
    "analysis": "將杏鮑菇切滾刀塊入鍋以中火煎至出水並收乾表面微亮，再淋上大阪燒醬與黑胡椒拌炒均勻即可盛盤。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "大阪燒風味杏鮑菇",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27015107"
  },
  {
    "id": "lazy-25",
    "tier": 1,
    "num": 41,
    "name": "麻油雞酒鍋（電鍋懶人版）",
    "isLazy": true,
    "analysis": "先將切塊雞肉汆燙後以冷水浸泡去雜質，入炒鍋略炒逼香，再與菇類、高麗菜、紅棗及枸杞移入電鍋燉煮約四十分鐘即成。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "麻油雞酒鍋 by 認真愛吃",
    "recipeUrl": "https://icook.tw/recipes/495980"
  },
  {
    "id": "lazy-26",
    "tier": 1,
    "num": 42,
    "name": "培根玉米濃湯（懶人簡化版）",
    "isLazy": true,
    "analysis": "培根切小片以中小火煎出油脂並拌炒火腿粒，再以冷水調開市售玉米濃湯粉煮至濃稠，續入配料與鮮奶小火加熱，微滾時淋入蛋液煮出蛋花並撒黑胡椒提味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "培根玉米濃湯 by 117級410107餐1班.陳書姸",
    "recipeUrl": "https://icook.tw/recipes/496431"
  },
  {
    "id": "d1-27",
    "tier": 1,
    "num": 43,
    "name": "味噌豬肉",
    "analysis": "洋蔥與青蔥切段、蒜頭切末，將味噌、日式醬油、味醂與蒜末預先調勻；熱鍋爆香洋蔥與蔥白後下梅花豬肉片炒至八分熟，倒入味噌醬汁拌炒收汁，起鍋撒蔥點綴。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "味噌豬肉 by Uni",
    "recipeUrl": "https://icook.tw/recipes/492101"
  },
  {
    "id": "d1-28",
    "tier": 1,
    "num": 44,
    "name": "蔬菜香菇炒烏龍麵",
    "analysis": "厚香菇切條後中火入鍋炒香，加入高麗菜與清水拌炒至喜好的軟脆度，續下烏龍麵以中大火翻炒均勻，最後拌入素炸醬與少許味醂調味即可起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蔬菜香菇熱炒烏龍麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25098044"
  },
  {
    "id": "d1-29",
    "tier": 1,
    "num": 45,
    "name": "鹽昆布蔬菜溫沙拉",
    "analysis": "秋葵去頭尾、青花菜切小朵、胡蘿蔔切絲，分批入滾水汆燙 1 分鐘撈起瀝乾，趁溫拌入蒜末、橄欖油與鹽昆布即可上桌。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鹽昆布蔬菜溫沙拉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26988120"
  },
  {
    "id": "lazy-27",
    "tier": 1,
    "num": 46,
    "name": "玉米濃湯餃（懶人簡化版）",
    "isLazy": true,
    "analysis": "將罐頭玉米濃湯（或罐頭玉米粒加水打成泥）小火煮滾加鹽，熄火趁熱拌入蛋液成滑嫩蛋花；另鍋水滾下冷凍水餃並點水煮熟撈起瀝乾，放入濃湯中撒黑胡椒即可享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "10分鐘玉米濃湯餃",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26378947"
  },
  {
    "id": "d1-30",
    "tier": 1,
    "num": 47,
    "name": "酒釀味噌石斑魚湯",
    "analysis": "將厚石斑魚塊與蛋豆腐放入水中煮熟，舀出少許熱湯將味噌與甜酒釀調勻後淋回湯鍋提香，最後於碗中擺上汆燙好的茼蒿並盛入魚湯。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "石斑魚  味噌+酒釀 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/497387"
  },
  {
    "id": "d1-31",
    "tier": 1,
    "num": 48,
    "name": "糯米水餃湯圓",
    "analysis": "高麗菜洗淨切絲，於湯鍋中以少許油將高麗菜與紅蘿蔔絲炒軟，倒入雞湯加熱後放入市售糯米水餃與小湯圓煮熟，最後以雞粉與白胡椒粉調味即可。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "糯米水餃湯圓 by Vivivya",
    "recipeUrl": "https://icook.tw/recipes/488232"
  },
  {
    "id": "d1-32",
    "tier": 1,
    "num": 49,
    "name": "炒高麗菜",
    "analysis": "高麗菜去芯手撕並將厚梗與菜葉分開瀝乾，分批以中大火爆香蒜碎與胡蘿蔔絲；先下菜梗再入菜葉快炒裹油，沿鍋邊淋少許清水加蓋蒸炒半分鐘後開蓋大火加鹽收乾水氣起鍋。",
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
    "recipeTitle": "炒高麗菜 by Bosh",
    "recipeUrl": "https://icook.tw/recipes/497362"
  },
  {
    "id": "lazy-28",
    "tier": 1,
    "num": 50,
    "name": "椒鹽雞翅腿馬鈴薯（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "馬鈴薯去皮切滾刀塊，雞翅腿皮朝下以不沾鍋小火煎出雞油；同鍋加入馬鈴薯、清水與柚皮胡椒鹽加蓋燜煮並翻面續燜，最後掀蓋收乾水分並煎至表面金黃。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "椒鹽雞翅腿馬鈴薯｜一鍋到底家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26794965"
  },
  {
    "id": "lazy-29",
    "tier": 1,
    "num": 51,
    "name": "蝦滑杏鮑菇（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "杏鮑菇切 1 公分厚片，於兩片之間擠入現成蝦滑壓勻成夾心，表面刷油後以氣炸鍋 180°C 烤 10 分鐘，翻面調高至 200°C 續烤 3 分鐘，出爐撒胡椒鹽即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【氣炸】蝦滑杏鮑菇",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26746195"
  },
  {
    "id": "lazy-30",
    "tier": 1,
    "num": 52,
    "name": "台式綜合滷味（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將米血、甜不辣、胡蘿蔔等滷味食材洗淨切塊放入電鍋，加入市售滷包、醬油、米酒、胡椒鹽、長蔥與蓋過食材的清水，免顧火燜煮 40 分鐘入味即可上桌。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "極速入味免顧火醬香！96義興嘉釀台式滷味 by 痛風家常菜ninihealthy",
    "recipeUrl": "https://icook.tw/recipes/492942"
  },
  {
    "id": "d1-33",
    "tier": 1,
    "num": 53,
    "name": "印台風味甜不辣燒賣",
    "analysis": "雞蛋與小馬鈴薯分別煮熟，甜不辣、高麗菜與白豆腐汆燙至熟瀝乾；市售花生醬調味包以溫水分次調至滑順濃稠，將所有食材盛碗後淋上花生醬、印尼甜醬油並擠萊姆汁提味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "印台風味甜不辣燒賣（Indo-Taiwan Fusion Siomay）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25882827"
  },
  {
    "id": "d1-34",
    "tier": 1,
    "num": 54,
    "name": "聖誕開胃冷盤三拼",
    "analysis": "免開火完成三款節慶開胃小點：將軟化奶油乳酪拌入鮪魚、蒜泥與檸檬汁成抹醬；以牙籤串起酸黃瓜、波浪摺疊薩拉米與星形起司；另將月牙柿子與山茼蒿以生火腿捲起，淋巴薩米克醬並搭麵包葡萄擺盤。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1,
      "塑形": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "新手也沒問題♪準備超輕鬆聖誕開胃小點3種 by 茉莉香Marika",
    "recipeUrl": "https://icook.tw/recipes/497114"
  },
  {
    "id": "d1-35",
    "tier": 1,
    "num": 55,
    "name": "檸檬芥末豬肉",
    "analysis": "將梅花豬厚片煎熟後取出切片，倒出鍋中多餘油脂，再將醬油、蜂蜜、芥末醬與檸檬汁調勻，入鍋與西洋芹、蒜及紅蔥頭拌炒，最後倒回豬肉片翻炒裹味即可盛盤。",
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
    "recipeTitle": "檸檬芥末豬肉 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/496955"
  },
  {
    "id": "lazy-31",
    "tier": 1,
    "num": 56,
    "name": "橄欖油洋蔥麵包（麵包機懶人版）",
    "isLazy": true,
    "analysis": "半顆洋蔥切丁以橄欖油炒至半透明，連同高筋麵粉、開水、橄欖油與酵母粉依序投入麵包機自動揉麵發酵，於烘烤前暫停鋪上生洋蔥絲與起司絲，交由麵包機烤熟放涼切片。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "自製手工橄欖油洋蔥麵包 (麵包機食譜)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2042436"
  },
  {
    "id": "d1-36",
    "tier": 1,
    "num": 57,
    "name": "香鬆煎蛋吐司",
    "analysis": "平底鍋熱油後倒入蛋液煎熟，利用同鍋空位將吐司煎至雙面金黃，最後將煎蛋疊放於吐司上並撒上鰹魚海苔香鬆即可享用。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "一鍋到底快速幸福吐司蛋早餐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26698711"
  },
  {
    "id": "d1-37",
    "tier": 1,
    "num": 58,
    "name": "蔥薑水煮大明蝦",
    "analysis": "鍋中加入清水、鹽、蔥段與薑片煮至完全沸騰，放入大明蝦滾煮約 3 分鐘至蝦殼轉紅熟透，隨即撈起瀝乾即可享用原味鮮甜。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "大明蝦蒸煮",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25567538"
  },
  {
    "id": "d1-38",
    "tier": 1,
    "num": 59,
    "name": "雙菇滷油豆腐",
    "analysis": "杏鮑菇與花菇切大塊、三角油豆腐對半切以利入味，連同蒜頭、辣椒與調好的醬汁全數入鍋煮 15 分鐘並加蓋燜透，起鍋前再開火拌入青蔥段提香即可。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "杏鮑菇  香菇  油豆腐 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/497261"
  },
  {
    "id": "lazy-32",
    "tier": 1,
    "num": 60,
    "name": "雞油飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "去骨雞腿排略醃後皮朝下入電子鍋以快煮模式逼出雞油，取出雞腿再將洗淨香米拌勻雞油與椰子水並鋪回雞腿煮熟；另以熱油嗆香蔥花薑末並拌入醬油與糖淋佐享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電子鍋一鍋到底雞油飯 by Eva Shao",
    "recipeUrl": "https://icook.tw/recipes/493455"
  },
  {
    "id": "d1-39",
    "tier": 1,
    "num": 61,
    "name": "馬鈴薯黃瓜番茄蛋沙拉",
    "analysis": "小黃瓜切片撒鹽抓醃去水，馬鈴薯蒸熟後壓成泥狀，再與水煮蛋、小番茄、美乃滋、黑胡椒粉及義大利香料充分拌勻即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "馬鈴薯黃瓜蕃茄蛋沙拉 by 懶人蘿阿姨",
    "recipeUrl": "https://icook.tw/recipes/496927"
  },
  {
    "id": "d1-40",
    "tier": 1,
    "num": 62,
    "name": "杏鮑菇櫛瓜炒肉片",
    "analysis": "杏鮑菇與櫛瓜切適口片塊，先將杏鮑菇下乾鍋煸至略微出水散發香氣，續入櫛瓜、熟白切厚肉片與辣椒同炒，最後以鹽簡單調味即可盛盤。",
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
    "recipeTitle": "杏鮑菇、櫛瓜、肉片 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/495390"
  },
  {
    "id": "lazy-34",
    "tier": 1,
    "num": 63,
    "name": "紅醬肉丸義大利麵（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "鍋中倒入橄欖油、義大利麵條、市售紅醬調理包、清水與香料粉拌勻煮滾，續入冷凍肉丸加蓋煮約 10 分鐘，期間適時開蓋攪拌避免麵條黏底，讓麵條直接吸飽濃郁紅醬即可上桌。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "一鍋到底「紅醬肉丸義大利麵」新手也能做！",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25798230"
  },
  {
    "id": "lazy-35",
    "tier": 1,
    "num": 64,
    "name": "韓式牛肉捲餅（懶人簡化版）",
    "isLazy": true,
    "analysis": "小黃瓜切條、青蔥切段備用；冷凍蔥抓餅以小火煎至雙面金黃酥香，另將韓式辣椒醬、黑糖與少許豬油略微加熱拌勻，最後依序於餅皮鋪上現成滷牛腱片、刷醬並夾入蔬菜捲緊切塊。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式牛肉捲餅/10分鐘 by Helen（海倫小姐）",
    "recipeUrl": "https://icook.tw/recipes/489669"
  },
  {
    "id": "d1-41",
    "tier": 1,
    "num": 65,
    "name": "越南米紙春捲",
    "analysis": "蒟蒻與蝦仁分別汆燙熟透、小黃瓜切片並瀝乾水分；將越南米紙沾飲用水微潤軟化，依序擺上蝦仁、蔬菜、堅果與起司並撒少許調味粉，捲緊包覆即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "越南米紙春捲 by Ling",
    "recipeUrl": "https://icook.tw/recipes/496321"
  },
  {
    "id": "lazy-36",
    "tier": 1,
    "num": 66,
    "name": "客家黑糖甜水粄（電鍋懶人版）",
    "isLazy": true,
    "analysis": "再來米粉與玉米粉先以冷水調勻，將煮滾的黑糖鹽水邊倒邊拌入粉漿後回鍋略煮至微糊狀防沉澱，再移入電鍋蒸熟至竹筷刺入中心無沾黏即成。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "客家甜水粄（黑糖粄） by VivienCheng",
    "recipeUrl": "https://icook.tw/recipes/485975"
  },
  {
    "id": "lazy-37",
    "tier": 1,
    "num": 67,
    "name": "蔥油手撕雞（懶人簡化版）",
    "isLazy": true,
    "analysis": "市售熟雞腿去骨手撕成塊，蔥蒜切末備用；將高發煙點食用油加熱至微冒煙起波紋，迅速投入蔥花與蒜末嗆香並離火，拌入醬油、香菇素蠔油與鹽調成蔥油，淋於雞肉上拌勻即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥油雞肉 by Mizhen",
    "recipeUrl": "https://icook.tw/recipes/494739"
  },
  {
    "id": "lazy-38",
    "tier": 1,
    "num": 68,
    "name": "炸蝦天婦羅（微波懶人版）",
    "isLazy": true,
    "parentName": "鮮蝦時蔬天婦羅（中級）",
    "analysis": "去殼留尾的大蝦擦乾水分，依序沾裹低筋麵粉、蛋液與天婦羅脆屑；排入高架烤盤以水波爐內建烘烤行程免油炸加熱成酥。",
    "reqs": {
      "備料": 1,
      "炸烤": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "炸蝦天婦羅｜過熱水蒸氣烤箱微波爐 by okane",
    "recipeUrl": "https://icook.tw/recipes/457887"
  },
  {
    "id": "d1-42",
    "tier": 1,
    "num": 69,
    "name": "韓式豬肉捲餅",
    "analysis": "市售冷凍蔥抓餅下鍋煎至酥澎；另將洋蔥切絲與豬肉片、韓式泡菜同炒入味後，包捲於餅皮內即可食用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式豬肉捲餅 by 耶加雪菲",
    "recipeUrl": "https://icook.tw/recipes/476086"
  },
  {
    "id": "lazy-39",
    "tier": 1,
    "num": 70,
    "name": "義式香料雞腿燉飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將洗淨白米與切塊杏鮑菇、番茄、小馬鈴薯及去骨雞腿放入內鍋，撒入義式香料與鹽後直接以電鍋蒸熟燜透，省去傳統炒米與分次添高湯工序。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "義大利香料雞腿腿燉飯·懶人料理一鍋到底 by 靖潔的日常烹調😋",
    "recipeUrl": "https://icook.tw/recipes/496815"
  },
  {
    "id": "d1-43",
    "tier": 1,
    "num": 71,
    "name": "蒸炒地瓜葉",
    "analysis": "地瓜葉梗葉分洗並可視口感撕除粗皮，以橄欖油爆香薑蒜後先炒菜梗，再下菜葉加少許水蓋鍋悶蒸至熟，起鍋以鹽與香油調味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "My一鍋到底_蒸炒地瓜葉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26130491"
  },
  {
    "id": "lazy-41",
    "tier": 1,
    "num": 72,
    "name": "麻醬乾麵（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "碗中先以花生醬、麻油、醬油與蒜泥拌勻作簡易麻醬，再以一鍋沸水依序煮熟乾麵與汆燙小白菜，撈起瀝乾拌醬並撒蔥花即可。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "一鍋到底-麻醬乾麵 by ching",
    "recipeUrl": "https://icook.tw/recipes/490083"
  },
  {
    "id": "lazy-42",
    "tier": 1,
    "num": 73,
    "name": "烤南瓜麻奶水餃（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "南瓜塊噴油以氣炸鍋或烤箱190°C烤軟，另鍋將辣椒油、蒜末、芝麻醬、醬油膏、牛奶與太白粉煮滾成濃稠麻奶醬；水餃煮熟盛盤後淋醬，搭烤南瓜與堅果碎即可享用。",
    "reqs": {
      "蒸燉": 1,
      "炸烤": 1,
      "調味": 1,
      "湯汁": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "烤南瓜麻奶水餃｜義美生醫水餃 by 𝘽𝙍𝙐𝘾𝙀 𝙏𝘼𝘽𝙇𝙀",
    "recipeUrl": "https://icook.tw/recipes/493529"
  },
  {
    "id": "d1-44",
    "tier": 1,
    "num": 74,
    "name": "鮪魚起司捲餅",
    "analysis": "市售冷凍蔥抓餅免退冰直接下鍋煎至香脆，鋪上起司片、罐頭鮪魚與玉米粒，擠入美乃滋並撒柴魚片捲起即成。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鮪魚起司捲餅 by PP食光",
    "recipeUrl": "https://icook.tw/recipes/474335"
  },
  {
    "id": "lazy-43",
    "tier": 1,
    "num": 75,
    "name": "南方燉菜（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "豬肉切塊裹薄粉煎至金黃，續炒洋蔥、杏鮑菇與紅蘿蔔至上色，再以市售番茄麵醬與料理塊一鍋加水慢燉1小時並分批下馬鈴薯收濃，盛盤佐無糖優格享用。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "［一鍋到底］南方燉菜｜歐日台創意料理 by 兒醫四寶媽魚丸的懶人廚房",
    "recipeUrl": "https://icook.tw/recipes/496514"
  },
  {
    "id": "d1-45",
    "tier": 1,
    "num": 76,
    "name": "天婦羅碎肉餅蛋",
    "analysis": "將台式天婦羅（甜不辣）切丁、蒜頭切末，與豬絞肉及鹽、米酒、醬油、香油一同拌入蛋液打勻，下平底鍋煎至雙面金黃熟透即可盛盤。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "天婦羅碎肉餅蛋 by 粿哥的好味道👅",
    "recipeUrl": "https://icook.tw/recipes/450792"
  },
  {
    "id": "lazy-44",
    "tier": 1,
    "num": 77,
    "name": "野菜天婦羅（微波懶人版）",
    "isLazy": true,
    "parentName": "鮮蝦時蔬天婦羅（中級）",
    "analysis": "將南瓜切成約0.7公分厚片並擦乾水分，依序沾裹低筋麵粉、蛋液與天婦羅脆屑，置於高架烤盤以水波爐內建行程免油炸烤酥。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "野菜天婦羅｜過熱水蒸氣烤箱微波爐 by okane",
    "recipeUrl": "https://icook.tw/recipes/457884"
  },
  {
    "id": "d1-46",
    "tier": 1,
    "num": 78,
    "name": "溏心蛋",
    "analysis": "將醬油、味醂、水、蒜末與糖煮滾放涼成醃汁；冷藏雞蛋下滾水計時6分半並輕攪使蛋黃居中，起鍋立刻冰鎮剝殼後冷藏浸漬一日入味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】溏心蛋 by 原汁圓胃Lin",
    "recipeUrl": "https://icook.tw/recipes/396071"
  },
  {
    "id": "d1-47",
    "tier": 1,
    "num": 79,
    "name": "柚香鮮蝦水餃",
    "analysis": "水滾後下鮮蝦水餃輕推防沾，加入少許粉水並以中小火點水煮至飽滿浮起；撈起後淋上醬油膏與柚子醋調勻的酸香沾醬即可享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香 鮮蝦水餃🥟 by 瑜瑜",
    "recipeUrl": "https://icook.tw/recipes/496667"
  },
  {
    "id": "d1-48",
    "tier": 1,
    "num": 80,
    "name": "孜然杏鮑菇片天婦羅",
    "analysis": "杏鮑菇與台式天婦羅（甜不辣）切薄片，備好蔥段與薑蒜；熱鍋爆香薑蒜後下杏鮑菇、天婦羅與蔥段，加入孜然、米酒、鹽與香油快炒均勻起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "孜然杏鮑菇片天婦羅 by 粿哥的好味道👅",
    "recipeUrl": "https://icook.tw/recipes/450793"
  },
  {
    "id": "lazy-46",
    "tier": 1,
    "num": 81,
    "name": "鍋包水餃（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "冷凍水餃先水煮至八分熟，撈起噴油以氣炸鍋200°C炸至表皮酥脆；另鍋將糯米醋、砂糖與少許鹽煮滾並下洋蔥絲、蔥絲，倒入酥脆水餃拌裹酸甜醬汁即成。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "炸烤": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鍋包水餃-義美生醫韭菜水餃 by 草莓海豚的鮮滋味",
    "recipeUrl": "https://icook.tw/recipes/493189"
  },
  {
    "id": "d1-49",
    "tier": 1,
    "num": 82,
    "name": "滷牛腱捲餅",
    "analysis": "將青蘋果去皮切細絲後泡鹽水防氧化，小黃瓜切細條；於薄餅上鋪放現成滷牛腱片、蘋果絲與小黃瓜條捲緊即可食用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滷牛腱捲餅 by 珍妮花",
    "recipeUrl": "https://icook.tw/recipes/485661"
  },
  {
    "id": "d1-50",
    "tier": 1,
    "num": 83,
    "name": "快煮拉麵",
    "analysis": "將鍋內清水煮滾後放入快煮拉麵與隨附油包、調味粉包，再打入雞蛋同煮至熟透即可盛碗享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "快煮拉麵 by 林嘉欣 Ivy Si",
    "recipeUrl": "https://icook.tw/recipes/483995"
  },
  {
    "id": "lazy-48",
    "tier": 1,
    "num": 84,
    "name": "鮮蝦茶碗蒸（電鍋懶人版）",
    "isLazy": true,
    "parentName": "日式滑嫩茶碗蒸（初級）",
    "analysis": "鮮蝦去殼以米酒抓醃，雞蛋打散與鰹魚粉高湯、鰹魚露拌勻並過篩兩次；電鍋預熱沸騰後入鍋，鍋蓋夾筷留縫蒸12分鐘再保溫燜熟，免熬柴魚湯即可做出滑嫩蒸蛋。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鮮蝦茶碗蒸 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/495445"
  },
  {
    "id": "lazy-49",
    "tier": 1,
    "num": 85,
    "name": "麻油雞拌麵（電鍋懶人版）",
    "isLazy": true,
    "analysis": "利用電鍋鋪烘焙紙先將雞腿塊、泡發香菇絲、紅蘿蔔絲與高麗菜加米酒清水燜熟盛出；同鍋加水煮熟細麵，拌入市售老薑麻油雞醬包與燜料撒蔥花，免顧爐火即可完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "麻油雞拌麵 by Sammi Liang",
    "recipeUrl": "https://icook.tw/recipes/327746"
  },
  {
    "id": "lazy-50",
    "tier": 1,
    "num": 86,
    "name": "香菇抱蛋蒸餃（電鍋懶人版）",
    "isLazy": true,
    "analysis": "乾香菇泡軟切絲，雞蛋與清水拌勻過篩倒入深盤，直接排入免退冰冷凍水餃與香菇；電鍋外鍋加水並留縫蒸熟，起鍋撒蔥花淋少許醬油即成。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香菇抱蛋蒸餃 by 無色雪泡",
    "recipeUrl": "https://icook.tw/recipes/493743"
  },
  {
    "id": "d1-51",
    "tier": 1,
    "num": 87,
    "name": "白玉蘿蔔排骨湯",
    "analysis": "白玉蘿蔔削皮切塊、排骨洗淨血水，與清水、鹽及少許味醂同入電鍋內鍋；外鍋加水蒸煮並於跳起後燜15分鐘，起鍋試味撒上碎芹菜即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電鍋版白玉蘿蔔湯 by jolin",
    "recipeUrl": "https://icook.tw/recipes/496923"
  },
  {
    "id": "d1-52",
    "tier": 1,
    "num": 88,
    "name": "越南芒果鮮蝦春捲",
    "analysis": "鮮蝦燙熟去殼，芒果切長條、小黃瓜切片備用；越南米紙過溫水浸軟後依序鋪上生菜、蔬果與鮮蝦緊密捲起，搭配越式魚露醬或芒果泥享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "越南芒果鮮蝦春捲 by 熱血煮婦Amy的實驗廚房",
    "recipeUrl": "https://icook.tw/recipes/491206"
  },
  {
    "id": "d1-53",
    "tier": 1,
    "num": 89,
    "name": "蝦仁炒蛋",
    "analysis": "蝦仁去殼切小塊、青蔥切細末，與打散加鹽的蛋液混合拌勻；熱鍋下油倒入蛋液快速翻炒，待蛋液凝固且蝦仁熟透即關火盛盤。",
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
    "recipeTitle": "蝦仁炒蛋 by Amy廚房",
    "recipeUrl": "https://icook.tw/recipes/494917"
  },
  {
    "id": "d1-54",
    "tier": 1,
    "num": 90,
    "name": "醬燒洋蔥雞肉",
    "analysis": "雞胸肉切長條以鹽與白胡椒略醃，入鍋炒至變色先盛出；原鍋爆香蒜蓉並炒軟洋蔥，再倒回雞肉加入蠔油、味醂、米酒與糖拌炒均勻即可起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "醬燒洋蔥雞肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26968093"
  },
  {
    "id": "lazy-51",
    "tier": 1,
    "num": 91,
    "name": "南瓜水餃菇菇蒸蛋（電鍋懶人版）",
    "isLazy": true,
    "analysis": "貝貝南瓜切塊、花椰菜與鴻禧菇洗淨分小朵，雞蛋依 1:2 比例加水打散；將冷凍水餃與蔬菜排入盤中淋上蛋液，以電鍋外鍋一杯水蒸熟悶十分鐘，撒蔥花與紅甜椒丁點綴。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "「義美生醫 水餃」南瓜水餃菇菇蒸蛋 by Julia Wu",
    "recipeUrl": "https://icook.tw/recipes/493417"
  },
  {
    "id": "d1-55",
    "tier": 1,
    "num": 92,
    "name": "古早味蜜地瓜",
    "analysis": "小地瓜削皮泡水防止氧化發黑，瀝乾備用；鍋中先加熱麥芽糖防沾底，放入地瓜大火煮沸後轉中小火蜜煮約 10 分鐘至水分收少，熄火靜置蜜漬入味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "古早味蜜地瓜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26797618"
  },
  {
    "id": "lazy-52",
    "tier": 1,
    "num": 93,
    "name": "中藥豬心湯（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "將中藥材包與豬心洗淨後放入電子鍋並加水淹過食材，啟用高壓煲湯模式燉煮 45 至 60 分鐘；起鍋後以鹽調味並將豬心切成適口片狀即可享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電子鍋「豬心湯」溫補暖胃、好回甘。 by Popo小日子",
    "recipeUrl": "https://icook.tw/recipes/495356"
  },
  {
    "id": "d1-56",
    "tier": 1,
    "num": 94,
    "name": "炒中卷",
    "analysis": "冷凍熟中卷解凍洗淨切塊，備妥洋蔥絲與蔥薑蒜辣椒等辛香料；小火煸軟洋蔥與薑片後爆香蔥蒜，下蠔油、米酒與胡椒炒出醬香，倒入中卷中火拌炒滾透，熄火拌入九層塔與辣椒片即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "炒中卷  (家常熱炒懶人包) by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/481247"
  },
  {
    "id": "d1-57",
    "tier": 1,
    "num": 95,
    "name": "奶油培根炒三菇",
    "analysis": "綜合菇類洗淨去根，先以乾鍋炒除多餘水分盛出；原鍋加油爆香蒜片，續入培根熗米酒炒香並加甜豆與菇類合炒，最後融化奶油並以鹽、黑胡椒與巴薩米克醋提味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶油培根炒三菇 by helen hsieh",
    "recipeUrl": "https://icook.tw/recipes/494593"
  },
  {
    "id": "d1-58",
    "tier": 1,
    "num": 96,
    "name": "花椰菜炒香菇",
    "analysis": "花椰菜切小朵先以鹽滾水汆燙兩至三分鐘，香菇切片、蒜頭切末；熱鍋爆香蒜末並炒軟香菇，再放入花椰菜加鹽與胡椒粉拌炒均勻即可起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "花椰菜炒香菇",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26959768"
  },
  {
    "id": "d1-59",
    "tier": 1,
    "num": 97,
    "name": "九層塔日式昆布醋醃茄子",
    "analysis": "整條茄子入沸水汆燙並持續翻轉約 10 分鐘至熟軟，取出放涼後手撕成條；將日式昆布調味醋、鰹魚調味料與九層塔碎拌勻，倒入茄子拌合並冷藏浸漬過夜入味。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "九層塔日式昆布醋醃茄子",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26136850"
  },
  {
    "id": "d1-60",
    "tier": 1,
    "num": 98,
    "name": "台式味噌海帶貢丸湯",
    "analysis": "熱油先將蛋液炒至八分熟後沖入滾水煮成蛋湯；另鍋將味噌打散融入滾水，倒入蛋湯並放入豆腐與貢丸同煮 10 分鐘，最後加入乾海帶煮至軟化散開即成。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式味增海帶貢丸湯 by 角落媽媽的家常餐桌",
    "recipeUrl": "https://icook.tw/recipes/493101"
  },
  {
    "id": "lazy-55",
    "tier": 1,
    "num": 99,
    "name": "客家麻糬鹹粽（預拌粉簡化版）",
    "isLazy": true,
    "analysis": "將水與白油煮沸後沖入市售麻糬預拌粉，以手持攪拌器攪打至光滑無顆粒；趁熱揉捏取皮包入備妥的鹹餡料，壓入粽模定型即可脫模完成。",
    "reqs": {
      "火候": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "🔺客家麻糬鹹粽",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25395124"
  },
  {
    "id": "lazy-56",
    "tier": 1,
    "num": 100,
    "name": "燕麥薏仁粥（電鍋懶人版）",
    "isLazy": true,
    "analysis": "燕麥粒與薏仁洗淨浸泡五小時以上，移入電鍋內鍋加八杯水，外鍋加兩杯水燉煮；跳起後續悶 30 分鐘並拌入冰糖調味，放涼冷藏即可享用。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "美白消暑聖品🌈燕麥薏仁粥 by 米菲咪咪",
    "recipeUrl": "https://icook.tw/recipes/256803"
  },
  {
    "id": "d1-61",
    "tier": 1,
    "num": 101,
    "name": "泡菜炒豬肉",
    "analysis": "韓式泡菜先拌入砂糖平衡酸辣度並試味；熱鍋中火加油將切條鹹豬肉炒香兩至三分鐘，倒入泡菜連同湯汁快速拌炒均勻即可起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "超下飯—泡菜炒豬肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25446304"
  },
  {
    "id": "lazy-58",
    "tier": 1,
    "num": 102,
    "name": "馬鈴薯雞腿肉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "雞腿肉、馬鈴薯、胡蘿蔔與洋蔥切塊，蔥蒜切末後全數放入電鍋內鍋；淋入醬油、米酒、少許水與糖拌勻，外鍋加兩杯水蒸煮約 30 分鐘至跳起即可享用。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "馬鈴薯雞腿肉(電鍋一鍋到底) by Ac",
    "recipeUrl": "https://icook.tw/recipes/494652"
  },
  {
    "id": "d1-62",
    "tier": 1,
    "num": 103,
    "name": "鮮蔬龍蝦沙拉蛋餅",
    "analysis": "將花椰菜與紅蘿蔔汆燙瀝乾，平底鍋把蔥抓餅煎至兩面金黃並另煎雞蛋，最後依序鋪上蔬菜、洋蔥絲與龍蝦沙拉，撒胡椒鹽對折享用。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鮮蔬龍蝦沙拉蛋餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26808905"
  },
  {
    "id": "d1-63",
    "tier": 1,
    "num": 104,
    "name": "果香柚醋醃豬肉排",
    "analysis": "以果香柚子醋醃漬豬肉排，熱鍋乾煎至兩面熟透上色，起鍋後再淋上少許柚子醋提鮮解膩。",
    "reqs": {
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
    "recipeTitle": "果香柚醋醃豬肉排 by Vivian Su",
    "recipeUrl": "https://icook.tw/recipes/497389"
  },
  {
    "id": "lazy-59",
    "tier": 1,
    "num": 105,
    "name": "滷雞爪（壓力鍋懶人版）",
    "isLazy": true,
    "analysis": "雞爪冷水加蔥段與米酒汆燙沖涼，以壓力鍋略炒冰糖與雞爪後加入水、八角、辣椒與滷包高壓烹煮 20 分鐘，洩壓後再投入米血、鳥蛋與蘭花干慢燉入味。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "壓力鍋「滷雞爪/滷味拼盤」滿滿一盤好滿足",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26296416"
  },
  {
    "id": "d1-64",
    "tier": 1,
    "num": 106,
    "name": "火腿炒杏鮑菇",
    "analysis": "杏鮑菇切絲、火腿切條，熱鍋爆香蒜末後先炒軟杏鮑菇，再將火腿煸至微焦合炒，最後僅以鹽調味並撒上青蔥點綴。",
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
    "recipeTitle": "火腿炒杏鮑菇 by Amy廚房",
    "recipeUrl": "https://icook.tw/recipes/494921"
  },
  {
    "id": "d1-65",
    "tier": 1,
    "num": 107,
    "name": "柚香雞肉生菜",
    "analysis": "將新鮮生菜葉洗淨瀝乾並鋪上熟雞胸肉，食用前直接淋上柚子醋即成清爽輕食沙拉。",
    "reqs": {
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香雞肉生菜 by Vincent lu",
    "recipeUrl": "https://icook.tw/recipes/496995"
  },
  {
    "id": "d1-66",
    "tier": 1,
    "num": 108,
    "name": "清湯肉絲麵線",
    "analysis": "里肌肉片拍鬆切絲後薄沾少許太白粉，麵線先行汆燙備用；另起一鍋滾水依序放入肉絲、高麗菜絲與麵線煮熟即可盛碗。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "肉絲麵（大腸鏡檢查前三天輕食  飲食一） by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/488442"
  },
  {
    "id": "d1-67",
    "tier": 1,
    "num": 109,
    "name": "醬煮赤魚排",
    "analysis": "紅槽魚片擦乾表面水分與黏液並輕劃刀，將水、米酒、醬油、味醂與砂糖於平底鍋煮滾後放入魚片與蔥白，覆上蒸籠紙加蓋燜煮 8 分鐘後淋汁上桌。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】醬煮赤魚排 by 將風的小魚吃海鮮Hatakaze",
    "recipeUrl": "https://icook.tw/recipes/410120"
  },
  {
    "id": "d1-68",
    "tier": 1,
    "num": 110,
    "name": "豆干炒芹菜",
    "analysis": "鍋中以蒜油炒香豬肉絲，依序加入豆干片與豆瓣醬炒勻出香，再放入芹菜段翻炒至斷生，起鍋前淋少許醬油提味即可。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "家常菜「豆干炒芹菜」好吃又下飯。",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26413000"
  },
  {
    "id": "d1-69",
    "tier": 1,
    "num": 111,
    "name": "法式吐司",
    "analysis": "將蛋黃與牛奶拌勻後放入吐司兩面浸泡吸汁，平底鍋融化奶油，以小火加蓋慢煎至雙面金黃熟透，起鍋後撒上糖粉並佐藍莓裝飾。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "法式吐司 by 瑜瑜",
    "recipeUrl": "https://icook.tw/recipes/494095"
  },
  {
    "id": "d1-70",
    "tier": 1,
    "num": 112,
    "name": "薑黃蒸小卷鬚內臟",
    "analysis": "將小卷鬚、內臟與烤麩碎、酒、薑黃粉及鹽胡椒一同以調理機打成細泥，盛入耐熱器皿鋪上月桂葉，以壓力鍋加壓隔水蒸 2 分鐘待洩壓去葉即可享用。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "薑黃蒸小卷鬚內臟",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23981498"
  },
  {
    "id": "d1-71",
    "tier": 1,
    "num": 113,
    "name": "柳松菇炒滷牛腱",
    "analysis": "柳松菇去根撥散、青紅辣椒與熟滷牛腱切片；先不放油乾煸柳松菇逼出水分與香氣，推至鍋邊另加油爆香辣椒，再投入牛腱片與滷汁拌炒均勻即可起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "柳松菇炒滷牛腱",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26355401"
  },
  {
    "id": "lazy-64",
    "tier": 1,
    "num": 114,
    "name": "鹿茸菇炊飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "鹿茸菇泡軟 30 分鐘並取泡菇水與醬油、蠔油、豆瓣醬、紹興酒及麻油調成炊飯醬汁，將洗淨生米與醬汁、火腿丁、蔥白、鹿茸菇及娃娃菜拌勻，放入電鍋外鍋加 2 杯水蒸熟燜 20 分鐘後拌入蔥綠。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鹿茸菇炊飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27007645"
  },
  {
    "id": "d1-72",
    "tier": 1,
    "num": 115,
    "name": "韓式泡菜炒小卷豬肉",
    "analysis": "小卷洗淨切圈、洋蔥切絲與青蔥切段；熱油爆香蒜末與洋蔥絲後先將豬肉片炒熟，續入韓式泡菜、小卷及少許醬油與糖翻炒至小卷轉白熟透，最後拌入蔥段即可起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式泡菜炒小卷豬肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26852221"
  },
  {
    "id": "d1-73",
    "tier": 1,
    "num": 116,
    "name": "越南河內蛋咖啡",
    "analysis": "萃取濃厚濃縮咖啡備用，將可生食蛋黃與糖或煉乳以打泡器打發至色澤轉淺且綿密膨鬆，最後鋪覆於濃縮咖啡表面並撒少許可可粉點綴。",
    "reqs": {
      "備料": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "越南河內蛋咖啡Cà phê trứng by KOKO好食光",
    "recipeUrl": "https://icook.tw/recipes/488873"
  },
  {
    "id": "d1-74",
    "tier": 1,
    "num": 117,
    "name": "芥蘭菜心炒木耳",
    "analysis": "雲耳先行泡發洗淨，芥蘭菜心洗淨瀝乾並將硬梗斜切段；熱油先炒軟紅蘿蔔片，再加入雲耳與芥蘭菜心快炒至翠綠斷生，以鹽與雞粉調味即可起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "芥蘭菜心炒木耳 by Vivivya",
    "recipeUrl": "https://icook.tw/recipes/484661"
  },
  {
    "id": "d1-75",
    "tier": 1,
    "num": 118,
    "name": "韓式海鮮拉麵",
    "analysis": "先以滾水煮軟紅蘿蔔、高麗菜與魚板並加入拉麵調味包，再依序分批汆燙蝦仁、扇貝與火鍋羊肉片撈起以防過老，最後試味補水煮熟麵條並鋪料撒上海苔。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "豪華韓式海鮮拉麵 by Yi-chun Sung",
    "recipeUrl": "https://icook.tw/recipes/483203"
  },
  {
    "id": "d1-76",
    "tier": 1,
    "num": 119,
    "name": "古早味粉漿蛋餅",
    "analysis": "將中筋麵粉、太白粉與少許鹽分次加水調勻成滑順無顆粒麵糊，再拌入蔥花；熱鍋下油攤煎粉漿餅皮並暫盛起，原鍋倒入蛋液覆回餅皮煎熟捲起切塊，搭配醬油膏食用。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "古早味 粉漿蛋餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25195313"
  },
  {
    "id": "lazy-66",
    "tier": 1,
    "num": 120,
    "name": "太極芋泥（電鍋懶人版）",
    "isLazy": true,
    "analysis": "芋頭切塊以電鍋蒸熟燜透後壓成泥，拌入糖、奶粉與牛奶調整滑順濕度；另將市售蜜紅豆以熱水泡軟瀝乾，最後以湯匙將芋泥與蜜紅豆鋪排成太極造型並點綴堅果。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "太極芋泥（偽功夫菜） by 87 の龍哥",
    "recipeUrl": "https://icook.tw/recipes/365851"
  },
  {
    "id": "lazy-67",
    "tier": 1,
    "num": 121,
    "name": "奶油蝦義大利麵（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "義大利麵預先泡水以縮短烹煮時間，鍋中炒香洋蔥後直接加水、鹽與油以一鍋到底方式煮麵，待水滾投入市售白醬塊收汁至濃稠，最後下鮮蝦煮熟並撒黑胡椒起鍋。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶油蝦義大利麵 by Mabel",
    "recipeUrl": "https://icook.tw/recipes/496946"
  },
  {
    "id": "d1-77",
    "tier": 1,
    "num": 122,
    "name": "瓜仔肉蛋捲餅",
    "analysis": "將雞蛋與瀝去湯汁的罐頭瓜仔肉末拌勻，入鍋煎至半熟時覆上蛋餅皮，小火定型後翻面煎至金黃酥脆，鋪上生菜與凱撒醬後邊煎邊捲起定型即可。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "豪華版瓜仔肉捲餅 by 廣達香",
    "recipeUrl": "https://icook.tw/recipes/481161"
  },
  {
    "id": "d1-78",
    "tier": 1,
    "num": 123,
    "name": "柚子醋涼拌酪梨蝦仁",
    "analysis": "紅黃甜椒切丁、酪梨切塊，萵苣葉洗淨瀝乾備用；蝦仁下鍋炒至轉紅後略炒甜椒，再與酪梨丁一同拌入柚子醋醬汁，舀入生菜葉中盛盤即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚子醋涼拌酪梨蝦仁 by Emily Liu",
    "recipeUrl": "https://icook.tw/recipes/497407"
  },
  {
    "id": "d1-79",
    "tier": 1,
    "num": 124,
    "name": "桂圓綠豆仁甜米糕",
    "analysis": "圓糯米洗淨後以米水比 1:0.7 加入桂圓與綠豆仁一同蒸熟，趁熱拌入砂糖均勻入味，再壓模整形放涼即成傳統甜米糕。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "米糕｜美國稻米 by  勇兔",
    "recipeUrl": "https://icook.tw/recipes/497065"
  },
  {
    "id": "lazy-69",
    "tier": 1,
    "num": 125,
    "name": "雞肉菇炊飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "雞腿肉切塊抓醃後與薑絲、紅蘿蔔絲及鴻禧菇炒熟，鋪於白米上淋醬油以電子鍋炊煮，起鍋拌入蔥花燜透，省去明火控溫步驟。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雞肉菇炊飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27018584"
  },
  {
    "id": "d1-80",
    "tier": 1,
    "num": 126,
    "name": "魚漿鮮蔬蒸餃",
    "analysis": "將木耳與青椒切碎拌入市售虱目魚漿，以白胡椒粉與香蒜粒調味，均勻包覆於水餃外層後放入蒸籠蒸熟即可盛盤。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "叛逆的水餃- 義美生醫水餃 by V的餐桌食譜",
    "recipeUrl": "https://icook.tw/recipes/493164"
  },
  {
    "id": "d1-81",
    "tier": 1,
    "num": 127,
    "name": "蒜香烏醋拌麵",
    "analysis": "將麵條滾水煮熟瀝乾，與香油、蔭油膏、黑豆蔭油及烏醋調成的醬汁拌勻，最後撒上蒜醬與香蒜片提香即成台式乾拌麵。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蒜香烏醋麵-好勁道千羽拉麵 by 墨斐星辰",
    "recipeUrl": "https://icook.tw/recipes/490528"
  },
  {
    "id": "d1-82",
    "tier": 1,
    "num": 128,
    "name": "皮蛋炒地瓜葉",
    "analysis": "地瓜葉撕去粗梗纖維、皮蛋切塊，中小火爆香蒜末與皮蛋後加水煮出蛋香，再下地瓜葉快炒至翠綠熟透並拌入辣椒末提味。",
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
    "recipeTitle": "皮蛋炒地瓜葉 / 家常熱炒 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/481754"
  },
  {
    "id": "lazy-70",
    "tier": 1,
    "num": 129,
    "name": "糖醋雞丁（免油炸懶人版）",
    "isLazy": true,
    "analysis": "雞胸肉切丁抓醃上漿並裹地瓜粉返潮，改以平底鍋少油慢煎取代傳統油炸，再於鍋中以糖、番茄醬與白醋炒出糖醋汁並拌回先炒好的彩椒。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免油炸糖醋雞丁",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26912936"
  },
  {
    "id": "d1-83",
    "tier": 1,
    "num": 130,
    "name": "聖誕花圈沙拉",
    "analysis": "將小番茄對半切、生火腿捲花並以模具壓出黃甜椒星形，生菜於盤緣圍成花圈擺上起司球與配料，最後淋上巴薩米克醋、橄欖油、醬油與黑胡椒調成的油醋醬。",
    "reqs": {
      "刀工": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "聖誕食譜｜3分鐘花圈沙拉 (附影音食譜) by 維妮食光",
    "recipeUrl": "https://icook.tw/recipes/497102"
  },
  {
    "id": "lazy-71",
    "tier": 1,
    "num": 131,
    "name": "番茄雞肉沙威瑪麵包（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "洋蔥切絲泡冰水去辛辣，雞胸肉切條以五香粉、薑黃粉與蠔油醃漬後改以氣炸鍋烘烤並撕絲，夾入烤熱的熱狗麵包配番茄片與醬料即可完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "番茄雞肉麵包（類台式沙威瑪風格）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26824734"
  },
  {
    "id": "d1-84",
    "tier": 1,
    "num": 132,
    "name": "起司歐包香鬆披薩",
    "analysis": "將歐包切片挖空中心並把麵包心切丁拌入蛋液與披薩香鬆，於平底鍋小火放入歐包框、乳酪絲與蛋液兩面煎至金黃，最後再鋪起司加蓋燜融。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "起司歐包香鬆披薩",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26779022"
  },
  {
    "id": "d1-85",
    "tier": 1,
    "num": 133,
    "name": "栗子香菇雞湯",
    "analysis": "土雞汆燙去血水並泡發乾香菇，將雞肉、栗子仁、香菇、薑片、紅棗與香菇水、米酒煮滾撈除浮沫後小火續煮，再下枸杞移入悶燒鍋燜熟出味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "悶燒鍋料理-栗子香菇雞湯 by 珊蒂楊",
    "recipeUrl": "https://icook.tw/recipes/497244"
  },
  {
    "id": "d1-86",
    "tier": 1,
    "num": 134,
    "name": "平底鍋鮮蔬水餃",
    "analysis": "平底鍋底鋪高麗菜絲並沿鍋緣排入水餃，中央放豆芽菜、木耳絲、蒜泥、薑泥、醬油與馬露醬，倒入高湯加蓋中火燜煮，起鍋前加入青江菜燙熟。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "平底鍋水餃",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26874038"
  },
  {
    "id": "lazy-72",
    "tier": 1,
    "num": 135,
    "name": "芝麻蝦多士（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "蝦仁退冰擦乾切粒後與肥豬肉以調理機打勻調味冷藏成蝦滑，抹於切塊吐司上鋪蝦仁並撒芝麻，改以氣炸鍋兩段控溫烘烤取代傳統油炸。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "手工蝦滑氣炸食譜1️⃣：芝麻蝦多士",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16150995"
  },
  {
    "id": "d1-87",
    "tier": 1,
    "num": 136,
    "name": "內臟炒高麗菜",
    "analysis": "將燙熟的雞胗、雞心與蒜頭切片，高麗菜切塊；冷油下蒜片、內臟與紅蘿蔔炒至微焦，再放入高麗菜加水燜炒至熟並以鹽、白胡椒與鮮味料調味。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "內臟炒高麗菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14690408"
  },
  {
    "id": "lazy-73",
    "tier": 1,
    "num": 137,
    "name": "燒烤肉末鮮蔬餐盒（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "豬絞肉拌入燒烤粉於不沾鍋乾炒出油後推至一側，放入切塊南瓜、胡蘿蔔、玉米筍與花椰菜，加水加蓋以小火一鍋到底燜熟，起鍋裝盒撒上七味粉。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "燒烤肉末彩色健康餐盒｜一鍋到底料理 by 梁小蝶",
    "recipeUrl": "https://icook.tw/recipes/495176"
  },
  {
    "id": "d1-88",
    "tier": 1,
    "num": 138,
    "name": "柚香醃白蘿蔔",
    "analysis": "白蘿蔔分切後均勻抹鹽冷藏靜置一晚殺青出水，確實擠乾水分再拌入柚子醬與柚子醋醬汁，冷藏醃漬入味即可作為爽口開胃小菜。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "醃製白蘿蔔 by T.J.cooking",
    "recipeUrl": "https://icook.tw/recipes/497032"
  },
  {
    "id": "lazy-74",
    "tier": 1,
    "num": 139,
    "name": "黑豆紫米粥（電鍋懶人版）",
    "isLazy": true,
    "analysis": "紅豆、紫米與蓮子預先浸泡一晚，先將紅豆與紫米放入電鍋燉煮，末段再加入即食蒸黑豆與蓮子續煮並以紅糖調味，免去顧火防焦底工序。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【聯夏食品天菜料理】蒸黑豆紫米粥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14411442"
  },
  {
    "id": "lazy-75",
    "tier": 1,
    "num": 140,
    "name": "香菇牛肉炊飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "乾香菇泡軟、牛肉抓醃並將多樣蔬果切丁，依序炒軟洋蔥、蔬菜與半熟牛肉後拌入生米與醬油，連同湯包沖泡的鰹魚高湯移入電子鍋一鍵炊熟。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式料理｜寶寶香菇炊飯 by Cherrypicked",
    "recipeUrl": "https://icook.tw/recipes/486376"
  },
  {
    "id": "lazy-76",
    "tier": 1,
    "num": 141,
    "name": "彩椒糖醋雞丁（免油炸懶人版）",
    "isLazy": true,
    "analysis": "雞胸肉切塊抓醃並裹地瓜粉返潮，以平底鍋少油中小火慢煎取代傳統油炸，再以糖、番茄醬與白醋炒勻糖醋汁，最後拌回先炒好的三色甜椒。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "糖醋雞丁 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/496501"
  },
  {
    "id": "d1-89",
    "tier": 1,
    "num": 142,
    "name": "鹽昆布雙菇拌時蔬",
    "analysis": "將杏鮑菇與鴻禧菇分批無油乾煎至焦香，另以滾水汆燙板豆腐與玉米筍並徹底瀝乾，最後與鹽昆布、黑豆醬油、香油及胡椒輕輕拌勻靜置入味。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "低卡高蛋白・鹽昆布雙菇拌時蔬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26968340"
  },
  {
    "id": "d1-90",
    "tier": 1,
    "num": 143,
    "name": "明太子小狗吐司",
    "analysis": "將吐司去邊並保留吐司邊，夾入明太子美乃滋醬入烤箱微烤溫熱，再以海苔點綴五官並將吐司邊對折捏合成耳朵造型擺盤。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "零技巧「小狗吐司」可愛到犯規！！ by Popo小日子",
    "recipeUrl": "https://icook.tw/recipes/495022"
  },
  {
    "id": "lazy-77",
    "tier": 1,
    "num": 144,
    "name": "家常豬排（免油炸懶人版）",
    "isLazy": true,
    "analysis": "豬梅花肉切厚片修去筋膜後以醬油、糖、蒜與五香粉冷藏醃入味，薄撒地瓜粉後改以平底鍋少油不蓋鍋小火兩面慢煎，起鍋前轉中火逼油取代傳統油炸。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "免油炸家常豬排 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/495707"
  },
  {
    "id": "d1-91",
    "tier": 1,
    "num": 145,
    "name": "柚香燒肉丼飯",
    "analysis": "洋蔥切絲以少油炒軟釋放甜味，加入薄切牛肉片快速翻炒至變色，淋上柚子醋醬汁並撒入黑胡椒粒與白芝麻拌勻，鋪於白飯上即可享用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "十分鐘上菜-燒肉丼飯 by ching",
    "recipeUrl": "https://icook.tw/recipes/497391"
  },
  {
    "id": "d1-92",
    "tier": 1,
    "num": 146,
    "name": "紅蘿蔔炒櫛瓜",
    "analysis": "紅蘿蔔與櫛瓜去頭尾刨成細絲，中小火加油爆香蒜頭並加鹽，先將紅蘿蔔絲加蓋燜炒至軟透，再投入櫛瓜絲翻炒至清透斷生即可起鍋。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅蘿蔔炒櫛瓜 / 銅板家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26791628"
  },
  {
    "id": "lazy-78",
    "tier": 1,
    "num": 147,
    "name": "三星蔥派（餛飩皮簡化版）",
    "isLazy": true,
    "analysis": "以市售餛飩皮取代揉麵擀皮，將餛飩皮沾水黏合成大張後鋪滿胡椒蔥末捲起盤圓，下鍋先從收口面煎定型再翻面煎至金黃酥香。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "簡易免揉三星蔥派 by Jennifer玩食趣",
    "recipeUrl": "https://icook.tw/recipes/487448"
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
    "id": "d2-11",
    "tier": 2,
    "num": 16,
    "name": "蔥燒可樂雞翅",
    "analysis": "爆香薑片、蔥段、洋蔥與辣椒後，將雞翅煎至兩面金黃，再倒入可樂與醬油加蓋燜煮十分鐘至軟熟收汁。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥燒可樂雞翅 by 愛料理官方品牌廚房",
    "recipeUrl": "https://icook.tw/recipes/286195"
  },
  {
    "id": "lazy-14",
    "tier": 2,
    "num": 17,
    "name": "大腸蚵仔麵線（懶人簡化版）",
    "isLazy": true,
    "analysis": "將攤販初處理過的大腸以麵粉洗淨並加薑酒汆燙去腥，以醬油、糖與八角煮滾後移入悶燒鍋燜熟切塊，再與洗淨生蚵同入市售麵線與調味勾芡包煮滾即成。",
    "reqs": {
      "備料": 2,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滷大腸＆蚵仔麵線🍜 by 銘麒媽媽",
    "recipeUrl": "https://icook.tw/recipes/484288"
  },
  {
    "id": "d2-12",
    "tier": 2,
    "num": 18,
    "name": "綜合滷味",
    "analysis": "先將豆干與油豆腐汆燙去味，與百頁豆腐、貢丸、蒟蒻及醬油、醬油膏、味醂、麥芽糖與牛蒡蔥蒜同鍋小火慢滷三十分鐘，再分批放入菇類與鳥蛋續滷半小時並冷藏浸泡入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "一鍋到底｜超入味綜合滷味 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/493078"
  },
  {
    "id": "d2-13",
    "tier": 2,
    "num": 19,
    "name": "叻沙丸子鮮蝦麵",
    "analysis": "將白蝦修剪去腸泥、貢丸劃十字刀，一鍋煮熟拉麵同時另鍋先煎香白蝦盛出，續炒香叻沙醬加水煮熟丸子、甜不辣與豆芽，沖入椰奶煮滾後回放白蝦與九層塔淋麵上桌。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "叻沙丸子鮮蝦麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25839876"
  },
  {
    "id": "d2-14",
    "tier": 2,
    "num": 20,
    "name": "沙茶牛肉炒空心菜",
    "analysis": "將火鍋牛肉片以醬油、米酒、胡椒與太白粉抓醃鎖水靜置，小火爆香薑蒜後下牛肉與去油沙茶醬快炒至略變色，再加入空心菜段轉中火翻炒至翠綠斷生。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "沙茶牛肉炒空心菜 / 家常熱炒 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/481714"
  },
  {
    "id": "lazy-15",
    "tier": 2,
    "num": 21,
    "name": "日式天婦羅（懶人簡化版）",
    "isLazy": true,
    "parentName": "鮮蝦時蔬天婦羅（中級）",
    "analysis": "將多款時蔬切片，以市售天婦羅預拌粉加水調成粉漿省去自製冰水麵糊工序，裹漿後以約 170°C 油溫炸至金黃酥脆，起鍋撒上椒鹽調味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "零失敗的日式天婦羅！居酒屋都用這招 by 田義食品",
    "recipeUrl": "https://icook.tw/recipes/472792"
  },
  {
    "id": "d2-15",
    "tier": 2,
    "num": 22,
    "name": "高昇排骨",
    "analysis": "將排骨汆燙洗淨血沫後以蔥薑蒜爆香煸至兩面金黃，加入依比例調配的米酒、冰糖、烏醋、醬油與清水加蓋小火燜煮三十五分鐘，起鍋前轉大火收汁濃稠。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "高昇排骨 步步高升好運旺旺來",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24307745"
  },
  {
    "id": "d2-16",
    "tier": 2,
    "num": 23,
    "name": "蔥爆豬肉",
    "analysis": "將豬肉片依序加醃料與清水用力抓醃打水再裹太白粉靜置，先以中小火炒至七分熟盛出，再爆香蒜末與蔥白後回鍋淋醬油與蠔油拌炒，起鍋前下蔥綠與辣椒快炒提香。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥爆豬肉 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/495662"
  },
  {
    "id": "d2-17",
    "tier": 2,
    "num": 24,
    "name": "蒲燒鯛魚飯",
    "analysis": "將鯛魚切塊抓鹽與米酒去腥、拭乾裹薄麵粉煎至兩面焦黃，加入洋蔥絲、香菇片與醬油、味醂、糖調成的蒲燒醬汁小火燜煮再轉中大火收濃，盛於白飯上點綴蔥花芝麻。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】蒲燒鯛魚飯 by 原汁圓胃Lin",
    "recipeUrl": "https://icook.tw/recipes/392608"
  },
  {
    "id": "lazy-21",
    "tier": 2,
    "num": 25,
    "name": "海鮮濃湯棺材板（免油炸懶人版）",
    "isLazy": true,
    "analysis": "以厚片吐司沾蛋奶液煎香八面再入烤箱以 150°C 烤酥取代傳統油炸，同步炒香洋蔥、花枝與蝦仁，沖入高湯與牛奶並以麵粉拌煮成濃湯，最後剪開吐司填餡組裝。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "炸烤": 1,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免油炸，長方形海鮮濃湯棺材板",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26611828"
  },
  {
    "id": "d2-18",
    "tier": 2,
    "num": 26,
    "name": "家常滷味",
    "analysis": "熱油將冰糖融化後倒入醬油炒香，放入豆乾、豆皮、昆布結、鵪鶉蛋、豬血糕及八角、甘草與少許清水，轉小火持續拌炒約三十分鐘至滷汁收乾入味。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "家常滷味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24701048"
  },
  {
    "id": "d2-19",
    "tier": 2,
    "num": 27,
    "name": "日式焦糖烤布丁",
    "analysis": "以小鍋煮出琥珀色焦糖並分次沖熱水倒入杯底，原鍋以半量鮮奶煮出香草莢香氣再兌冷奶降溫，拌入蛋液過篩蓋鋁箔紙，採 80°C 熱水浴烘烤至邊緣凝固、中心微顫後冷藏定型。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "湯汁": 2,
      "塑形": 2
    },
    "tags": [
      "日式",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "懶人一鍋到底日式焦糖烤布丁🍮 by 菓菓營業中",
    "recipeUrl": "https://icook.tw/recipes/496363"
  },
  {
    "id": "d2-20",
    "tier": 2,
    "num": 28,
    "name": "黃金雞腿早午餐盤",
    "analysis": "將去骨雞腿修油逆紋劃刀並拭乾醃漬，雞皮朝下不放油小火加蓋煎熟再轉中火搶酥逼油，續以原鍋雞油將電鍋蒸熟的馬鈴薯塊煎至外酥內軟，搭配水煮蛋、生菜與水果擺盤。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早餐盤-黃金雞腿 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/497254"
  },
  {
    "id": "d2-21",
    "tier": 2,
    "num": 29,
    "name": "台式經典炸雞排",
    "analysis": "將雞胸肉擦乾以蝴蝶切展開，加入鹽麴、醬油、醬油膏、蒜末、胡椒與五香粉冷藏醃漬三十分鐘，雙面裹地瓜粉靜置反潮後以半煎炸至金黃酥脆，起鍋前炸香九層塔點綴。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式經典炸雞排 by 菲嚐時光",
    "recipeUrl": "https://icook.tw/recipes/495063"
  },
  {
    "id": "d2-22",
    "tier": 2,
    "num": 30,
    "name": "糖醋蓮藕炒豬肉",
    "analysis": "先將豬肉炒至七分熟盛出，再將洋蔥塊炒軟後加入蓮藕與蔥段續炒至斷生，最後淋入番茄醬、醬油、糖與太白粉調成的糖醋芡汁拌炒收味並撒上黑芝麻。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "糖醋醬蓮藕炒豬肉 by Vivivya",
    "recipeUrl": "https://icook.tw/recipes/480657"
  },
  {
    "id": "d2-23",
    "tier": 2,
    "num": 31,
    "name": "番茄濃湯",
    "analysis": "將牛番茄、紅甜椒、洋蔥與大蒜拌上義式香料、鹽、胡椒與橄欖油，以 180°C 烘烤約一小時逼出焦糖甜味，加水以調理棒打成細滑濃湯後煮滾拌入椰漿調味。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蕃茄濃湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26673988"
  },
  {
    "id": "d2-24",
    "tier": 2,
    "num": 32,
    "name": "綜合豆類菇類滷菜",
    "analysis": "先以鹽與烏醋水汆燙豆干與百頁豆腐去豆腥，再以醬油、醬油膏、烏醋、味醂及麥芽糖調成滷汁，依序下牛蒡、豆類與菇類開蓋小火慢滷一小時並不時翻面，放涼冷藏浸泡一晚切盤。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "綜合豆類菇類滷菜 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/482234"
  },
  {
    "id": "d2-25",
    "tier": 2,
    "num": 33,
    "name": "肉末蔬菜越南米粉",
    "analysis": "越南米粉泡軟燙熟瀝乾，紅蘿蔔、紅甜椒與大白菜切絲，荷蘭豆汆燙備用；爆香洋蔥與蒜薑後下絞肉炒香，續以咖哩粉、醬油與番茄醬加水燉煮時蔬入味，最後淋於米粉上並撒花生仁與蔥花。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "肉豉仔菜蔬越南米粉 by 詹美樹",
    "recipeUrl": "https://icook.tw/recipes/488613"
  },
  {
    "id": "d2-26",
    "tier": 2,
    "num": 34,
    "name": "香菇素蠔油滷苦瓜",
    "analysis": "苦瓜剖開去籽切塊後，與蒜頭、香菇素蠔油、味醂、糖及清水同入鍋，煮滾轉小火加蓋燜滷並適時翻面，待苦瓜軟嫩透味後略微收汁，起鍋點綴蔥絲。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香菇素蠔油滷苦瓜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26976589"
  },
  {
    "id": "d2-27",
    "tier": 2,
    "num": 35,
    "name": "花豆蔬菜捲餅",
    "analysis": "罐頭花豆與玉米瀝乾拌勻橄欖油及印度咖哩粉，以 200°C 烘烤 15 分鐘；另將橄欖油、蜂蜜、芥末醬與檸檬汁調成醬汁拌勻菠菜與紅蘿蔔絲，全麥餅皮抹醬後鋪料並撒堅果捲起。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "花豆捲餅（Warps） by 詹美樹",
    "recipeUrl": "https://icook.tw/recipes/489760"
  },
  {
    "id": "d2-28",
    "tier": 2,
    "num": 36,
    "name": "咖哩透抽鬚",
    "analysis": "將透抽鬚與內臟以壓力鍋加壓隔水蒸 5 分鐘並保留蒸汁；另取小鍋煮滾紅蔥頭絲、椰漿粉、咖哩粉、薑黃粉與酒味醂激出香氣，倒入透抽鬚、蒸汁及少許昆布柴魚高湯收汁裹味。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "咖哩透抽鬚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24298063"
  },
  {
    "id": "d2-29",
    "tier": 2,
    "num": 37,
    "name": "香草滷大腸",
    "analysis": "去油豬大腸先油炸熟透並吸除多餘油脂，續以壓力鍋加壓隔水蒸 10 分鐘後再次去油切薄片；小鍋煮滾蒜碎、百里香、奧勒岡與酒、味醂等香料，放入大腸加高湯收汁，起鍋淋雪莉酒醋拌勻。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "蒸燉": 2,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香草滷大腸 by sumi",
    "recipeUrl": "https://icook.tw/recipes/473878"
  },
  {
    "id": "d2-30",
    "tier": 2,
    "num": 38,
    "name": "翡翠糖醋絲瓜豆腐",
    "analysis": "豆腐與絲瓜均切方塊並預調糖醋醬，青江菜加鹽汆燙後圍邊擺盤；將豆腐中小火煎至兩面金黃取出，原鍋炒軟絲瓜後倒回豆腐與糖醋醬加蓋燜煮，最後大火收汁至濃稠盛盤。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "翡翠糖醋絲瓜豆腐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26599887"
  },
  {
    "id": "d2-31",
    "tier": 2,
    "num": 39,
    "name": "咕咾肉",
    "analysis": "豬胛心肉拍鬆切塊後以蛋液、醬油與太白粉抓醃，裹地瓜粉返潮再以 160°C 油炸至金黃；另炒香洋蔥並煮滾糖醋醬，倒入炸肉、甜椒與鳳梨拌炒後勾芡裹汁。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "咕咾肉 by 愛料理官方品牌廚房",
    "recipeUrl": "https://icook.tw/recipes/286871"
  },
  {
    "id": "d2-32",
    "tier": 2,
    "num": 40,
    "name": "三杯杏鮑菇",
    "analysis": "將杏鮑菇、洋蔥與蔥薑蒜切備妥，以麻油爆香辛香料並拌炒杏鮑菇至釋出香氣，續倒入醬油、米酒與糖調成的三杯醬汁燒至收汁入味，起鍋前拌入九層塔提香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "三杯杏鮑菇 by Jn",
    "recipeUrl": "https://icook.tw/recipes/492295"
  },
  {
    "id": "d2-33",
    "tier": 2,
    "num": 41,
    "name": "燒烤牛肉低脂蛋沙拉飯捲",
    "analysis": "水煮蛋拌入蛋黃醬與黃芥末成沙拉，小黃瓜去籽切條鹽漬去水、紅蘿蔔煎熟；牛肉片刷上醬油、蜂蜜與五香蒜薑調醬煎烤上色，最後以保鮮膜鋪飯捲入內餡並於外層包覆牛肉捲緊切片。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 1,
      "調味": 2,
      "塑形": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "Chill！食客：燒烤牛肉低脂蛋沙拉飯捲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26966822"
  },
  {
    "id": "d2-34",
    "tier": 2,
    "num": 42,
    "name": "番茄打拋豬",
    "analysis": "熱鍋不放油中火煸炒豬絞肉至水分收乾並逼出豬油焦香，續入番茄丁炒化作底醬，推至鍋邊爆香蒜末後下蠔油、醬油、魚露與糖收濃，起鍋前加辣椒、檸檬汁與九層塔以餘溫拌出香氣。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "一鍋到底｜番茄版打拋豬 🍅 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/490568"
  },
  {
    "id": "d2-35",
    "tier": 2,
    "num": 43,
    "name": "古早味地瓜圓",
    "analysis": "紫心地瓜洗淨蒸熟去皮後拌入砂糖與等量樹薯粉，取少量粉團入滾水煮至半熟作「粿粹」再揉回粉料成光滑麵糰；搓成細長條切塊沾粉防沾，下滾水煮至浮起膨脹即成。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "古早味地瓜圓 by ching",
    "recipeUrl": "https://icook.tw/recipes/495443"
  },
  {
    "id": "d2-36",
    "tier": 2,
    "num": 44,
    "name": "日式番茄燉漢堡排",
    "analysis": "洋蔥切丁炒至透明放涼，與牛豬絞肉、大燕麥片、蛋及鹽抓勻分份，以雙手來回拍打逼出空氣整形成漢堡排；煎至兩面上色鎖汁後同鍋略煎鴻禧菇，倒入去皮番茄罐頭與水加蓋燜煮 15 分鐘，最後開蓋收汁並以鹽糖平衡酸度。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "塑形": 2
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "一鍋到底！日式番茄燉漢堡 by 麵包碎碎念",
    "recipeUrl": "https://icook.tw/recipes/493658"
  },
  {
    "id": "d2-37",
    "tier": 2,
    "num": 45,
    "name": "韭菜豬肉水餃",
    "analysis": "絞肉以錘肉棒打成細泥後加入薑泥、雞蛋、鹽、白胡椒與麻油持續摔打至起膠，拌入韭菜末冷藏定型；取市售水餃皮以虎口擠捏包緊，水滾下鍋並點冷水續煮 5 分鐘至熟透不破皮。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "自己包水餃（肉多多版） by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/496562"
  },
  {
    "id": "lazy-33",
    "tier": 2,
    "num": 46,
    "name": "黑芝麻包子（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將黑芝麻粉、糖、糯米粉、無鹽奶油與熱水拌勻冷藏凝固成餡分份；中筋麵粉、黑豆粉與酵母揉至光滑並一次發酵後分割擀皮包餡，放入電鍋二次發酵 30 分鐘，外鍋加水留縫蒸熟再略燜開蓋。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "黑芝麻包子 by 粘粘",
    "recipeUrl": "https://icook.tw/recipes/497286"
  },
  {
    "id": "d2-38",
    "tier": 2,
    "num": 47,
    "name": "越南酸菜",
    "analysis": "小刈菜洗淨略曬或瀝乾水分，連同蔥段、紅蔥頭厚片與微劃的辣椒緊密壓入消毒玻璃罐中，沖入煮滾的鹽糖水並以重物壓浸淹沒，置於室溫發酵 3 至 5 天轉黃後冷藏保存。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "越南酸菜 Muối Dưa by DaDa ❁ 休日台所",
    "recipeUrl": "https://icook.tw/recipes/486693"
  },
  {
    "id": "d2-39",
    "tier": 2,
    "num": 48,
    "name": "醃蒜絲",
    "analysis": "蒜苗切細絲加鹽輕抓醃軟去嗆辣，加入手撕熟雞絲與辣椒絲，拌入依 4:3:4 比例調成的醬油、糖與白醋醬汁，再淋少許橄欖油或香油潤口，靜置融合即可免加熱食用。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "醃蒜絲｜把雞救回來的客家傳統過年料理 by 豆油伯",
    "recipeUrl": "https://icook.tw/recipes/487422"
  },
  {
    "id": "d2-40",
    "tier": 2,
    "num": 49,
    "name": "照燒漢堡排",
    "analysis": "麵包粉以牛奶浸軟後與牛豬絞肉、洋蔥丁及鹽胡椒拌至出現膠質細絲並整形搓圓，以奶油和油小火煎至兩面上色取出；原鍋炒香洋蔥絲並以醬油、清酒、味醂與水煮滾，放回漢堡排小火煨燒至醬汁濃稠。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "塑形": 2
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式家常菜｜照燒漢堡排 by Pepe／林睿琦",
    "recipeUrl": "https://icook.tw/recipes/489128"
  },
  {
    "id": "d2-41",
    "tier": 2,
    "num": 50,
    "name": "蝦羹",
    "analysis": "鮮蝦去殼抽腸泥後拍打成泥，加入蛋白、太白粉與蔥薑米酒攪拌至產生黏性；將切條豆皮入鍋煮滾，續下蝦泥煮熟並淋入剩餘蛋液成蛋花，起鍋撒蔥花即可。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蝦羹 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/494766"
  },
  {
    "id": "d2-42",
    "tier": 2,
    "num": 51,
    "name": "無水洋蔥燉豬肉",
    "analysis": "梅花肉切塊以鹽與黑胡椒略醃後先煎上色取出，原鍋炒香半量洋蔥絲與蒜片，放入豬肉、迷迭香、月桂葉與清酒拌勻；表層鋪滿剩餘洋蔥絲加蓋小火無水慢燉 50 分鐘，起鍋前拌入奶油提香。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "洋蔥燉豬肉（無水版）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26957364"
  },
  {
    "id": "d2-43",
    "tier": 2,
    "num": 52,
    "name": "客家小炒",
    "analysis": "乾魷魚先以清水泡軟剪段，豆乾切片後入鍋煎至兩面金黃盛出；原鍋爆香魷魚、蒜片與辣椒至魷魚捲曲，再倒回豆乾並加入醬油、沙茶醬與清水拌炒上色收香。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "客家小炒 by 溫蒂廚房☾",
    "recipeUrl": "https://icook.tw/recipes/491867"
  },
  {
    "id": "d2-44",
    "tier": 2,
    "num": 53,
    "name": "奶茶黑芝麻流心湯圓",
    "analysis": "黑芝麻粉拌入糖粉、豬油與少許水冷凍定型搓圓成餡，另以約80°C熱水燙揉糯米粉皮包覆芝麻餡；水煮至湯圓浮起後，搭以現泡黑糖鮮奶茶盛碗。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶茶黑芝麻流心湯圓 by Helen（海倫小姐）",
    "recipeUrl": "https://icook.tw/recipes/497257"
  },
  {
    "id": "d2-45",
    "tier": 2,
    "num": 54,
    "name": "九味草本發酵果渣滷麵",
    "analysis": "將九味中藥材、鳳梨發酵果渣與夾心肉、紅白蘿蔔、豆乾及海帶大火滾沸撇沫後，轉小火慢滷40分鐘；另鍋煮熟麵條瀝乾鋪料，淋上醇香滷汁成碗。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "🪵【醇香回甘】九味草本發酵果渣滷麵 by 五分熟芥菜",
    "recipeUrl": "https://icook.tw/recipes/490954"
  },
  {
    "id": "d2-46",
    "tier": 2,
    "num": 55,
    "name": "日式關東煮",
    "analysis": "先以清水燉煮厚切白蘿蔔並續下海帶結、十字劃刀香菇與三角板豆腐，加入柚子醋與味醂煨煮入味；待蘿蔔軟透後下黑輪煮熟，起鍋撒柴魚片提鮮。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "暖心暖胃關東煮 by ching",
    "recipeUrl": "https://icook.tw/recipes/497293"
  },
  {
    "id": "lazy-40",
    "tier": 2,
    "num": 56,
    "name": "肉桂香椰馬拉糕（電鍋懶人版）",
    "isLazy": true,
    "analysis": "麵粉過篩後與蛋、牛奶、酵母、肉桂粉及椰漿粉拌勻發酵1小時，再拌入奶油與泡打粉靜置；待電鍋水滾冒白煙後入鍋蒸熟燜透，放涼切塊。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "肉桂香椰馬拉糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25534806"
  },
  {
    "id": "d2-47",
    "tier": 2,
    "num": 57,
    "name": "焦糖爆米花",
    "analysis": "以小火融化奶油拌炒玉米粒後加蓋爆開備用；另於鍋中小火炒融二砂糖至起泡，拌入奶油成焦糖醬並均勻裹覆爆米花，平鋪放涼至酥脆。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "焦糖爆米花 by 愛料理官方品牌廚房",
    "recipeUrl": "https://icook.tw/recipes/258572"
  },
  {
    "id": "d2-48",
    "tier": 2,
    "num": 58,
    "name": "照燒鯖魚",
    "analysis": "鯖魚片冷藏解凍後以米酒浸漬15分鐘去腥並拭乾；先將魚皮朝下小火蓋鍋煎至金黃，翻面後淋入米酒、果醋、蜂蜜與蠔油調成的照燒汁反覆澆淋收濃。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "照燒鯖魚 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/489084"
  },
  {
    "id": "d2-49",
    "tier": 2,
    "num": 59,
    "name": "三杯豆乾肉燥拌麵",
    "analysis": "豆乾汆燙切丁後與薑片、蒜末、絞肉依序煸炒至金黃，加入醬油、醬油膏、米酒、麻油、糖與水煮滾並拌入九層塔成三杯肉燥；另鍋煮麵過冷水增彈，盛碗淋醬拌勻。",
    "reqs": {
      "刀工": 1,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "三杯豆乾肉燥拌麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26560602"
  },
  {
    "id": "d2-50",
    "tier": 2,
    "num": 60,
    "name": "香菇醬燒旗魚",
    "analysis": "香菇對半切，無刺旗魚菲力拭乾切塊後拍上鹽、白胡椒與少許麵包粉，入鍋煎至兩面金黃；續下香菇拌炒，淋入醬油、味醂與糖翻炒收汁上色。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】香菇醬燒旗魚 by 將風的小魚吃海鮮Hatakaze",
    "recipeUrl": "https://icook.tw/recipes/409476"
  },
  {
    "id": "d2-51",
    "tier": 2,
    "num": 61,
    "name": "三杯櫛瓜雞",
    "analysis": "去骨雞腿切塊以鹽與黑胡椒醃漬後煎至兩面金黃，鍋邊煸香老薑至捲曲，續下蒜頭、櫛瓜與香菇快炒；淋入醬油膏、糖與米酒拌炒，起鍋前下九層塔、辣椒與麻油大火翻勻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "三杯櫛瓜雞 by ijustcookit",
    "recipeUrl": "https://icook.tw/recipes/492011"
  },
  {
    "id": "d2-52",
    "tier": 2,
    "num": 62,
    "name": "味噌豆乳麵",
    "analysis": "依序將荷包蛋與雞蛋豆腐煎至金黃盛出，原鍋爆香菇類與娃娃菜後沖水熬煮蔬菜底湯；轉小火倒入無糖豆漿與味噌豆腐乳醬微沸不滾，再合入另鍋煮熟的拉麵並淋芝麻油提香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "味噌豆乳麵 by Bosh",
    "recipeUrl": "https://icook.tw/recipes/497318"
  },
  {
    "id": "d2-53",
    "tier": 2,
    "num": 63,
    "name": "白蔭油味噌燒肉",
    "analysis": "將味噌、白蔭油、味醂、米酒、蒜泥與洋蔥丁拌勻，加入梅花肉片冷藏醃漬10分鐘；熱鍋以中火將肉片與洋蔥翻炒至熟透，起鍋前撒白芝麻、蔥絲與辣椒絲拌勻。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "最下飯的便當菜-白蔭油味噌燒肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25068534"
  },
  {
    "id": "lazy-45",
    "tier": 2,
    "num": 64,
    "name": "烏魚砂鍋魚頭（懶人簡化版）",
    "isLazy": true,
    "analysis": "烏魚頭與魚塊洗淨裹麵粉油炸至金黃酥香，另鍋爆香薑片、辣椒、蒜白與沙茶醬，加素蠔油、米酒與高湯塊煮滾後先下魚頭熬出湯底；續入蔬菜、豆腐與配料燉煮，起鍋前放青蒜與炸魚塊。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "炸烤": 2,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "烏魚砂鍋魚頭 / 🔥香濃鮮暖的台式冬季經典味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25308731"
  },
  {
    "id": "d2-54",
    "tier": 2,
    "num": 65,
    "name": "糖醋豆腐",
    "analysis": "洋蔥切絲、雞蛋豆腐切丁，先將醬油、番茄醬、白醋、糖與水調成糖醋醬；炒軟洋蔥後下豆腐丁中小火慢煎翻面至四面金黃，再淋入糖醋醬燜煮收汁。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "糖醋豆腐 by 莫小廚",
    "recipeUrl": "https://icook.tw/recipes/486575"
  },
  {
    "id": "d2-55",
    "tier": 2,
    "num": 66,
    "name": "蝦仁鮮蔬炒泡麵",
    "analysis": "先將蝦仁與蛋液快炒成塊盛出，原鍋以油包爆香洋蔥絲、胡蘿蔔絲、菇類與菜梗略燜；另鍋煮半熟泡麵撈入合炒並添水與粉包收汁，最後拌入汆燙菜葉、蝦仁蛋與蔥花。",
    "reqs": {
      "刀工": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蝦仁鮮蔬炒泡麵（統一肉燥麵） by Bosh",
    "recipeUrl": "https://icook.tw/recipes/497192"
  },
  {
    "id": "lazy-47",
    "tier": 2,
    "num": 67,
    "name": "油飯（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "米與乾香菇、蝦米泡發備用，依序大火炒香肉絲、香菇片與蝦米，再倒入調味料、香菇水與米粒炒勻上色；全程一鍋分段以中火與小火加蓋燜煮熟透，省去傳統蒸籠蒸飯工序。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "油飯（一鍋到底版） by 不一樣的手路菜",
    "recipeUrl": "https://icook.tw/recipes/486849"
  },
  {
    "id": "d2-56",
    "tier": 2,
    "num": 68,
    "name": "台式鹹酥雞",
    "analysis": "雞柳切塊以椒鹽、蒜泥、糖、米酒與醬油冷藏醃漬，均勻裹上粗粒地瓜粉靜置反潮後入鍋油炸至金黃酥脆，起鍋前炸香九層塔，瀝油拌入生蒜末、洋蔥絲與椒鹽。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "炸烤": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式鹹酥雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26888686"
  },
  {
    "id": "d2-57",
    "tier": 2,
    "num": 69,
    "name": "酥炸溪蝦肉餅",
    "analysis": "新鮮溪蝦徹底淘洗瀝乾，拌入白胡椒粉、蒜粉與適量麵粉使其黏合成團；入熱油鍋塑成餅狀油炸至雙面金黃酥脆後撈起瀝油。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "下酒菜-酥炸溪蝦全蝦肉餅 by ching",
    "recipeUrl": "https://icook.tw/recipes/496550"
  },
  {
    "id": "d2-58",
    "tier": 2,
    "num": 70,
    "name": "柚香客家小炒",
    "analysis": "透抽、豆乾與芹菜洗切備用，先將透抽與米酒、大蒜快炒半熟盛出；原鍋將豆乾煸至微香並淋入柚子醋醬汁與醬油膏收味，最後倒回透抽與芹菜合炒均勻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香客家小炒 by 准香媽咪",
    "recipeUrl": "https://icook.tw/recipes/496694"
  },
  {
    "id": "d2-59",
    "tier": 2,
    "num": 71,
    "name": "三杯沙茶蔬菜雙麵捲餅",
    "analysis": "先將地瓜丁煮熟、青江菜與胡蘿蔔切細絲，並分別將拉麵與泡麵汆煮至半熟；以泡麵調味包、薑蒜蔥、沙茶醬與醬油膏炒香蔬菜後拌入雙麵與九層塔收乾，最後包入煎金黃的蛋餅皮捲緊。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "三杯沙茶蔬菜雙麵捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26866177"
  },
  {
    "id": "d2-60",
    "tier": 2,
    "num": 72,
    "name": "鮭魚壽司捲",
    "analysis": "鮭魚以鹽、黑胡椒與米酒醃漬後煎熟挑刺壓碎，另煎蛋皮切絲、炒軟胡蘿蔔洋蔥絲並切小黃瓜條；以保鮮膜輔助在海苔與白飯上鋪料捲緊定型，再切片盛盤。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】鮭魚壽司捲 by 原汁圓胃Lin",
    "recipeUrl": "https://icook.tw/recipes/392896"
  },
  {
    "id": "d2-61",
    "tier": 2,
    "num": 73,
    "name": "沙茶辣醬爆香白蝦",
    "analysis": "熱鍋加食用油與奶油爆香蔥白與薑絲，下開背大白蝦香煎至半熟並淋米酒去腥；加入拌勻的沙茶醬與辣椒醬翻炒均勻，起鍋前下蔥綠快炒收緊醬汁並以鹽胡椒微調。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "子樂辣醬爆香白蝦 (子樂ラー油香り爆炒エビ)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25230296"
  },
  {
    "id": "d2-62",
    "tier": 2,
    "num": 74,
    "name": "台式熱炒鵝血糕",
    "analysis": "鵝血糕切小塊，冷鍋以玄米油、香油與黑麻油爆香蒜末與薑末後下血糕炒香，加水蓋鍋大火煮軟；再倒入沙茶、辣醬、番茄醬、醬油膏與醋調成的複合醬汁燜炒收乾，起鍋拌入辣椒與香菜葉。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式熱炒鵝血糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25435583"
  },
  {
    "id": "d2-63",
    "tier": 2,
    "num": 75,
    "name": "客家湯粄條",
    "analysis": "豬大骨汆燙後加蔥薑慢熬50分鐘成清甜高湯，另鍋以紅蔥頭、薑片爆香蝦皮、香菇絲與絞肉；將炒料匯入高湯並下韭菜、豆芽菜調味，搭配另鍋煮熟的粄條盛碗享用。",
    "reqs": {
      "刀工": 1,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "~客家湯粄條~ by 海遙",
    "recipeUrl": "https://icook.tw/recipes/487153"
  },
  {
    "id": "d2-64",
    "tier": 2,
    "num": 76,
    "name": "沙茶豬肉燴飯",
    "analysis": "先備妥空心菜段與太白粉水，以香油爆香薑絲、蒜末與辣椒後炒出沙茶鹹香；加水煮開並依序下豬肉片、醬油、蠔油、米酒、糖與空心菜快煮斷生，最後勾芡成濃滑燴汁淋飯。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "沙茶豬肉燴飯 by T.J.cooking",
    "recipeUrl": "https://icook.tw/recipes/496614"
  },
  {
    "id": "d2-65",
    "tier": 2,
    "num": 77,
    "name": "鹹湯圓",
    "analysis": "豬腰內肉切條以醬油、五香粉與太白粉抓醃，黑木耳泡發、蝦皮洗淨備用；爆香蝦皮與蔥白後依序炒香木耳與肉條，撒油蔥酥加水煮滾，再下市售鮮肉湯圓煮至浮起並放茼蒿燙熟。",
    "reqs": {
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鹹湯圓 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/497240"
  },
  {
    "id": "d2-66",
    "tier": 2,
    "num": 78,
    "name": "古早味芋泥餅",
    "analysis": "芋頭切塊蒸熟趁熱拌入牛奶、奶粉、砂糖與無鹽奶油壓成泥，夾入奇福餅乾與起司片並於周圍滾滿白芝麻；薄沾蛋液後以中小火中油溫炸至外皮金黃酥香即成。",
    "reqs": {
      "火候": 2,
      "蒸燉": 1,
      "炸烤": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "古早味芋泥餅 by 草莓海豚的鮮滋味",
    "recipeUrl": "https://icook.tw/recipes/496950"
  },
  {
    "id": "d2-67",
    "tier": 2,
    "num": 79,
    "name": "古早味無水黑糖豆乾",
    "analysis": "小豆乾切塊汆燙後徹底擦乾表面水分；冷鍋以中小火將黑糖與油炒化起微泡，沿鍋邊淋醬油加八角煮出醬香，下豆乾加蓋小火慢燜 20 分鐘並定時翻動，最後開蓋收濃糖漿裹勻。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "經典小菜｜古早味無水黑糖豆乾 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/496067"
  },
  {
    "id": "d2-68",
    "tier": 2,
    "num": 80,
    "name": "蔥香照燒雞",
    "analysis": "去骨雞腿肉洗淨拭乾並薄抹樹薯粉，熱鍋少油乾煎至雙面金黃熟透；倒入照燒醬、味醂與少許清水，下蔥段煮至軟化吸汁，起鍋撒白芝麻增香。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "十分鐘上菜-蔥香照燒雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26418395"
  },
  {
    "id": "d2-69",
    "tier": 2,
    "num": 81,
    "name": "醬燒雞肉捲",
    "analysis": "雞棒棒腿去骨後於肉面撒鹽、黑胡椒與蒜末，緊密捲起並以棉繩綁縛定型；先小火慢煎至表皮金黃，再倒入醬油、醬油膏、糖與清水滷至醬汁收稠上色，放涼切片享用。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "醬燒雞肉捲 by viola料理師",
    "recipeUrl": "https://icook.tw/recipes/493195"
  },
  {
    "id": "d2-70",
    "tier": 2,
    "num": 82,
    "name": "香蔥肉捲佐孜然沾粉",
    "analysis": "洋蔥切絲、青蔥切段，以薄豬五花肉片逐一包捲成圓柱狀；接合處朝下小火慢煎定型並翻面煎至表皮金黃微焦，起鍋撒上或沾取孜然粉食用。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香蔥肉捲佐孜然沾粉 by Feng  Lin",
    "recipeUrl": "https://icook.tw/recipes/497287"
  },
  {
    "id": "d2-71",
    "tier": 2,
    "num": 83,
    "name": "滷牛腱",
    "analysis": "牛腱擦乾戳洞後以醬油、醬油膏、蠔油、糖與滷包抓揉冷藏醃漬兩小時；另鍋以香油煸香薑片與蔥白並炒化砂糖，沖水入大鍋與牛腱煮滾撈沫，轉小火慢滷 1.5 小時後冷藏過夜定型切片。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "常備料理｜滷牛腱",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26563048"
  },
  {
    "id": "d2-72",
    "tier": 2,
    "num": 84,
    "name": "台式蒜香排骨",
    "analysis": "豬里肌肉片輕劃幾刀，與蒜末、醬油、蠔油、米酒、五香粉等醃料揉勻冷藏醃漬過夜；隔日薄裹地瓜粉靜置反潮，以中小火少油煎至兩面金黃熟透，起鍋撒蒜香椒鹽即成。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式蒜香排骨",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26927220"
  },
  {
    "id": "d2-73",
    "tier": 2,
    "num": 85,
    "name": "昆布鹽雞肉丸",
    "analysis": "雞棒棒腿去骨後切剁成絞肉，與蒜末、昆布鹽及鰹魚粉拌勻並分份搓成圓球；熱油下鍋煎至表面金黃熟透，搭配生菜絲盛盤即可享用。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "昆布鹽雞肉丸 by viola料理師",
    "recipeUrl": "https://icook.tw/recipes/493214"
  },
  {
    "id": "d2-74",
    "tier": 2,
    "num": 86,
    "name": "糖醋土魠魚塊",
    "analysis": "起油鍋以中火將市售土魠魚塊炸熟酥香後撈起瀝油；另鍋將番茄醬、糖與水拌勻煮滾成糖醋醬，倒入炸好的土魠魚塊持續翻拌至收汁裹勻即起鍋。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "〔在家也能做〕-糖醋土魠魚塊",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25946914"
  },
  {
    "id": "d2-75",
    "tier": 2,
    "num": 87,
    "name": "法式吐司佐糖漬培根",
    "analysis": "厚片吐司兩面浸吸蛋奶糖液後，以奶油小火慢煎至金黃取出；培根中小火煎至出油微焦，撒砂糖翻面裹出焦香糖衣後疊於法式吐司上享用。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "法式吐司佐糖漬培根 by 台畜 T-HAM Kitchen",
    "recipeUrl": "https://icook.tw/recipes/497435"
  },
  {
    "id": "d2-76",
    "tier": 2,
    "num": 88,
    "name": "阿嬤的滷肉",
    "analysis": "先將水煮蛋煮熟剝殼，帶皮五花肉與蒜頭入鍋煎香上色，炸豆包亦略煎定型；加入水、醬油、冰糖、沙茶醬、米酒與滷包，依食材耐煮度分段下五花肉、水煮蛋、油豆腐與豆包慢滷入味。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "阿嬤的滷肉 by 君&君職人料理",
    "recipeUrl": "https://icook.tw/recipes/497289"
  },
  {
    "id": "d2-77",
    "tier": 2,
    "num": 89,
    "name": "杏鮑菇三杯雞",
    "analysis": "先以一般食用油將薑片煎至微焦，再轉小火加麻油與蒜頭煸出香氣；續下切塊杏鮑菇、冰糖與雞胸肉中火炒熟，淋醬油與米酒翻炒收汁，起鍋前拌入九層塔增香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "好吃杏鮑菇三杯雞 by jolin",
    "recipeUrl": "https://icook.tw/recipes/496929"
  },
  {
    "id": "d2-78",
    "tier": 2,
    "num": 90,
    "name": "麻油腰子湯麵",
    "analysis": "已切花處理的腰子先以蔥薑米酒水快燙 30 秒再泡悶並冷水沖淨去腥；麻油煸香薑片後下腰子快炒 20 秒，熗入米酒、枸杞與清水煮滾調味，再銜接煮麵與麻油煎蛋組合上桌。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "麻油腰子湯麵(意外的有點好喝) by Ac",
    "recipeUrl": "https://icook.tw/recipes/496065"
  },
  {
    "id": "d2-79",
    "tier": 2,
    "num": 91,
    "name": "醬煮現流小卷",
    "analysis": "現流小卷解凍洗去表面墨汁後先行汆燙去除雜質，倒除湯水；加入薄鹽醬油、味醂、米酒與砂糖同煮至收汁上色，盛盤後點綴薑絲即可享用。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】醬煮現流小卷 by 將風的小魚吃海鮮Hatakaze",
    "recipeUrl": "https://icook.tw/recipes/409627"
  },
  {
    "id": "d2-80",
    "tier": 2,
    "num": 92,
    "name": "鴻運照燒蝦",
    "analysis": "白蝦開背挑除腸泥，醬油、米酒與味醂依等比例調勻備用；熱鍋以中小火將蝦煎至兩面橘紅，轉小火淋入醬汁蓋鍋燜燒一分鐘後拌勻沾附，起鍋撒蔥花即成。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鴻運照燒蝦 by 松子",
    "recipeUrl": "https://icook.tw/recipes/487678"
  },
  {
    "id": "d2-81",
    "tier": 2,
    "num": 93,
    "name": "糖醋里肌",
    "analysis": "豬里肌切條後以鹽、胡椒、蛋黃與地瓜粉抓醃 30 分鐘，入油鍋採二次油炸法炸至酥脆備用；另鍋將番茄醬、白醋、糖與水煮至濃稠，下彩椒與炸肉條拌炒裹勻並撒上白芝麻。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "糖醋里肌 by 張球球",
    "recipeUrl": "https://icook.tw/recipes/493655"
  },
  {
    "id": "d2-82",
    "tier": 2,
    "num": 94,
    "name": "蔥油松阪拉麵",
    "analysis": "松阪豬切片、木耳切絲並調勻醬油烏醋香油醬汁，拉麵燙至帶生過冰水備用；先將松阪豬煎至金黃出油盛出，原鍋爆香蔥蒜炒熟菇類與玉米筍，再倒入木耳、麵條與醬汁翻炒收稠即成。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥油松阪拉麵 by 涵HAN",
    "recipeUrl": "https://icook.tw/recipes/495462"
  },
  {
    "id": "d2-83",
    "tier": 2,
    "num": 95,
    "name": "鮮蝦老皮嫩肉",
    "analysis": "雞蛋豆腐切厚塊瀝乾、白蝦去殼開背除腸泥；中火半煎炸豆腐待定型翻面至金黃起皺後排盤，餘油爆香蒜末辣椒與蔥花，下白蝦翻炒並熗入醬油與水略煨收汁，澆淋於豆腐上即成。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鮮蝦老皮嫩肉 by 雪莉廚娘",
    "recipeUrl": "https://icook.tw/recipes/492355"
  },
  {
    "id": "d2-84",
    "tier": 2,
    "num": 96,
    "name": "台式啤酒滷肉",
    "analysis": "豬五花切塊乾鍋慢煎逼油至金黃微焦，餘油煸香辛香料並小火炒出辣豆瓣醬與糖的紅油焦香，再淋醬油上色；加入洋蔥、杏鮑菇、鳥蛋與啤酒小火慢滷 30 分鐘，最後放入油豆腐續燉 15 分鐘入味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式啤酒滷肉 by 菲嚐時光",
    "recipeUrl": "https://icook.tw/recipes/495733"
  },
  {
    "id": "d2-85",
    "tier": 2,
    "num": 97,
    "name": "日式壽喜燒炒烏龍麵",
    "analysis": "乾香菇泡發切絲留香菇水，拉麵或烏龍麵先煮至七分熟備用；依序炒香香菇絲、洋蔥絲與豬肉片後，鋪入高麗菜與麵條淋壽喜燒醬汁加蓋燜煮吸汁，開蓋翻炒收稠並沿鍋邊嗆入烏醋大火炒勻起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式炒烏龍麵（乾式拉麵壽喜燒版） by 豬鼻手作",
    "recipeUrl": "https://icook.tw/recipes/491324"
  },
  {
    "id": "d2-86",
    "tier": 2,
    "num": 98,
    "name": "洋蔥豬肉燕麥米漢堡",
    "analysis": "燕麥飯壓模成圓形米餅，中小火煎至雙面金黃並薄刷醬油與味噌醬增香；原鍋炒軟洋蔥絲與豬里肌片，倒入醬汁大火收稠後夾入米餅中即成。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "洋蔥豬肉燕麥米漢堡",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26815818"
  },
  {
    "id": "d2-87",
    "tier": 2,
    "num": 99,
    "name": "蔥爆牛肉",
    "analysis": "牛肉先切片再逆紋切條，以蛋液、醬油、米酒與太白粉抓醃上漿 15 分鐘；熱鍋中火滑炒牛肉至五分熟盛出，原鍋爆香蔥段、薑片與蒜片後牛肉回鍋，加入蠔油與乾辣椒快速炒勻起鍋。",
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
    "recipeTitle": "一鍋到底蔥爆牛肉 by 美漂煮婦日記",
    "recipeUrl": "https://icook.tw/recipes/491954"
  },
  {
    "id": "lazy-53",
    "tier": 2,
    "num": 100,
    "name": "燒仙草（仙草茶簡化版）",
    "isLazy": true,
    "analysis": "太白粉與清水先調成勾芡水備用，湯鍋倒入市售無糖仙草茶與糖煮滾；轉小火邊攪拌邊緩緩淋入粉水，持續小火攪煮五分鐘至滑順濃稠即可搭配配料享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "燒仙草｜原來用仙草茶就能做！ by 鍋寶好食光",
    "recipeUrl": "https://icook.tw/recipes/497080"
  },
  {
    "id": "d2-88",
    "tier": 2,
    "num": 101,
    "name": "海陸鹹豬肉米腸炒麵",
    "analysis": "鹹豬肉切薄片、絲瓜切絲、米腸與透抽切塊備用；冷鍋小火慢煸鹹豬肉至金黃出油，下米腸與絲瓜翻炒後加水與醬油膏燜煮雞蛋麵，最後下帆立貝與透抽熗米酒續燜熟透，起鍋前淋醋拌勻。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "海陸鹹豬肉米腸炒麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26616490"
  },
  {
    "id": "d2-89",
    "tier": 2,
    "num": 102,
    "name": "照燒梅花肉",
    "analysis": "梅花肉片以醬油、米酒與片栗粉抓醃 15 分鐘，鴻禧菇先乾鍋煎至微焦乾燥盛出；原鍋加油炒香洋蔥至微褐，下肉片快炒至八九分熟後將菇回鍋，沿鍋邊淋入照燒醬汁炒勻起鍋並撒蔥花芝麻。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "照燒梅花肉 by 小餐桌的家餚",
    "recipeUrl": "https://icook.tw/recipes/482331"
  },
  {
    "id": "lazy-54",
    "tier": 2,
    "num": 103,
    "name": "山東燒雞（電鍋懶人版）",
    "isLazy": true,
    "analysis": "雞腿以醬油略醃後先煎至表皮上色，再與蔥薑蒜及香料放入電鍋蒸熟悶透並手撕成絲；鋪於切塊小黃瓜上，淋上以蒜末、薑末、蔥絲、雙醬、烏醋與蒸雞肉汁調勻的酸香醬汁即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "江浙／魯豫",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "山東燒雞·新手入門功夫菜 by Nicole小兔子廚房",
    "recipeUrl": "https://icook.tw/recipes/258709"
  },
  {
    "id": "d2-90",
    "tier": 2,
    "num": 104,
    "name": "古早味米粉湯",
    "analysis": "乾香菇泡發切絲並保留香菇水，熱油爆香蝦米、紅蔥頭與香菇絲後下肉絲與炸芋頭拌炒；另鍋以香菇水與清水煮滾所有炒料、油蔥酥與丸子，再下純米粉略煮兩分鐘並撒香菜起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "古早味米粉湯 by 珊蒂楊",
    "recipeUrl": "https://icook.tw/recipes/496462"
  },
  {
    "id": "lazy-57",
    "tier": 2,
    "num": 105,
    "name": "蒜香奶油白醬鮮蝦（調理醬簡化版）",
    "isLazy": true,
    "analysis": "鮮蝦剪去蝦鬚、去中段蝦殼留尾並開背挑除腸泥，蒜頭切末；熱鍋以橄欖油炒香蒜末後下蝦煎至兩面變色，倒入市售奶油白醬包小火拌勻，起鍋撒巴西里即可享用。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蒜香奶油白醬鮮蝦 by Usan",
    "recipeUrl": "https://icook.tw/recipes/492381"
  },
  {
    "id": "d2-91",
    "tier": 2,
    "num": 106,
    "name": "柚香糖醋魚片燴彩椒",
    "analysis": "將土魠魚片入油鍋炸至金黃，彩椒與洋蔥塊亦過油瀝出；另將番茄醬、砂糖、柚子醋與水煮沸成糖醋醬，投入魚塊與時蔬大火翻炒收汁並撒蔥花與白芝麻。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香糖醋魚片燴彩椒 by Hane",
    "recipeUrl": "https://icook.tw/recipes/497131"
  },
  {
    "id": "lazy-60",
    "tier": 2,
    "num": 107,
    "name": "花椒烤半雞（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "半雞以醬油、青花椒粉、花椒油與麻辣醬抓醃冷藏一夜，以氣炸鍋 180°C 分段烘烤並補刷醃汁，再加入切塊蔬菜與蒜碎續烤，最後升溫至 200°C 逼出雞油上色。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "聖誕花椒烤半雞 by 溫蒂廚房☾",
    "recipeUrl": "https://icook.tw/recipes/497215"
  },
  {
    "id": "d2-92",
    "tier": 2,
    "num": 108,
    "name": "烤魷魚",
    "analysis": "透抽解凍去除內臟並在表面均勻劃刀，與切塊魷魚鬚一同以醬油、米酒、味醂及薑末冷藏醃漬，再以平底鍋兩面煎烤上色並翻炒熟透。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】烤魷魚 by 將風的小魚吃海鮮Hatakaze",
    "recipeUrl": "https://icook.tw/recipes/410142"
  },
  {
    "id": "d2-93",
    "tier": 2,
    "num": 109,
    "name": "馬鈴薯燉雞肉",
    "analysis": "根莖蔬菜切滾刀塊並泡水防變色，雞腿皮朝下乾煎出油後翻炒配料，加水煮滾撈除浮沫並放入日式高湯包小火燜煮，最後下洋蔥與醬油、味醂、砂糖調味並靜置入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "馬鈴薯燉雞肉 by T.J.cooking",
    "recipeUrl": "https://icook.tw/recipes/494277"
  },
  {
    "id": "d2-94",
    "tier": 2,
    "num": 110,
    "name": "台式白菜滷",
    "analysis": "先煸香扁魚捏碎並煸出五花肉油脂，原鍋爆香蝦米、泡發香菇絲與蒜末；下大白菜與紅蘿蔔片燜出水分後，加入炸豆皮、扁魚碎與調味料小火慢燉至軟爛入味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式簡單白菜滷 by 角落媽媽的家常餐桌",
    "recipeUrl": "https://icook.tw/recipes/492591"
  },
  {
    "id": "d2-95",
    "tier": 2,
    "num": 111,
    "name": "照燒杏鮑菇",
    "analysis": "杏鮑菇切長條、薑與洋蔥切絲；先將杏鮑菇乾煎至表面焦香上色，加入薑絲、洋蔥絲與柴魚片拌炒，再倒入柴魚昆布醬油與水收汁入味，起鍋撒蔥花與白芝麻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "照燒杏鮑菇 by 陽光草莓就愛滷蛋",
    "recipeUrl": "https://icook.tw/recipes/492057"
  },
  {
    "id": "d2-96",
    "tier": 2,
    "num": 112,
    "name": "薑汁醬油豬骨拉麵",
    "analysis": "將醬油汁小火燒滾後與雞油、薑汁置於碗底，雞腿肉以微沸熄火泡熟切塊；同步加熱豬骨與蔬菜雙高湯並快煮拉麵甩乾入湯，鋪上叉燒、溏心蛋、筍乾與海苔後淋薑麻油。",
    "reqs": {
      "火候": 2,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "自製薑汁醬油豬骨拉麵，順便聊聊麵的加水率",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25413160"
  },
  {
    "id": "lazy-61",
    "tier": 2,
    "num": 113,
    "name": "魚香茄子（免油炸懶人版）",
    "isLazy": true,
    "analysis": "茄子切段剖半，熱油爆香蒜末後炒開豆瓣醬、醬油、砂糖與辣椒，加水與米酒煮滾並將茄子皮朝下浸入湯汁加蓋大火燜煮定色，最後開蓋收汁淋烏醋與蔥花拌炒。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "美麗紫色魚香茄子-零油炸 by 蔣宇成",
    "recipeUrl": "https://icook.tw/recipes/496172"
  },
  {
    "id": "lazy-62",
    "tier": 2,
    "num": 114,
    "name": "核桃咖啡馬拉糕（電鍋懶人版）",
    "isLazy": true,
    "analysis": "熱水溶開咖啡粉與咖啡利口酒，與蛋、牛奶、糖、酵母粉及中筋麵粉拌成滑順麵漿並發酵 60 分鐘，拌入油脂與核桃碎靜置後，移入預熱冒煙的電鍋蒸熟燜透再放涼切塊。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "核桃咖啡馬拉糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25766266"
  },
  {
    "id": "d2-97",
    "tier": 2,
    "num": 115,
    "name": "味噌照燒雞腿排",
    "analysis": "去骨雞腿排皮朝下以中小火慢煎逼油至金黃、翻面煎至半熟取出靜置；原鍋留少許雞油炒香蒜頭並煮滾味噌、醬油、味醂與米酒醬汁，再將雞腿回鍋中小火收汁裹味至熟透。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "味噌照燒雞腿排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26302298"
  },
  {
    "id": "d2-98",
    "tier": 2,
    "num": 116,
    "name": "蘆筍拉麵",
    "analysis": "蘆筍削去粗皮切段後沸水加鹽汆燙冰鎮，腰果切碎與芝麻醬、美乃滋、烏醋及醬油拌勻成醬；拉麵以點水法煮熟過冷開水拌油，再與燙熟紅蘿蔔、玉米及醬汁拌勻搭配蘆筍擺盤。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蘆筍拉麵 by Frances Huang",
    "recipeUrl": "https://icook.tw/recipes/490928"
  },
  {
    "id": "d2-99",
    "tier": 2,
    "num": 117,
    "name": "蔥燒豆腐",
    "analysis": "板豆腐切厚片吸乾水分後煎至兩面金黃取出；原鍋煸香蔥白、洋蔥絲、胡蘿蔔片與蒜片，嗆入台式醬油與醬油膏加水，放回豆腐加蓋煨煮入味，最後下蔥綠並淋太白粉水勾薄芡收汁。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥燒豆腐 by Bosh",
    "recipeUrl": "https://icook.tw/recipes/497187"
  },
  {
    "id": "lazy-63",
    "tier": 2,
    "num": 118,
    "name": "滷牛腱（電鍋懶人版）",
    "isLazy": true,
    "analysis": "牛腱戳洞後以醬油、花雕酒、味醂、黑糖與滷包冷藏醃漬一夜，隔日與水煮蛋、胡蘿蔔、豆乾入電鍋外鍋加 4 杯水燉燜至軟透；趁隙切細蔥花與洋蔥丁拌成蔥鹽醬，牛腱放涼逆紋切薄片佐醬享用。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滷牛腱（先醃後滷） by Bosh",
    "recipeUrl": "https://icook.tw/recipes/493127"
  },
  {
    "id": "d2-100",
    "tier": 2,
    "num": 119,
    "name": "烤雞腿麻醬麵",
    "analysis": "去骨雞腿排劃刀斷筋後以醃料、蒜末與醬油冷藏醃漬，架網以烤箱 200°C 雙面烘烤熟透切塊；同步煮熟陽春麵拌入麻醬與醬汁，再搭配汆燙時蔬與現煎荷包蛋擺盤上桌。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "蒸燉": 1,
      "炸烤": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "烤雞腿麻醬麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26999598"
  },
  {
    "id": "d2-101",
    "tier": 2,
    "num": 120,
    "name": "台式涼麵",
    "analysis": "細麵煮熟沖涼瀝乾並拌少許油防沾，小黃瓜、紅蘿蔔切絲，雞蛋小火煎成薄蛋皮切絲；再以熱水分次澥開花生醬與芝麻醬避免油水分離，加入醬油、蒜泥、糖、醋與香油拌勻淋麵享用。",
    "reqs": {
      "刀工": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式涼麵 by 微微安的法國餐桌日常",
    "recipeUrl": "https://icook.tw/recipes/491263"
  },
  {
    "id": "d2-102",
    "tier": 2,
    "num": 121,
    "name": "酸菜炒肉燥",
    "analysis": "冷鍋不放油以中小火煸炒豬絞肉至水分收乾並逼出豬油，原鍋爆香蒜末與薑末，沿鍋邊嗆入醬油、蠔油與冰糖炒香；再加入酸菜與辣椒翻炒，倒入清水加蓋燜煮 5 分鐘後開蓋收汁至油亮。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白飯小偷！義美酸菜炒肉燥｜無酒無味精，酸香爽脆超下飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26845106"
  },
  {
    "id": "lazy-65",
    "tier": 2,
    "num": 122,
    "name": "柚香糖醋肉（免油炸懶人版）",
    "isLazy": true,
    "analysis": "去骨雞腿切塊以鹽、胡椒、米酒與薑泥抓醃，裹地瓜粉靜置反潮後以平底鍋免油炸煎至兩面金黃；再將現成柚子醋醬汁加糖煮滾，投入雞塊與青紅甜椒快速拌勻起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香糖醋肉》糖醋肉好不好吃靈魂就在醬汁裡 by 小田太太の玩樂廚房",
    "recipeUrl": "https://icook.tw/recipes/496640"
  },
  {
    "id": "d2-103",
    "tier": 2,
    "num": 123,
    "name": "芋頭米粉湯",
    "analysis": "雞骨汆燙去血水後另起水熬煮底湯，乾香菇與炊米粉分別泡發備用；鍋中將芋頭塊煎炒至表面變色，同鍋爆香紅蔥頭、蝦皮與香菇後沖入雞骨湯燉煮，依序放入高麗菜、調味料與米粉煮熟，起鍋撒上芹菜。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "芋頭米粉湯 by Helen（海倫小姐）",
    "recipeUrl": "https://icook.tw/recipes/497315"
  },
  {
    "id": "d2-104",
    "tier": 2,
    "num": 124,
    "name": "照燒巴沙魚",
    "analysis": "巴沙魚片吸乾水分對半切，以薑片、蒜片、醬油、米酒、蠔油與糖醃漬 20 分鐘；少油起鍋將魚片兩面各煎約 3 分鐘定型，再倒入醬汁收濃裹味並撒白芝麻。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "照燒巴沙魚 by 陽光草莓就愛滷蛋",
    "recipeUrl": "https://icook.tw/recipes/492059"
  },
  {
    "id": "d2-105",
    "tier": 2,
    "num": 125,
    "name": "紅蘿蔔馬鈴薯排骨粥",
    "analysis": "排骨洗淨汆燙後沖冷水瀝乾，紅蘿蔔與馬鈴薯去皮切滾刀塊；大鍋放入洗淨生米、排骨與紅蘿蔔加足量水慢火熬煮，待米粒將熟時再投入馬鈴薯續熬至鬆軟濃稠，最後加鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "紅蘿蔔🥕馬鈴薯🥔排骨粥\n健康粥品 by 史迪奇廚房",
    "recipeUrl": "https://icook.tw/recipes/201256"
  },
  {
    "id": "d2-106",
    "tier": 2,
    "num": 126,
    "name": "雞肉豆腐餅",
    "analysis": "將雞胸肉剁成細泥，依序加入豆腐、玉米粉與低筋麵粉拌勻成團；手沾水捏塑成小塊餅狀後下鍋半煎炸至兩面金黃熟透，起鍋佐蜂蜜芥末醬享用。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "雞肉豆腐餅 by 品高佐料風味館",
    "recipeUrl": "https://icook.tw/recipes/494792"
  },
  {
    "id": "d2-107",
    "tier": 2,
    "num": 127,
    "name": "泰式涼拌水餃",
    "analysis": "紫白洋蔥切絲泡冰水去嗆、小黃瓜去籽切絲加鹽殺青擠水，並將水餃以滾水煮熟；另以溫熱水化開花生醬，拌入檸檬汁、魚露、蒜末與辣椒末成泰式醬汁，淋於水餃與蔬菜絲上再撒花生碎。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "泰式涼拌水餃 by 廚房R&H",
    "recipeUrl": "https://icook.tw/recipes/493457"
  },
  {
    "id": "d2-108",
    "tier": 2,
    "num": 128,
    "name": "大阪燒",
    "analysis": "胡蘿蔔切絲、高麗菜切小塊，與低筋麵粉、高湯及雞蛋拌勻成麵糊；冷鍋下油塑成圓餅並鋪上豬肉片，小火加蓋燜煎後整片翻面煎至豬肉微焦，最後塗抹醬油膏、番茄醬、美乃滋並撒柴魚片。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【日式料理】大阪燒 by 原汁圓胃Lin",
    "recipeUrl": "https://icook.tw/recipes/393729"
  },
  {
    "id": "d2-109",
    "tier": 2,
    "num": 129,
    "name": "三杯雞",
    "analysis": "先以少油將雞肉煎至雙面金黃並逼出雞油後盛起；原鍋留雞油再加入麻油煸香薑片與蒜頭，將雞肉與辣椒回鍋以醬油和糖拌炒收香，起鍋前投入九層塔快速翻炒即可。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香噴噴熱炒 三杯雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25192908"
  },
  {
    "id": "lazy-68",
    "tier": 2,
    "num": 130,
    "name": "炒滷味（懶人簡化版）",
    "isLazy": true,
    "analysis": "素雞、米血與貢丸切塊，先爆香蔥蒜辣椒並熗入醬油拌炒上色，再加八角、桂皮等香料與醬料小火兩段燜煮收汁，以快炒速成取代長時老滷。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "簡易炒滷味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26367888"
  },
  {
    "id": "d2-110",
    "tier": 2,
    "num": 131,
    "name": "大白菜米粉湯",
    "analysis": "豬五花汆燙切片並泡發乾香菇與干貝，爆香蝦米、油蔥酥與五花肉後加入白菜、白蘿蔔、雜菇及雞架小火慢燉，最後投入泡軟粗米粉續煮並燜泡吸湯。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "大白菜米粉湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26616013"
  },
  {
    "id": "d2-111",
    "tier": 2,
    "num": 132,
    "name": "黑糖薑汁南瓜圓",
    "analysis": "去皮南瓜蒸熟瀝乾壓泥拌糖，趁微溫分次揉入木薯粉成光滑不黏手粉糰並搓條切塊滾粉，水煮至浮起後搭配黑糖薑茶湯底享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "黑糖薑汁南瓜圓 by 呷飯卡要緊",
    "recipeUrl": "https://icook.tw/recipes/496965"
  },
  {
    "id": "d2-112",
    "tier": 2,
    "num": 133,
    "name": "紅酒燉豬肉",
    "analysis": "梅花肉切大塊並將洋蔥、紅蘿蔔、西洋芹、洋菇、節瓜與小番茄分切備用，搭配紅酒、巴薩米克醋、月桂葉與胡椒小火慢燉至肉質軟嫩入味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "紅酒燉豬肉 by 陳雅倫",
    "recipeUrl": "https://icook.tw/recipes/491568"
  },
  {
    "id": "d2-113",
    "tier": 2,
    "num": 134,
    "name": "台式炒麵",
    "analysis": "肉絲抓醃、紅蘿蔔與高麗菜切絲，依序炒出蛋酥與八分熟配料，另將白麵條煮至八分熟後，以蔥白煸香蔥油加醬油與烏醋煮滾煨麵收汁，最後拌回配料。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式炒麵 by 菲嚐時光",
    "recipeUrl": "https://icook.tw/recipes/494880"
  },
  {
    "id": "d2-114",
    "tier": 2,
    "num": 135,
    "name": "破布子炒水蓮",
    "analysis": "熱鍋以小火爆香蒜末並略炒紅蘿蔔絲，再下水蓮大火快炒保脆，加入破布子與醬油調味，起鍋前於鍋邊嗆入米酒翻勻。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "破布子炒水蓮｜清脆爽口的台式家常熱炒 by 豆油伯",
    "recipeUrl": "https://icook.tw/recipes/487664"
  },
  {
    "id": "d2-115",
    "tier": 2,
    "num": 136,
    "name": "客家油燜筍",
    "analysis": "桂竹筍縱向撕條切段，梅乾菜泡發洗淨擠乾切段，以熱油爆香蒜瓣並翻炒筍條與梅乾菜，加入蠔油、醬油與雞骨高湯煮滾後轉小火加蓋燜煮入味。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "客家油燜筍 by 滿女餐桌",
    "recipeUrl": "https://icook.tw/recipes/481880"
  },
  {
    "id": "d2-116",
    "tier": 2,
    "num": 137,
    "name": "蔥爆偽臘肉",
    "analysis": "新鮮三層肉薄片抹鹽與黑胡椒粒略醃後，不另加油乾煎至兩面金黃逼油再切適口大小，投入洋蔥條與蔥段拌炒吸油，最後加醬油與紅椒粉增香上色。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "年菜募集-熱炒僞蔥爆臘肉 by ching",
    "recipeUrl": "https://icook.tw/recipes/487336"
  },
  {
    "id": "d2-117",
    "tier": 2,
    "num": 138,
    "name": "塔香炒蛤蠣杏鮑菇",
    "analysis": "蛤蠣吐沙洗淨、杏鮑菇切塊，先將杏鮑菇炒至焦香出味盛出，再爆香蒜頭以米酒大火炒開蛤蠣並逐一夾出保嫩，最後合鍋轉小火拌入九層塔蒜香調味與蔥段。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "\\\\熱炒風-塔香炒蛤蠣杏鮑菇// by 小榯廚房",
    "recipeUrl": "https://icook.tw/recipes/476681"
  },
  {
    "id": "d2-118",
    "tier": 2,
    "num": 139,
    "name": "煎豆腐雞肉排",
    "analysis": "將蔥、蒜、洋蔥切碎並壓碎豆腐，與雞絞肉、雞蛋、醬油、香油、米酒及辣椒胡椒拌勻，取適量肉泥入平底鍋壓平，中小火兩面慢煎至金黃熟透。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "煎豆腐雞肉排 by 米仔在德國的家常菜",
    "recipeUrl": "https://icook.tw/recipes/495760"
  },
  {
    "id": "d2-119",
    "tier": 2,
    "num": 140,
    "name": "青龍椒炒豬五花",
    "analysis": "豬五花切塊先以中火煎至表面金黃逼出油脂，再炒香蔭豆豉並沿鍋邊嗆入紹興酒，接著下青龍椒切片大火快炒保脆，拌入醬油膏收勻起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "青龍椒炒豬五花（一鍋炒到底） by 角落媽媽的家常餐桌",
    "recipeUrl": "https://icook.tw/recipes/496866"
  },
  {
    "id": "d2-120",
    "tier": 2,
    "num": 141,
    "name": "椒麻雞肉捲餅",
    "analysis": "去骨雞腿排以青花椒油、醬油與胡椒粉醃漬，乾鍋烘熱墨西哥餅皮後將雞腿排小火煎至皮脆熟透切條，夾入生菜、番茄並淋上青花椒檸檬沙拉醬捲起。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "椒麻雞肉捲餅【李錦記勁麻青花椒油】 by 李錦記",
    "recipeUrl": "https://icook.tw/recipes/495308"
  },
  {
    "id": "d2-121",
    "tier": 2,
    "num": 142,
    "name": "塔香大腸炒小腸",
    "analysis": "珍珠香腸先以小火煎熟對半切、糯米腸切片，爆香蒜瓣後下雙腸翻炒，淋入醬油膏、米酒與糖調成的醬汁大火收勻，起鍋前拌入九層塔提香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "塔香大腸炒小腸 by 台畜 T-HAM Kitchen",
    "recipeUrl": "https://icook.tw/recipes/484897"
  },
  {
    "id": "d2-122",
    "tier": 2,
    "num": 143,
    "name": "蔥薑蒸雞肉捲",
    "analysis": "去骨雞腿排先斷筋抹鹽後捲成圓筒狀並以鋁箔紙包緊，入蒸籠蒸熟並保留釋出的雞汁，再將雞汁與蔥末、薑末、胡椒炒香後淋於切片雞肉捲上。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "雞肉卷 by Jn",
    "recipeUrl": "https://icook.tw/recipes/491804"
  },
  {
    "id": "d2-123",
    "tier": 2,
    "num": 144,
    "name": "金沙豆腐",
    "analysis": "雞蛋豆腐切塊徹底吸乾水分後以文火慢煎至六面金黃，另將鹹蛋黃碎炒至起細密泡沫並加入適量蛋白爆香，再倒回豆腐輕推裹勻金沙，起鍋前撒上蔥花。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "金沙豆腐-家常菜 by 大古鑄鐵",
    "recipeUrl": "https://icook.tw/recipes/494672"
  },
  {
    "id": "d2-124",
    "tier": 2,
    "num": 145,
    "name": "骰子牛丼飯",
    "analysis": "板腱牛肉切塊以米酒與黑胡椒略醃，煎至六面金黃後靜置醒肉，原鍋續煎雞蛋並以黑胡椒醬、醬油與味醂炒軟洋蔥絲，最後將牛肉回鍋快炒裹醬鋪於白飯上。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "骰子牛丼飯 by 連翊廷",
    "recipeUrl": "https://icook.tw/recipes/488841"
  },
  {
    "id": "d2-125",
    "tier": 2,
    "num": 146,
    "name": "三杯風鮮菇南瓜菠菜炊飯",
    "analysis": "生米浸泡瀝乾，以麻油小火乾煸薑片至捲邊後炒香蒜辣與鮮菇，再下生米炒勻裹油並加入南瓜、醬油、糖、紹興酒與水煮滾，轉小火燜煮及關火燜熟，最後拌入菠菜與羅勒葉。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "三杯風鮮菇南瓜菠菜炊飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26578277"
  },
  {
    "id": "d2-126",
    "tier": 2,
    "num": 147,
    "name": "韓式南瓜燉豬肋排",
    "analysis": "豬肋排以韓式辣椒醬、醬油、紅糖與米酒冷藏醃漬一晚，鍋內依序鋪入南瓜、白菜與高麗菜並加少量水，放上豬肋排以小火疊煮，中途淋回醬汁翻面燜燉至熟透入味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式南瓜燉豬肋獨享餐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26924911"
  },
  {
    "id": "d2-127",
    "tier": 2,
    "num": 148,
    "name": "乾煸肉末四季豆",
    "analysis": "四季豆挑去粗絲折段，豬絞肉抓醃備用；先以中火少油反覆翻煸四季豆至表皮起皺盛出，再於原鍋將絞肉煸至乾香並爆香蒜辣，最後倒回四季豆合炒入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "乾煸肉末四季豆 by Joyce小廚房",
    "recipeUrl": "https://icook.tw/recipes/483110"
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
    "id": "d3-11",
    "tier": 3,
    "num": 13,
    "name": "橙香伯爵歐式麵包",
    "analysis": "先將波蘭液種室溫發酵再冷藏隔夜，與水合主麵糰拌入伯爵茶粉與糖漬橙皮揉至拉出薄膜，經兩次發酵、折疊整形與表面割紋後入爐烘烤並中途調頭上色。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "橙香伯爵歐式麵包 by Iris玩轉廚房",
    "recipeUrl": "https://icook.tw/recipes/486685"
  },
  {
    "id": "d3-12",
    "tier": 3,
    "num": 14,
    "name": "日式炸天婦羅拼盤",
    "analysis": "將去殼蝦仁與櫛瓜、雙色地瓜及香菇切塊備妥，以全蛋、冰塊氣泡水與低筋麵粉拌成低溫麵糊，測準油溫後裹漿分批炸至金黃酥脆並徹底瀝油。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "炸烤": 3
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式炸天婦羅拼盤 by Mandy隨心食光",
    "recipeUrl": "https://icook.tw/recipes/452148"
  },
  {
    "id": "d3-13",
    "tier": 3,
    "num": 15,
    "name": "鹽可頌",
    "analysis": "將高筋與全麥麵粉、牛奶及酵母等揉至完全擴展薄膜並控管終溫，經基礎發酵、分割鬆弛後搓成水滴狀擀長捲入有鹽奶油塊，二次發酵至兩倍大再以高溫烘烤至底酥表金黃。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鹽可頌 by 漫漫時光",
    "recipeUrl": "https://icook.tw/recipes/491577"
  },
  {
    "id": "d3-14",
    "tier": 3,
    "num": 16,
    "name": "無錫排骨",
    "analysis": "將豬肋排浸洗醃漬並汆燙吸乾，分批乾煎上色並撇去多餘油脂，再炒香蔥薑蒜與八角桂皮，以紹酒、醬油、黑醋、紅麴及冰糖沖熱水小火慢燉九十分鐘後大火收汁，襯燙熟青江菜上桌。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 3,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "江浙／魯豫",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "無錫排骨-紅油赤醬功夫菜 by Tahini",
    "recipeUrl": "https://icook.tw/recipes/283666"
  },
  {
    "id": "d3-15",
    "tier": 3,
    "num": 17,
    "name": "蔬菜天婦羅拼盤",
    "analysis": "將茄子、杏鮑菇與栗子地瓜切薄片並瀝乾金針菇，先拍一層乾麵粉再裹以脆酥粉加冷水、油與鹽糖調成的粉漿，以 180°C 初炸定型撈出，再轉大火升溫回炸二十至三十秒搶酥逼油。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "炸烤": 3,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蔬菜天婦羅拼盤",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25163417"
  },
  {
    "id": "d3-16",
    "tier": 3,
    "num": 18,
    "name": "紙袋小熊造型麵包",
    "analysis": "以溫牛奶融化酵母拌入高筋麵粉與軟化奶油，手揉至光滑並完成一次發酵；排氣分割後精準秤重塑形出小熊臉部、耳朵與雙手，經鬆弛與二次發酵後採分段上下火烤熟，放涼以融化巧克力繪製表情。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紙袋小熊麵包手工版【vici的懶人廚房】",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2088035"
  },
  {
    "id": "d3-17",
    "tier": 3,
    "num": 19,
    "name": "火腿起司麵包",
    "analysis": "將高筋麵粉、酵母與牛奶揉成糰後加入軟化奶油攪打出薄膜，經 90 分鐘一次發酵後分割鬆弛；桿平包入火腿與起司片捏緊，表面噴水沾帕瑪森起司粉割線並二次發酵，以 180°C 烘烤 15 分鐘。",
    "reqs": {
      "火候": 1,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "火腿起司麵包 by 開心做烘培✨",
    "recipeUrl": "https://icook.tw/recipes/489036"
  },
  {
    "id": "d3-18",
    "tier": 3,
    "num": 20,
    "name": "全麥番茄佛卡夏",
    "analysis": "將全麥或高筋麵粉與高比例溫酵母水拌成黏稠麵糰，每隔 30 分鐘濕手翻折建立筋性並冷藏低溫發酵 24 小時；回溫推平後進行二次發酵，表面戳洞淋橄欖油並鋪上手撕牛番茄與綠橄欖，以 230°C 烘烤約 25 分鐘至金黃熟透。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "阿嬤的爆茄佛卡夏（全麥麵粉低溫發酵） by KOKO好食光",
    "recipeUrl": "https://icook.tw/recipes/489785"
  },
  {
    "id": "d3-19",
    "tier": 3,
    "num": 21,
    "name": "燙麵白吐司",
    "analysis": "粉類過篩後以 80 至 90°C 熱水燙麵成絮，拌入酵母、冷牛奶與軟化奶油揉成糰並進行一次發酵；經排氣、兩次桿捲與鬆弛後入吐司盒二次發酵至八九分滿，加蓋以 180°C 烘烤約 30 分鐘出爐放涼。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "燙麵白吐司 by Even's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/493810"
  },
  {
    "id": "d3-20",
    "tier": 3,
    "num": 22,
    "name": "歐式麵包",
    "analysis": "高筋麵粉與高比例清水先經水解，拌入酵母與鹽後分次拉伸折疊建立筋性並完成發酵；整形拉出表面張力、割紋，再入高溫預熱烤箱烘烤至外脆內孔洞分明。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "歐式麵包 by 208-07-張祐綺",
    "recipeUrl": "https://icook.tw/recipes/487951"
  },
  {
    "id": "d3-21",
    "tier": 3,
    "num": 23,
    "name": "牛奶全麥戚風蛋糕",
    "analysis": "分蛋後以牛奶、植物油、蛋黃與過篩全麥粉、奶粉拌成蛋黃糊，再將蛋白分次加糖打發至乾性發泡並輕手翻拌均勻；入8吋模以180°C烘烤45分鐘，出爐重震倒扣放涼。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "牛奶全麥戚風蛋糕 by 柯景堯",
    "recipeUrl": "https://icook.tw/recipes/497130"
  },
  {
    "id": "d3-22",
    "tier": 3,
    "num": 24,
    "name": "錫蘭紅茶生吐司（中種法）",
    "analysis": "以75～80°C熱鮮奶浸泡紅茶葉製作中種並發酵，再合入主麵糰揉出薄手套膜；經基發、分割二次擀捲入模發至八分滿後，以180～190°C加蓋烘烤至熟透脫模。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早午餐系列：錫蘭紅茶生吐司（中種法） by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/494117"
  },
  {
    "id": "d3-23",
    "tier": 3,
    "num": 25,
    "name": "日式天婦羅",
    "analysis": "將地瓜、茄子、秋葵與各式菇類切配後先拍乾粉，再裹上以冰水調製的低筋酥脆麵糊下鍋炸至金黃酥脆；另以醬油、糖、水與白蘿蔔泥煮滾成天婦羅沾醬搭配。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "炸烤": 3,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式天婦羅 by 李鈺清",
    "recipeUrl": "https://icook.tw/recipes/449185"
  },
  {
    "id": "d3-24",
    "tier": 3,
    "num": 26,
    "name": "港式菠蘿麵包",
    "analysis": "高筋麵粉加牛奶、雞蛋、酵母與奶油揉至光滑發酵，另以奶油、蛋黃、奶粉與麵粉拌成菠蘿酥皮；麵糰分割整形覆上酥皮刷蛋液二次發酵，入180°C烤箱烤至金黃酥脆。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "港式菠蘿麵包外酥內軟 by Ping品料理",
    "recipeUrl": "https://icook.tw/recipes/497094"
  },
  {
    "id": "d3-25",
    "tier": 3,
    "num": 27,
    "name": "全麥鮮奶吐司（中種法）",
    "analysis": "以高筋麵粉、鮮奶與酵母製作中種發酵後，合入全麥粉與主麵糰材料揉出薄手套膜；經基發、分割二次擀捲入模發至八分滿，以180～190°C加蓋烘烤熟透並重震脫模。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早午餐系列：全麥鮮奶吐司（中種法） by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/493524"
  },
  {
    "id": "d3-26",
    "tier": 3,
    "num": 28,
    "name": "紫地瓜手工麵包",
    "analysis": "酵母溶於水後與高筋麵粉、鹽拌勻，歷經兩小時基礎發酵及六次間隔翻面折疊並拌入紫地瓜；入爐前後噴水營造蒸氣，以 230°C 高溫烘烤 30 分鐘成脆皮麵包。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "手工麵包（高筋麵粉）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24462582"
  },
  {
    "id": "d3-27",
    "tier": 3,
    "num": 29,
    "name": "全麥優格吐司（中種法）",
    "analysis": "先將中種麵團發酵 1.5 小時，再剪小塊與主麵團揉至完全擴展薄膜並完成基本發酵；經分割滾圓、兩次擀捲鬆弛入模後發至八分滿，加蓋以 180–190°C 烘烤約 45 分鐘脫模。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早午餐系列：全麥優格吐司（中種法） by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/495173"
  },
  {
    "id": "d3-28",
    "tier": 3,
    "num": 30,
    "name": "免揉巧克力開心果小歐包",
    "analysis": "液體、酵母與可可堅果拌入高筋麵粉，經三輪拉疊折疊與冷藏低溫發酵過夜；取出排氣分割滾圓並整形成橄欖狀，二次發酵後撒粉劃線，以 200°C 噴水營造蒸氣烘烤並中途調頭上色。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免揉巧克力開心果小歐包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25208405"
  },
  {
    "id": "d3-29",
    "tier": 3,
    "num": 31,
    "name": "菠蘿奶酪吐司",
    "analysis": "將奶油奶酪、煉乳與高筋麵粉等材料揉成酵母麵團並發酵，同時拌製菠蘿酥皮備用；麵團分割三折擀捲入模發酵至七分滿後覆上酥皮片刷蛋液，以 180°C 烘烤約 30 分鐘並視上色加蓋鋁箔紙防焦。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "菠蘿奶酪吐司 by Ping品料理",
    "recipeUrl": "https://icook.tw/recipes/497357"
  },
  {
    "id": "d3-30",
    "tier": 3,
    "num": 32,
    "name": "日式天婦羅炸南瓜",
    "analysis": "貝貝南瓜洗淨去瓤切厚片，另以雞蛋、美乃滋、冰水與低筋麵粉調成偏稀天婦羅麵糊；裹糊後採初炸定型、升溫複炸搶酥的雙段油炸法炸至金黃酥脆，搭配柴魚醬油沾醬享用。",
    "reqs": {
      "刀工": 1,
      "火候": 3,
      "炸烤": 3,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式天婦羅炸南瓜 by 灶頭鑊尾",
    "recipeUrl": "https://icook.tw/recipes/481231"
  },
  {
    "id": "d3-31",
    "tier": 3,
    "num": 33,
    "name": "免揉歐式麵包",
    "analysis": "高筋麵粉與高比例水分、酵母、鹽糖拌至無乾粉，室溫靜置翻拌後冷藏低溫發酵過夜；取出撒粉輕手收圓入鑄鐵鍋二次發酵並割線，以 230°C 先加蓋悶烤 20 分鐘再掀蓋續烤至外殼金黃酥脆。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "免揉歐式麵包 by 木子太太",
    "recipeUrl": "https://icook.tw/recipes/484064"
  },
  {
    "id": "d3-32",
    "tier": 3,
    "num": 34,
    "name": "黑麥雜糧亞麻籽歐式麵包",
    "analysis": "以法國麵包粉、全麥粉、亞麻籽與酵母分次加入黑麥汁揉成無油麵團，經控溫一發、排氣分割整形成橄欖狀與二次發酵後，表面劃刀撒粉並以 210°C 烘烤至均勻上色。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "黑麥雜糧亞麻籽歐式麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24186004"
  },
  {
    "id": "d3-33",
    "tier": 3,
    "num": 35,
    "name": "煉乳鮮奶吐司（中種法）",
    "analysis": "先揉製中種麵團室溫發酵 1.5 小時後剪塊，再與主麵團材料揉至粗膜並加奶油揉出完全擴展手套膜；經基本發酵、兩次桿捲鬆弛與入模發酵至八分滿，以 180–190°C 烘烤熟透後重摔脫模。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "調味": 1,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早午餐系列：煉乳鮮奶吐司（中種法） by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/492670"
  },
  {
    "id": "d3-34",
    "tier": 3,
    "num": 36,
    "name": "稻草煙燻鮟鱇魚",
    "analysis": "將鮟鱇魚肝以壓力鍋隔水蒸熟後反覆以紙巾壓擠逼出多餘油脂，魚肉與其他內臟亦洗淨蒸熟；再於蒸鍋底層鋪鋁箔、砂糖與稻草乾燒起煙，將魚肝與魚肉置於上層煙燻賦香至熟後放涼。",
    "reqs": {
      "備料": 3,
      "火候": 3,
      "蒸燉": 2,
      "炸烤": 3
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "稻草煙燻鮟鱇魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25467382"
  },
  {
    "id": "d3-35",
    "tier": 3,
    "num": 37,
    "name": "香蔥上海烤饅頭",
    "analysis": "以牛奶溶開酵母並與中筋麵粉、煉乳及奶油手揉至光滑，分割滾圓後桿長抹奶油包入鹽蔥捲起對切，底部塗奶油沾白糖與芝麻；室溫發酵至兩倍大後以 180°C 烘烤至底部香脆金黃。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "江浙／魯豫",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "｜烘焙｜上海烤饅頭x香蔥味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17254433"
  },
  {
    "id": "d3-36",
    "tier": 3,
    "num": 38,
    "name": "白切豬肚",
    "analysis": "整顆豬肚徹底洗淨並經沸水汆燙後再次刷洗去腥，加薑片、蔥段與料酒大火煮滾轉小火燜煮 80 至 90 分鐘至軟嫩；徹底放涼切薄片後，搭配以蒸魚豉油、醬油、香油、辣油與蔥蒜小米辣調成的蘸醬食用。",
    "reqs": {
      "刀工": 2,
      "備料": 3,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "白切豬肚 by HomelyBites家味小廚",
    "recipeUrl": "https://icook.tw/recipes/482967"
  },
  {
    "id": "d3-37",
    "tier": 3,
    "num": 39,
    "name": "海苔蔥鹽牛排包飯",
    "analysis": "高溫鑄鐵鍋將厚切紐約客牛排兩段式香煎並佐奶油、巴西里增香，確實兩次靜置回溫至五分熟斜切，善用餘溫炒香蔥蒜與時蔬，搭配海苔包飯享用。",
    "reqs": {
      "刀工": 2,
      "火候": 3,
      "煎炒": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "海苔蔥鹽牛排包飯 by LMW",
    "recipeUrl": "https://icook.tw/recipes/497365"
  },
  {
    "id": "d3-38",
    "tier": 3,
    "num": 40,
    "name": "宮保魚片",
    "analysis": "巴沙魚片以米酒、醬油與蠔油醃漬後拌蛋白，依序裹麵粉與地瓜粉油炸至金黃酥脆，再以蔥薑、洋蔥及乾辣椒大火爆香回鍋翻炒，起鍋前拌入花生米。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "煎炒": 3,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "宮保魚片/🌶️香酥多汁欲罷不能的扒飯菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24967164"
  },
  {
    "id": "d3-39",
    "tier": 3,
    "num": 41,
    "name": "鹹香帕馬森起司麵包",
    "analysis": "以高筋麵粉、鮮奶與酵母打成麵糰並完成初次發酵，排氣分割滾圓鬆弛後擀開包入起司片、噴水沾裹帕馬森起司粉劃刀，經二次發酵後以 190°C 烘烤上色。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鹹香帕馬森起司麵包 by Isa 媽媽的小廚房",
    "recipeUrl": "https://icook.tw/recipes/486597"
  },
  {
    "id": "d3-40",
    "tier": 3,
    "num": 42,
    "name": "免揉起司火腿小歐包",
    "analysis": "高筋麵粉、芝麻粉、鮮奶與酵母拌勻後，歷經三次拉摺建立筋性並冷藏低溫發酵過夜，分割滾圓包入火腿與起司片，沾裹帕馬森起司粉經二次發酵與割線後分階段烘烤。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免揉起司火腿小歐包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25245931"
  },
  {
    "id": "d3-41",
    "tier": 3,
    "num": 43,
    "name": "可頌麵包",
    "analysis": "將麵糰打勻冷藏鬆弛後包入整平奶油片，以壓麵機進行三次三折冷藏開酥，擀開裁切三角形捲成可頌，經控溫發酵後刷上蛋液入烤箱高溫烤至酥脆金黃。",
    "reqs": {
      "火候": 2,
      "炸烤": 3,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【可頌麵包】KNEADER丹麥起酥壓麵機 by KAWAYAMA川山企業(股)",
    "recipeUrl": "https://icook.tw/recipes/486183"
  },
  {
    "id": "d3-42",
    "tier": 3,
    "num": 44,
    "name": "日式天婦羅炸雞翅",
    "analysis": "二節雞翅以米酒、蒜粉、薑粉與鹽糖醃漬入味，另以雞蛋、美乃滋、冰水與低筋麵粉調成天婦羅麵糊，裹糊後先小火初炸熟透，再升溫複炸搶酥並撒上七味粉。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "炸烤": 3,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式天婦羅炸雞翅 by 灶頭鑊尾",
    "recipeUrl": "https://icook.tw/recipes/481230"
  },
  {
    "id": "d3-43",
    "tier": 3,
    "num": 45,
    "name": "蔥燒餅",
    "analysis": "將中筋麵粉、酵母、糖、鹽與油揉成麵糰醒發，擀成長方形鋪滿調味蔥花並上下三折成層次，表面刷糖水、撒芝麻切塊二次靜置發酵，最後以 210°C 烤箱烘烤至金黃酥香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥燒餅（大陸餅） by 安心廚房🤠",
    "recipeUrl": "https://icook.tw/recipes/472377"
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
