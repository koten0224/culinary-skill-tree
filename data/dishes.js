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
    "id": "lazy-79",
    "tier": 1,
    "num": 148,
    "name": "豉汁鳳爪（免油炸懶人版）",
    "isLazy": true,
    "analysis": "採用市售現成炸雞爪省去傳統油炸起泡工序，洗淨去趾甲切半後，拌入壓碎豆豉、蒜末、朝天椒、蠔油、醬油、紹興酒與糖冷藏醃漬隔夜，再大火蒸 30 分鐘即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "港式點心系列：豉汁鳳爪 by 煮  ·  家菜",
    "recipeUrl": "https://icook.tw/recipes/293237"
  },
  {
    "id": "lazy-80",
    "tier": 1,
    "num": 149,
    "name": "芋頭餅（免油炸懶人版）",
    "isLazy": true,
    "analysis": "芋頭戴手套削皮切塊，以電鍋外鍋兩杯水蒸熟，趁熱拌入白砂糖與鮮奶壓成綿密芋泥，直接夾入奇福餅乾省去傳統掛糊油炸工序。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "迷你版 - 芋頭餅 (免油炸) by 廖尹嬋",
    "recipeUrl": "https://icook.tw/recipes/484569"
  },
  {
    "id": "d1-93",
    "tier": 1,
    "num": 150,
    "name": "楊枝甘露",
    "analysis": "西米滾水煮 15 分鐘後離火燜 10 分鐘並沖涼瀝乾，芒果分別切丁與打泥並備妥柚肉；糖水拌入椰漿與奶水調勻，加入配料冷藏即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【港式甜點】楊枝甘露 by Mrs P's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/462725"
  },
  {
    "id": "d1-94",
    "tier": 1,
    "num": 151,
    "name": "香鬆涼拌小松菜",
    "analysis": "小松菜洗淨切段，於加鹽與油的滾水中先燙菜梗再燙菜葉至翠綠撈起瀝乾，淋上醬油、素蠔油、味醂與香油調成的醬汁，撒上鰹魚海苔香鬆即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香鬆涼拌小松菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26791352"
  },
  {
    "id": "d1-95",
    "tier": 1,
    "num": 152,
    "name": "杏鮑菇炒牛肉",
    "analysis": "杏鮑菇鋪於鍋底並放上菲力牛肉條加熱，待菇出水且牛肉變色時撒上黑胡椒，炒至牛肉約九分熟快速拌勻，起鍋撒烤蒜片提香。",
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
    "recipeTitle": "杏鮑菇炒牛肉 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/495657"
  },
  {
    "id": "d1-96",
    "tier": 1,
    "num": 153,
    "name": "貝里斯辣醬炒青椒牛肉",
    "analysis": "青椒去籽切塊、洋蔥切絲，先以橄欖油炒軟洋蔥並下牛肉片炒至變色，倒入甜辣醬、蠔油、米酒與水煮沸，最後下青椒拌炒斷生並以黑胡椒與鹽調味。",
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
    "recipeTitle": "貝里斯辣醬炒青椒牛肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26429183"
  },
  {
    "id": "d1-97",
    "tier": 1,
    "num": 154,
    "name": "豬排蛋總匯三明治",
    "analysis": "雞蛋冷水下鍋煮熟沖涼剝殼，豬前腿肉片以薑蒜泥、蠔油與味醂略醃；平底鍋依序煎香吐司與醃豬肉片，再與小黃瓜、對切水煮蛋層疊夾餡，插籤對切完成。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "豬排蛋總匯三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26833818"
  },
  {
    "id": "d1-98",
    "tier": 1,
    "num": 155,
    "name": "豬五花熱炒小黃瓜",
    "analysis": "豬五花以燒肉醬醃漬 10 分鐘，起鍋爆香洋蔥後煎熟五花肉，起鍋前再下小黃瓜快速拌炒以保留爽脆解膩口感。",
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
    "recipeTitle": "豬五花熱炒小黃瓜 by Mabel",
    "recipeUrl": "https://icook.tw/recipes/496246"
  },
  {
    "id": "d1-99",
    "tier": 1,
    "num": 156,
    "name": "居酒屋風脆小黃瓜",
    "analysis": "小黃瓜去頭尾切段，以刀面用力拍裂幫助入味，最後加入辣油與高湯粉拌勻即成爽脆開胃小菜。",
    "reqs": {
      "刀工": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "居酒屋風脆小黃瓜 by 陽光草莓就愛滷蛋",
    "recipeUrl": "https://icook.tw/recipes/439894"
  },
  {
    "id": "lazy-83",
    "tier": 1,
    "num": 157,
    "name": "清蒸醬燒鱸魚（電鍋懶人版）",
    "isLazy": true,
    "analysis": "以滾水直接澆燙鱸魚片魚皮去腥，均勻裹上醬油、糖、鹽與薑泥調成的醬汁，鋪上蔥段、毛豆與玉米筍後以電鍋外鍋一杯水蒸熟即成。",
    "reqs": {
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
    "recipeTitle": "清蒸醬燒鱸魚佐蔬果（幼兒可食）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24758735"
  },
  {
    "id": "d1-100",
    "tier": 1,
    "num": 158,
    "name": "牛肉壽喜燒烏龍麵",
    "analysis": "牛肉先煎至半熟盛起，原鍋以牛油炒香高麗菜絲，加入烏龍麵及一比一的壽喜燒醬汁與水加蓋燜煮吸汁，再回鍋牛肉、淋蛋液與蔥花略燜至滑嫩熟度。",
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
    "recipeTitle": "牛肉壽喜燒烏龍麵 by Mabel",
    "recipeUrl": "https://icook.tw/recipes/488949"
  },
  {
    "id": "lazy-84",
    "tier": 1,
    "num": 159,
    "name": "清蒸鱸魚（電鍋懶人版）",
    "isLazy": true,
    "parentName": "清蒸鮮魚（鱸魚）",
    "analysis": "鱸魚清除血水並劃斜刀抹鹽，以現擠蔥薑米酒水塗抹去腥，擺盤鋪蔥薑淋上醬油、糖與麻油調汁，以電鍋或加蓋鍋具簡化蒸燜至熟。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "簡易清蒸鱸魚 (免蒸籠)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24697235"
  },
  {
    "id": "lazy-85",
    "tier": 1,
    "num": 160,
    "name": "燕麥奶玉米濃湯麵（懶人簡化版）",
    "isLazy": true,
    "analysis": "洋蔥切絲以中小火炒軟，倒入水、燕麥奶與市售玉米濃湯粉煮滾省去炒麵糊與熬湯工序，續煮蒸煮麵 3 分鐘後畫圈淋入蛋液靜置成雲朵蛋花，撒胡椒鹽即可。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "康寶濃湯麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26316452"
  },
  {
    "id": "d1-101",
    "tier": 1,
    "num": 161,
    "name": "XO醬炒港式蘿蔔糕",
    "analysis": "先將雞蛋炒熟盛起，港式蘿蔔糕切塊煎至表面微焦恰恰，再加入蒜末、紅蘿蔔片、XO 干貝醬與鵝油辣椒醬拌炒均勻，最後回鍋炒蛋與蔥末翻勻起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "XO干貝醬·鵝油辣椒醬· 炒港式蘿蔔糕 by 靖潔的日常烹調😋",
    "recipeUrl": "https://icook.tw/recipes/493738"
  },
  {
    "id": "d1-102",
    "tier": 1,
    "num": 162,
    "name": "壽喜燒肉豆腐",
    "analysis": "將豆腐、洋蔥與甜醬油、糖及水同鍋煮滾至洋蔥軟化，再於鍋中放入梅花肉片煮熟，盛盤撒上白芝麻即可。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "壽喜燒肉豆腐（家常版） by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/495635"
  },
  {
    "id": "lazy-86",
    "tier": 1,
    "num": 163,
    "name": "白木耳桂圓紅棗甜湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "乾白木耳泡軟切除硬蒂撕小朵，紅棗洗淨劃刀後與枸杞、龍眼乾加水入電鍋，外鍋一杯水煮至跳起續燜 10 分鐘釋放膠質，最後拌融冰糖即成。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白木耳桂圓紅棗甜湯（電鍋料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26168383"
  },
  {
    "id": "d1-103",
    "tier": 1,
    "num": 164,
    "name": "韓式涼拌豆芽",
    "analysis": "黃豆芽以鹽水煮 5 至 7 分鐘至熟透後撈起迅速冷卻並充分瀝乾，再拌入蒜末、蔥花、韓式粗辣椒粉、芝麻油、醬油、米醋、糖與鹽，最後撒上熟白芝麻即可。",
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
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式涼拌豆芽 by 117級410107餐1班.陳書姸",
    "recipeUrl": "https://icook.tw/recipes/495838"
  },
  {
    "id": "lazy-87",
    "tier": 1,
    "num": 165,
    "name": "豬肉雪白菇湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "雪白菇切除根部，將豬梅花肉片捲起後與雪白菇同入內鍋，倒入水與市售豬骨上湯，直接以電鍋燉煮至熟即可享用。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "[電鍋] 豬豬菇嚕菇嚕湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26558534"
  },
  {
    "id": "lazy-88",
    "tier": 1,
    "num": 166,
    "name": "芒果棉花糖奶酪布丁（免烤箱簡化版）",
    "isLazy": true,
    "analysis": "以棉花糖取代吉利丁與蛋液，與牛奶以中小火邊攪拌慢煮至融化不煮滾，過篩裝杯冷藏 2 小時凝固成型，最後鋪上新鮮芒果丁即可。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "棉花糖奶酪布丁 佐芒果",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/12715406"
  },
  {
    "id": "d1-104",
    "tier": 1,
    "num": 167,
    "name": "明太子馬鈴薯炒水餃",
    "analysis": "馬鈴薯去皮切丁水煮，第 8 分鐘同鍋加入冷凍水餃續煮 7 分鐘後撈起切半；另起油鍋爆香蒜片並炒勻現成明太子醬，倒入馬鈴薯與水餃拌炒，起鍋前加九層塔提香。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "明太子馬鈴薯炒水餃 by 潔西卡的家常美味",
    "recipeUrl": "https://icook.tw/recipes/493406"
  },
  {
    "id": "lazy-89",
    "tier": 1,
    "num": 168,
    "name": "酒香梅乾菜控肉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "梅乾菜漂洗去沙與多餘鹽分，五花肉切厚條以米酒醃漬後雙面煎至金黃；於蒸碗中交錯鋪疊梅乾菜與五花肉，倒入米酒、醬油、醬油膏、冰糖與水，以電鍋外鍋三杯水蒸燉至軟爛入味。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "酒香梅乾菜控肉／電鍋料理 by BKT愛料理",
    "recipeUrl": "https://icook.tw/recipes/489276"
  },
  {
    "id": "d1-105",
    "tier": 1,
    "num": 169,
    "name": "韓式櫛瓜煎餅",
    "analysis": "綠、黃櫛瓜洗淨切約 1 公分厚片，依序薄沾麵粉與蛋液後下鍋煎至兩面金黃熟軟，起鍋撒上適量鹽與胡椒粉即可享用。",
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
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "[韓式櫛瓜煎餅]韓式料理家常菜 by 朱麗安廚房",
    "recipeUrl": "https://icook.tw/recipes/430116"
  },
  {
    "id": "lazy-90",
    "tier": 1,
    "num": 170,
    "name": "清蒸豆腐鱸魚（電鍋懶人版）",
    "isLazy": true,
    "parentName": "清蒸鮮魚（鱸魚）",
    "analysis": "板豆腐切塊鋪底，鱸魚抹鹽靜置並於魚腹塞入蔥段與薑片去腥，置於豆腐上淋米酒後，以電鍋外鍋一碗水蒸至跳起即完成。",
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
    "recipeTitle": "【清蒸】鱸魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26314912"
  },
  {
    "id": "d1-106",
    "tier": 1,
    "num": 171,
    "name": "美乃滋鹽昆布炒飯",
    "analysis": "將美乃滋、鹽昆布與蒜泥下鍋加熱融出油脂並略補橄欖油，倒入隔夜冷飯與雞蛋拌炒至均勻鬆散，最後撒入蔥花翻勻起鍋。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "美乃滋鹽昆布炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26563025"
  },
  {
    "id": "d1-107",
    "tier": 1,
    "num": 172,
    "name": "古味餛飩麵",
    "analysis": "滾水依序煮熟細扁麵條與冷凍菜肉餛飩，途中另起鍋煎薄蛋皮切絲；碗底鋪入撕碎紫菜、蝦皮、柴魚粉、鹽與白胡椒，以熱煮麵水沖開湯底並放上麵條、餛飩與蛋絲即成。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "古味餛飩麵／統一好勁道千羽拉麵 by 潔西卡的家常美味",
    "recipeUrl": "https://icook.tw/recipes/489844"
  },
  {
    "id": "d1-108",
    "tier": 1,
    "num": 173,
    "name": "鹽昆布魩仔魚炒玉米",
    "analysis": "魩仔魚先不加油與米酒乾炒去腥收水，再放入玉米粒、鹽昆布、醬油與味醂拌炒均勻，起鍋前淋少許麻油並拌入柴魚香鬆，盛盤撒上蔥花即可。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鹽昆布魩仔魚炒玉米-家的日常",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26259732"
  },
  {
    "id": "lazy-91",
    "tier": 1,
    "num": 174,
    "name": "南瓜豆腐煲（懶人簡化版）",
    "isLazy": true,
    "analysis": "南瓜、豆腐與去骨雞腿肉切丁塊，以清水依序煮軟南瓜與豆腐後下雞腿肉轉小火煮熟，最後倒入市售玉米濃湯粉取代熬煮濃湯與勾芡工序，拌勻撒黑胡椒即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "南瓜豆腐煲 by Jalin  軒軒的美味料理",
    "recipeUrl": "https://icook.tw/recipes/488634"
  },
  {
    "id": "lazy-92",
    "tier": 1,
    "num": 175,
    "name": "彩虹燒賣（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將五花肉切小塊後與蛋白、調味料及半份蝦仁漿以調理機打成泥，再拌入餘下蝦仁漿、蔥花與香油冷藏定型，外層纏繞泡軟的彩虹麵條並以電鍋蒸十五分鐘即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "粵菜／閩菜",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "彩虹燒賣",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26636714"
  },
  {
    "id": "lazy-93",
    "tier": 1,
    "num": 176,
    "name": "高麗菜香菇雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將雞肉塊、高麗菜與切片香菇洗淨後依序鋪入電鍋內鍋，加水至八分滿並以鹽巴調味，以外鍋約一至一杯半水直接蒸燉至熟透。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "高麗菜香菇雞湯（電鍋料理） by 林千惠Janey",
    "recipeUrl": "https://icook.tw/recipes/493770"
  },
  {
    "id": "lazy-94",
    "tier": 1,
    "num": 177,
    "name": "玫瑰捲餅（微波懶人版）",
    "isLazy": true,
    "analysis": "將棉花糖與鮮奶微波加熱融化，拌入低筋麵粉調成滑順麵糊，倒入平底煎盤煎至兩面金黃熟透，可直接捲成甜捲餅或堆疊成簡易千層點心。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "玫瑰捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16940488"
  },
  {
    "id": "lazy-95",
    "tier": 1,
    "num": 178,
    "name": "鹹湯圓（電鍋懶人版）",
    "isLazy": true,
    "analysis": "先將滾水倒入電鍋內鍋並放入冷凍鹹湯圓輕拌防沾，外鍋加少量水蒸煮約三分鐘至湯圓浮起，最後以高湯塊、沙茶與香菜簡單調味即成。",
    "reqs": {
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
    "recipeTitle": "[電鍋] 冬至深夜的電鍋煮湯圓",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27024943"
  },
  {
    "id": "d1-109",
    "tier": 1,
    "num": 179,
    "name": "素食黑芝麻香草奶酪",
    "analysis": "將牛奶、鮮奶油、細砂糖、吉利T、黑芝麻粉與香草醬拌勻，以微小火邊煮邊攪至糖融化避免過熱結塊，放涼分裝入杯冷藏一小時以上凝固即成。",
    "reqs": {
      "火候": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "黑芝麻香草奶酪-素 by 🍳牛奶屋",
    "recipeUrl": "https://icook.tw/recipes/399403"
  },
  {
    "id": "d1-110",
    "tier": 1,
    "num": 180,
    "name": "四神煲雞湯",
    "analysis": "將現成四神藥材洗淨泡水三十分鐘，土雞腿塊先汆燙去血水後一同入鍋加水煮沸，續燉三十分鐘至藥材軟透，再以米酒與鹽巴調味即可。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "四神煲雞湯 by 浦維老師的料理廚房",
    "recipeUrl": "https://icook.tw/recipes/466545"
  },
  {
    "id": "lazy-97",
    "tier": 1,
    "num": 181,
    "name": "巧克力奶酪（懶人簡化版）",
    "isLazy": true,
    "analysis": "將市售巧克力布丁粉與鮮奶直接攪拌兩分鐘至均勻濃稠，靜置凝結後移入冰箱冷藏三十分鐘即可享用。",
    "reqs": {
      "備料": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "5分鐘搞定超簡易巧克力奶酪/布丁 by AA Kitchen Fun",
    "recipeUrl": "https://icook.tw/recipes/295688"
  },
  {
    "id": "d1-111",
    "tier": 1,
    "num": 182,
    "name": "米紙蔥捲餅",
    "analysis": "將青蔥切花並拌入椒鹽粉，泡濕米紙後取兩張重疊鋪上蔥花捲緊收邊，再盤捲成螺旋狀下鍋煎至兩面金黃酥脆即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "老爺勁好呷-米紙蔥捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24617935"
  },
  {
    "id": "d1-112",
    "tier": 1,
    "num": 183,
    "name": "台式霓虹果漾金磚",
    "analysis": "先將容器冰鎮並以奶泡器將鮮奶油加糖打發，生吐司切半塗抹打發鮮奶油後，擺上切塊的火龍果、香蕉與藍莓即可享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式霓虹果漾金磚 by Norie",
    "recipeUrl": "https://icook.tw/recipes/493746"
  },
  {
    "id": "d1-113",
    "tier": 1,
    "num": 184,
    "name": "義式鯷魚炒櫛瓜蝦仁",
    "analysis": "以橄欖油與奶油將洋蔥碎炒至半透明，加入鯷魚與櫛瓜拌炒後再下蒜粒與蝦仁，鍋邊嗆入少許魚露並以鹽和胡椒調味，起鍋前拌入青蔥與蒔蘿即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "［下酒菜］義式鯷魚炒櫛瓜蝦仁",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22590524"
  },
  {
    "id": "lazy-98",
    "tier": 1,
    "num": 185,
    "name": "博多拉麵（泡麵懶人版）",
    "isLazy": true,
    "analysis": "以滾水分批汆燙菇類、青江菜與豬肉片備用，續用原鍋熱水煮軟市售博多泡麵並打入雞蛋加蓋燜熟，盛碗擺上配料並撒上蔥花與芝麻即成。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "博多拉麵的速食料理",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16608724"
  },
  {
    "id": "lazy-99",
    "tier": 1,
    "num": 186,
    "name": "煉乳炸饅頭（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "氣炸鍋先預熱至一百八十度，直接放入未解凍的冷凍饅頭並於表面輕灑清水與噴薄油，以兩百度氣炸約六分鐘至金黃酥脆，出爐淋上煉乳即可享用。",
    "reqs": {
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸料理｜炸饅頭早餐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25782836"
  },
  {
    "id": "d1-114",
    "tier": 1,
    "num": 187,
    "name": "冬至小湯圓",
    "analysis": "先以清水煮溶二號砂糖與冰糖製成甜湯底，另起滾水鍋放入冷凍小湯圓以中小火輕推防黏鍋，煮至全數浮起後撈入糖水中即可享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "冬至小湯圓",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27039565"
  },
  {
    "id": "d1-115",
    "tier": 1,
    "num": 188,
    "name": "紅蘿蔔西洋芹家常小炒",
    "analysis": "將紅蘿蔔切絲並備妥肉、西洋芹、豆芽與蒜頭、紅蔥頭，熱鍋先炒香肉與辛香料，再依序加入紅蘿蔔絲、西洋芹與豆芽快炒斷生盛盤。",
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
    "recipeTitle": "紅蘿蔔等家常小炒 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/497288"
  },
  {
    "id": "d1-116",
    "tier": 1,
    "num": 189,
    "name": "乾燒明蝦",
    "analysis": "鮮蝦剝殼去腸泥後以米酒醃漬十五分鐘去腥，中大火爆香蒜末與半份薑末後下蝦仁翻炒，補入餘下米酒、薑末並以鹽與胡椒調味至熟紅，起鍋撒蔥花與番茄末點綴。",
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
    "recipeTitle": "「沒有很蝦只有更蝦」之乾燒明蝦 by 愛煮在他鄉的季節",
    "recipeUrl": "https://icook.tw/recipes/497110"
  },
  {
    "id": "d1-117",
    "tier": 1,
    "num": 190,
    "name": "壽喜燒肉堡",
    "analysis": "將洋蔥切絲、牛番茄切片並洗淨生菜，小火炒香洋蔥後下薄豬里肌肉片煎至變白，拌入市售壽喜燒醬與清水燒煮收汁，再夾入鋪有生菜與番茄的夾心麵包即可。",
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
    "recipeTitle": "壽喜燒肉堡 by Feng  Lin",
    "recipeUrl": "https://icook.tw/recipes/474882"
  },
  {
    "id": "lazy-100",
    "tier": 1,
    "num": 191,
    "name": "清蒸香菜鮭魚（電鍋懶人版）",
    "isLazy": true,
    "analysis": "鮭魚洗淨並擦乾表面水分，均勻抹上香菜醬與醬油後，直接送入電鍋蒸約十五分鐘至熟透即可上桌。",
    "reqs": {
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
    "recipeTitle": "清蒸香菜鮭魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24883730"
  },
  {
    "id": "d1-118",
    "tier": 1,
    "num": 192,
    "name": "蔥味鹹豬肉炒飯",
    "analysis": "先將青蔥切花、鹹豬肉切粒並預調醬汁，熱油炒香蔥花與鹹豬肉後下白飯翻炒散開，最後淋入醬汁炒勻上色入味即可盛盤。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蔥味鹹豬肉炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25393986"
  },
  {
    "id": "lazy-101",
    "tier": 1,
    "num": 193,
    "name": "乳酪雞塊格子鬆餅（免油炸懶人版）",
    "isLazy": true,
    "analysis": "先以電鍋外鍋半碗水將冷凍雞塊蒸熟，再於預熱後的鬆餅機依序鋪放乳酪片、蒸熟雞塊與另一片乳酪壓烤成型，免油炸即可享受酥香口感。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免油炸，乳酪雞塊格子鬆餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26325109"
  },
  {
    "id": "d1-119",
    "tier": 1,
    "num": 194,
    "name": "一煲雞湯",
    "analysis": "將洋蔥切片、大蔥切段、拍蒜與薑片連同小雞腿或雞翅一同入鍋，加入清水、料酒與鹽大火燒開後轉小火加蓋慢煮一小時即成清甜雞湯。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "一煲雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16827388"
  },
  {
    "id": "d1-120",
    "tier": 1,
    "num": 195,
    "name": "日式壽喜燒鍋",
    "analysis": "將鰹魚露、薄鹽醬油、味醂、清酒、冰糖與清水混勻成壽喜燒湯底，鍋中排入蔬菜、豆腐、菇類、牛肉片與烏龍麵後淋入醬汁加蓋煮滾，佐生蛋液與七味粉享用。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "自製壽喜燒 by JY",
    "recipeUrl": "https://icook.tw/recipes/495055"
  },
  {
    "id": "d1-121",
    "tier": 1,
    "num": 196,
    "name": "牛肉蝦滑豆皮",
    "analysis": "於豆皮上依序平鋪牛肉片與市售蝦滑，再覆蓋一層豆皮壓合，入鍋以中小火煎至兩面金黃熟透即可盛盤。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "牛肉蝦滑豆皮 by 粿哥的好味道👅",
    "recipeUrl": "https://icook.tw/recipes/497180"
  },
  {
    "id": "d1-122",
    "tier": 1,
    "num": 197,
    "name": "柚香漬番茄",
    "analysis": "將紅黃小番茄洗淨切瓣，拌入特級初榨橄欖油、粗黑胡椒粒與市售柚子醋醬汁冷藏醃漬一小時入味，可搭配冰鎮生菜、藍莓與蘋果片或佐烤法棍片享用。",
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
    "recipeTitle": "柚香漬番茄 by Emma",
    "recipeUrl": "https://icook.tw/recipes/497341"
  },
  {
    "id": "d1-123",
    "tier": 1,
    "num": 198,
    "name": "番茄櫛瓜蛤蜊湯",
    "analysis": "牛番茄切滾刀塊、櫛瓜切薄片並將蛤蜊吐沙洗淨，熱鍋以中小火炒軟番茄釋出茄紅素與湯汁，沖入開水煮滾後依序下櫛瓜與蛤蜊煮至開口，再以少許番茄醬與濃縮雞汁微調鹹鮮。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "簡單湯品｜蕃茄櫛瓜蛤蜊湯 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/496392"
  },
  {
    "id": "lazy-103",
    "tier": 1,
    "num": 199,
    "name": "綜合滷味（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將豬血糕、海帶、百頁豆腐等食材與市售萬能滷包加水淹過後放入電鍋按下煮飯鍵，待跳起後加入適量醬油拌勻即可輕鬆完成滷味。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "簡易版電鍋滷味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16751989"
  },
  {
    "id": "d1-124",
    "tier": 1,
    "num": 200,
    "name": "抹茶紅豆奶酪布丁",
    "analysis": "將布丁罐洗淨烘乾放涼後於底部鋪入蜜紅豆，再把砂糖、吉利丁粉與抹茶粉拌入鮮奶及鮮奶油中加熱攪拌至鍋邊起小泡即關火，細網過篩分裝後冷藏四小時定型。",
    "reqs": {
      "火候": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "抹茶紅豆奶酪布丁",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16235114"
  },
  {
    "id": "lazy-105",
    "tier": 1,
    "num": 201,
    "name": "豆香花生湯圓披薩（免烤箱簡化版）",
    "isLazy": true,
    "analysis": "生花生仁浸泡後以電鍋蒸軟壓泥，拌入豆漿與玉米澱粉水小火煮稠成抹醬，另將現成薄片披薩餅皮以平底鍋乾烙酥脆，抹上花生泥並擺上煮熟的花生湯圓與堅果碎即可享用。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "豆香堅果・爆漿花生湯圓披薩 by 匙生活甜｜雪如兒SnowLike",
    "recipeUrl": "https://icook.tw/recipes/497310"
  },
  {
    "id": "d1-125",
    "tier": 1,
    "num": 202,
    "name": "台式饅頭夾起司蔥花蛋",
    "analysis": "將牛奶饅頭入鍋蒸熟八分鐘，另將蛋液拌入蔥花下鍋煎成蛋片並撒黑胡椒粒提香，最後將熱饅頭切開夾入起司片與蔥花蛋即可享用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式饅頭夾起司蔥花蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26816184"
  },
  {
    "id": "lazy-106",
    "tier": 1,
    "num": 203,
    "name": "自製甜酒釀（電鍋懶人版）",
    "isLazy": true,
    "analysis": "圓糯米洗淨後以電鍋煮熟，並同步用電鍋乾蒸消毒玻璃罐與器具；米飯拌入冷開水降溫至溫涼後混入酒麴粉裝罐壓實，以浴巾保溫發酵兩至三天出酒即成。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "中式家常",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "自製甜酒釀 by 辣媽小廚",
    "recipeUrl": "https://icook.tw/recipes/495933"
  },
  {
    "id": "lazy-107",
    "tier": 1,
    "num": 204,
    "name": "番茄肉醬（懶人簡化版）",
    "isLazy": true,
    "analysis": "牛番茄免去皮直接加水以調理機打成泥；豬絞肉小火無油煸出油脂後炒香洋蔥、蒜末與番茄醬，再加入番茄泥、醬油膏與辣豆瓣醬加蓋小火慢燉 20 分鐘至濃稠。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "番茄肉醬懶人版 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/497297"
  },
  {
    "id": "lazy-108",
    "tier": 1,
    "num": 205,
    "name": "滷蘿蔔（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白蘿蔔先以電鍋蒸軟以縮短滷製時間，再與梅花肉、香菇、豆包、杏鮑菇及蒜頭同鍋加水與偏甜醬油滷至入味上色，起鍋前加整條不辣辣椒增香。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滷蘿蔔 by Charlotte",
    "recipeUrl": "https://icook.tw/recipes/496896"
  },
  {
    "id": "lazy-109",
    "tier": 1,
    "num": 206,
    "name": "蔬食水餃（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "高麗菜鋪鍋底後依序疊入玉米筍、香菇、豆包與市售水餃，淋上黑豆醬油、蒜泥與清水，蓋鍋小火一鍋燜煮 15 分鐘後撒蔥花即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蔬食水餃",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26780902"
  },
  {
    "id": "lazy-110",
    "tier": 1,
    "num": 207,
    "name": "香菜牛肉泡麵（懶人簡化版）",
    "isLazy": true,
    "analysis": "水滾後依序放入牛肉片、小貢丸、市售泡麵調味包與麵體煮熟盛碗，起鍋前撒上大量新鮮香菜末提香，以泡麵湯底快速完成。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "深夜食堂｜香菜牛肉風味麵（香菜控必學）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25864072"
  },
  {
    "id": "d1-126",
    "tier": 1,
    "num": 208,
    "name": "養樂多楊枝甘露",
    "analysis": "西米露以滾水煮 10 分鐘後關火加蓋燜至全透明，再過冷水降溫備用；將芒果切丁、柚子剝取果肉，與椰漿、養樂多及淡奶拌勻冷藏即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "益力多版楊枝甘露（4-5人份）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26582129"
  },
  {
    "id": "lazy-111",
    "tier": 1,
    "num": 209,
    "name": "養樂多滷肉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "豬五花肉切方塊後無油乾煎至表面金黃，連同鵪鶉蛋、紅蘿蔔、八角、醬油、清水與養樂多放入電鍋煮約 41 分鐘即完成懶人滷肉。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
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
    "recipeTitle": "養樂多滷肉 by 陳小魚",
    "recipeUrl": "https://icook.tw/recipes/493579"
  },
  {
    "id": "d1-127",
    "tier": 1,
    "num": 210,
    "name": "四季豆炒蛋",
    "analysis": "四季豆摘蒂撕除粗絲後切丁，先將蛋液炒散盛起；原鍋爆香蒜末下四季豆拌炒並加少許水蓋鍋燜熟，最後回鍋與蛋碎拌勻調味即成。",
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
    "recipeTitle": "四季豆炒蛋 / 銅板料理懶人包 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/495159"
  },
  {
    "id": "lazy-112",
    "tier": 1,
    "num": 211,
    "name": "味噌雞絞肉蒸嫩豆腐（電鍋懶人版）",
    "isLazy": true,
    "analysis": "雞絞肉先以味噌、米酒、糖與香油抓醃 10 分鐘，盤底依序鋪上切段金針菇、嫩豆腐片、醃絞肉與紅蘿蔔末，放入電鍋外鍋半杯水蒸熟後撒蔥末即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電鍋料理-味噌雞絞肉蒸嫩豆腐 by Vivivya",
    "recipeUrl": "https://icook.tw/recipes/477802"
  },
  {
    "id": "lazy-113",
    "tier": 1,
    "num": 212,
    "name": "壽喜燒風紅白蘿蔔燒豬肉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "豬後腿肉與去皮紅白蘿蔔切成大塊，直接與等比例清酒、醬油及味醂同置電鍋內鍋，外鍋加 3 至 4 杯水蒸燉至開關跳起即完成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅白蘿蔔燒豬肉～「簡易大同電鍋版」壽喜燒醬汁",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16341445"
  },
  {
    "id": "lazy-115",
    "tier": 1,
    "num": 213,
    "name": "沙茶海鮮粉絲（電鍋懶人版）",
    "isLazy": true,
    "analysis": "蛤蜊吐沙、粉絲泡軟後與切片香菇及鮭魚塊依序鋪盤，淋上蒜末炒香的沙茶蠔油醬汁，放入電鍋外鍋一杯水蒸熟並悶 5 分鐘，開蓋撒蔥花即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電鍋料理/沙茶海鮮粉絲 by 松子",
    "recipeUrl": "https://icook.tw/recipes/485529"
  },
  {
    "id": "lazy-116",
    "tier": 1,
    "num": 214,
    "name": "紅燒牛肉（壓力鍋懶人版）",
    "isLazy": true,
    "analysis": "牛腱先以桂枝、薑片與米酒沸水汆燙去腥，再與洋蔥、薑片、市售滷包、醬油、米酒及冰糖全數放入壓力鍋，上壓後轉小火煮 10 分鐘並自然洩壓放涼即成。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "紅燒牛肉 by Macy",
    "recipeUrl": "https://icook.tw/recipes/493990"
  },
  {
    "id": "lazy-117",
    "tier": 1,
    "num": 215,
    "name": "紫薯捲餅（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "紫心地瓜切塊以電鍋蒸熟後拌入砂糖與牛奶壓成泥，鋪在市售抓餅皮上切三角形捲成可頌狀，表面刷蛋液撒黑芝麻後以氣炸鍋 180°C 雙面烘烤至金黃酥香。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紫薯捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16874050"
  },
  {
    "id": "lazy-118",
    "tier": 1,
    "num": 216,
    "name": "水餃皮披薩（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "以市售水餃皮拉薄取代手工餅皮，抹上番茄醬後鋪排櫛瓜、小番茄、玉米筍、起司絲與美乃滋，放入氣炸鍋 180°C 烘烤 5 分鐘至起司融化金黃。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "👩🏻‍🍳氣炸鍋-水餃皮披薩",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24455625"
  },
  {
    "id": "d1-128",
    "tier": 1,
    "num": 217,
    "name": "白菜雞湯",
    "analysis": "帶骨雞肉與薑片汆燙去血沫洗淨，另鍋將白菜與薑片煮滾後加入雞肉燉煮 40 分鐘，最後放入福州丸與枸杞再煮 5 分鐘並關火燜 15 分鐘以鹽調味。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白菜雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26896841"
  },
  {
    "id": "lazy-119",
    "tier": 1,
    "num": 218,
    "name": "香酥薯塊（免油炸懶人版）",
    "isLazy": true,
    "analysis": "紅皮馬鈴薯先以電鍋蒸熟切舟狀，均勻沾裹地瓜粉漿後以平底鍋少油小火三面各煎 3 分鐘至金黃，最後略拉高火候逼油瀝乾並撒胡椒鹽提味，免油炸即可外酥內軟。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免油炸香酥薯塊",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26852758"
  },
  {
    "id": "lazy-120",
    "tier": 1,
    "num": 219,
    "name": "清蒸香草馬鈴薯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "薄皮小馬鈴薯免削皮洗淨切滾刀塊，放上無鹽奶油丁並撒植物香草料粉，直接以電鍋外鍋一杯水蒸熟即成。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸香草馬鈴薯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26375008"
  },
  {
    "id": "lazy-121",
    "tier": 1,
    "num": 220,
    "name": "生菜控肉捲餅（懶人簡化版）",
    "isLazy": true,
    "analysis": "市售蛋餅粉加水調勻後以少油兩面煎至金黃成餅皮，將現成控肉與蘿蔓生菜切碎鋪上捲起即成，善用預拌粉與熟食快速組裝。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "生菜控肉捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16848025"
  },
  {
    "id": "d1-129",
    "tier": 1,
    "num": 221,
    "name": "奶酪布丁",
    "analysis": "牛奶、鮮奶油與砂糖以小火溫熱至鍋邊冒小泡而不煮滾，拌入吉利丁粉攪拌至完全融化後關火，微涼裝杯冷藏 3 小時以上凝結即成。",
    "reqs": {
      "火候": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶酪布丁(綿密版) by 厭世護理屍",
    "recipeUrl": "https://icook.tw/recipes/313857"
  },
  {
    "id": "d1-130",
    "tier": 1,
    "num": 222,
    "name": "義式毛豆濃湯",
    "analysis": "金針菇切段略炒後與馬鈴薯塊、毛豆一同放入高湯煮至軟透，放涼以調理棒打成濃湯並以香菇粉、鹽與黑胡椒調味；另將鮮香菇切片炒至金黃點綴湯面。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "義式毛豆濃湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24750015"
  },
  {
    "id": "d1-131",
    "tier": 1,
    "num": 223,
    "name": "青椒炒牛肉",
    "analysis": "青椒去籽切塊、火鍋牛肉片撕成適口大小；熱鍋爆香蒜末後下青椒加少許水拌炒，再放入牛肉片炒香，起鍋前淋入烏醋、蔭油膏、味醂與香油拌勻炒熟。",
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
    "recipeTitle": "青椒炒牛肉 by R.的小廚房。",
    "recipeUrl": "https://icook.tw/recipes/495545"
  },
  {
    "id": "lazy-122",
    "tier": 1,
    "num": 224,
    "name": "蒜香甜不辣花枝丸（免油炸懶人版）",
    "isLazy": true,
    "analysis": "甜不辣與花枝丸分切後以平底鍋少油小火分批煎至金黃，免經油鍋即可逼出酥香；續以原鍋煸香蒜末、蔥白、黑白胡椒與五香粉，最後將甜不辣回鍋拌勻即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "平底鍋免油炸蒜香甜不辣花枝丸",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17060427"
  },
  {
    "id": "lazy-123",
    "tier": 1,
    "num": 225,
    "name": "東山鴨頭風米血糕（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "米血糕切厚片放入現成滷汁中兩度煮滾關火並浸泡至隔餐入味，食用前放入氣炸鍋以 190°C 烘烤 5 至 8 分鐘，免油炸即能做出近似東山鴨頭的微酥軟糯口感。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "炸烤": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "東山鴨頭的米血糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16788060"
  },
  {
    "id": "d1-132",
    "tier": 1,
    "num": 226,
    "name": "味噌魚湯麵",
    "analysis": "冷凍虱目魚皮沖洗去血水剪段、板豆腐切塊；小火爆香蔥白後略煸魚皮，加水與豆腐熬煮並撈除浮沫，另鍋燙熟麵條，最後撒白胡椒並溶入味噌拌勻。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "味噌魚湯麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27023381"
  },
  {
    "id": "d1-133",
    "tier": 1,
    "num": 227,
    "name": "鮭魚蛋炒飯",
    "analysis": "鮭魚抹鹽與黑胡椒醃漬後以油與奶油煎至金黃，撥散並挑除魚刺；另鍋炒散雞蛋並爆香蔥白、蒜末與洋蔥末，倒入鮭魚與隔夜飯炒散，嗆米酒與鍋邊醬油後撒蔥綠起鍋。",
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
    "recipeTitle": "鮭魚蛋炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26943041"
  },
  {
    "id": "d1-134",
    "tier": 1,
    "num": 228,
    "name": "烏魚子蝦仁炒飯",
    "analysis": "烏魚子與洋蔥切小塊備用；熱油爆香蒜末後依序拌炒洋蔥、紅蘿蔔絲與蝦仁，續入白飯以鹽與胡椒粉炒勻，最後加入蔥末與烏魚子輕拌沾香即起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "烏魚子蝦仁炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25445408"
  },
  {
    "id": "lazy-124",
    "tier": 1,
    "num": 229,
    "name": "醬牛肉（電鍋懶人版）",
    "isLazy": true,
    "analysis": "牛腱戳洞後以市售滷包、花雕酒、醬油與蠔油等抓醃冷藏，連同蔥薑蒜與清水移入電鍋燉煮約 1.5 小時；關火後冷藏浸泡隔夜入味，去油逆紋切薄片即可享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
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
    "recipeTitle": "好男人料理-醬牛肉 by 葉小新",
    "recipeUrl": "https://icook.tw/recipes/496748"
  },
  {
    "id": "d1-135",
    "tier": 1,
    "num": 230,
    "name": "蜂蜜蛋糕炒飯",
    "analysis": "現成蜂蜜蛋糕切塊、蛋液加雞粉打勻；熱油炒熟蛋液盛起，再將隔夜飯炒散加鹽調味，最後拌入炒蛋與蜂蜜蛋糕塊翻炒融合，盛盤撒上肉鬆即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蜂蜜蛋糕炒飯 by Vivivya",
    "recipeUrl": "https://icook.tw/recipes/484664"
  },
  {
    "id": "d1-136",
    "tier": 1,
    "num": 231,
    "name": "奶酪",
    "analysis": "吉利丁粉加水隔水加熱拌勻；另以小火加熱牛奶、鮮奶油與砂糖，拌入吉利丁液至微冒泡且不煮沸即熄火，過篩分裝布丁瓶並冷藏凝固。",
    "reqs": {
      "火候": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶酪 by 吳昱霈",
    "recipeUrl": "https://icook.tw/recipes/218799"
  },
  {
    "id": "lazy-125",
    "tier": 1,
    "num": 232,
    "name": "麵攤滷味黑白切（懶人簡化版）",
    "isLazy": true,
    "parentName": "綜合滷味（初級）",
    "analysis": "以清水、醬油、砂糖與市售萬用滷味包煮滾成滷汁，省去汆燙步驟直接將豬三層肉以滾汁點燙封汁，搭配豆干與海帶捲採煮 10 分鐘、熄火燜半小時再複滷並依溫度浸泡入味。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "來一盤麵攤滷味黑白切",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16529603"
  },
  {
    "id": "d1-137",
    "tier": 1,
    "num": 233,
    "name": "台式乾麵",
    "analysis": "大碗內先以蒜油或鵝油香蔥、醬油、黑醋、糖與白胡椒調好碗底醬汁；滾水加鹽煮熟麵條，舀入少許煮麵水稀釋醬汁再將麵條拌勻，撒上蔥花與白芝麻即成。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式乾麵 Taiwanese Dry Noodles",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24849152"
  },
  {
    "id": "lazy-126",
    "tier": 1,
    "num": 234,
    "name": "清蒸鹹豬肉（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "洗淨白米加水放入電子鍋內鍋，市售鹹豬肉切塊置於上層料理蒸盤，啟動炊飯模式一鍋同步蒸熟米飯與豬肉，取出切片撒蔥花即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸鹹豬肉(電子鍋版)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/9281418"
  },
  {
    "id": "lazy-127",
    "tier": 1,
    "num": 235,
    "name": "瘦肉滷肉燥（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "以洋蔥丁取代紅蔥頭加油炒至微焦黃，續炒香蒜末與豬絞肉；移入電子鍋加入醬油、冰糖、米酒、白胡椒與清水，按下炊飯模式一鍵燉煮完成。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "象印電子鍋滷肉燥（瘦肉） by 巧思家常筆記",
    "recipeUrl": "https://icook.tw/recipes/495758"
  },
  {
    "id": "d1-138",
    "tier": 1,
    "num": 236,
    "name": "柚子醋涼拌海鮮",
    "analysis": "魷魚洗淨切片後入滾水快速汆燙 1 分鐘，隨即投入冰水冰鎮鎖住彈脆口感；瀝乾後與對切小番茄、燙熟花椰菜混合，淋上市售柚子醋與味醂拌勻即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚子醋涼拌海鮮 by viola料理師",
    "recipeUrl": "https://icook.tw/recipes/497095"
  },
  {
    "id": "d1-139",
    "tier": 1,
    "num": 237,
    "name": "壽喜燒豬丼飯",
    "analysis": "洋蔥切絲炒軟至透明，倒入市售壽喜燒醬汁與清水煮滾後下豬五花薄片燙熟，再淋入蛋液加蓋燜至半熟，起鍋撒蔥花與調味粉淋於白飯上。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "壽喜燒豬丼飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26480512"
  },
  {
    "id": "lazy-128",
    "tier": 1,
    "num": 238,
    "name": "清蒸海魚（電鍋懶人版）",
    "isLazy": true,
    "parentName": "清蒸鮮魚（鱸魚）",
    "analysis": "海魚洗淨劃刀淋米酒並鋪蔥段薑絲，以電鍋外鍋 1 杯水蒸熟；倒除腥水與舊蔥薑後，淋上以醬油、素蠔油、米酒與糖調勻的蒸魚醬汁，最後澆淋熱油嗆香。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "清蒸海魚 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/494282"
  },
  {
    "id": "lazy-129",
    "tier": 1,
    "num": 239,
    "name": "涼拌手撕雞腿（電鍋懶人版）",
    "isLazy": true,
    "analysis": "去骨雞腿鋪薑片、紅棗與蔥段置於倒扣碗的蒸盤上，以電鍋蒸 25 分鐘同時接取雞汁；蒸熟後手撕雞肉鋪香菜，將蔥蒜辣椒末潑熱油嗆香並混入雞汁淋上拌勻。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌手撕雞腿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27041035"
  },
  {
    "id": "lazy-130",
    "tier": 1,
    "num": 240,
    "name": "冰鎮辛拉麵（懶人簡化版）",
    "isLazy": true,
    "analysis": "將辛拉麵煮熟後過冷水冰鎮，另以少量熱水融開調味粉包，加入冰塊、氣泡水與麻油調成冷湯，再放入麵條拌勻即成。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【簡易食譜】冷凍辛拉麵 by Cc肥仔廚房",
    "recipeUrl": "https://icook.tw/recipes/493794"
  },
  {
    "id": "lazy-134",
    "tier": 1,
    "num": 241,
    "name": "乾煸四季豆（免油炸懶人版）",
    "isLazy": true,
    "parentName": "乾煸肉末四季豆（初級）",
    "analysis": "四季豆去頭尾洗淨瀝乾切段，直接入鍋小火乾煸至表面收乾微皺，再下少許油爆香蒜末與辣椒末，最後撒入胡椒鹽並淋米酒翻炒均勻即成。",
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
    "recipeTitle": "乾扁四季豆（免油炸） by 靖潔的日常烹調😋",
    "recipeUrl": "https://icook.tw/recipes/489626"
  },
  {
    "id": "d1-140",
    "tier": 1,
    "num": 242,
    "name": "香腸炒飯",
    "analysis": "香腸先以電鍋微蒸定型放涼切丁，蒜苗斜切；鍋中中小火煸焦香腸丁盛起，原鍋炒散蛋液與白飯至粒粒分明，再加薄鹽醬油、白胡椒與蒜苗大火快炒 30 秒起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香腸炒飯 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/494302"
  },
  {
    "id": "d1-141",
    "tier": 1,
    "num": 243,
    "name": "皮蛋花生麻醬拌麵",
    "analysis": "一顆皮蛋剁碎成泥、另一顆切片備用；碗中以市售麻醬包、醬油、烏醋、香油、蒜末、麻辣醬、糖與皮蛋泥調勻，拌入煮熟麵條與少許煮麵水，撒花生碎、蔥花、芝麻並擺上皮蛋片。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "皮蛋花生麻醬麵（關廟麵/拉麵） by 上智關廟麵",
    "recipeUrl": "https://icook.tw/recipes/495257"
  },
  {
    "id": "lazy-135",
    "tier": 1,
    "num": 244,
    "name": "清蒸鮭魚（電鍋懶人版）",
    "isLazy": true,
    "analysis": "鮭魚片洗淨擦乾後均勻抹鹽並撒黑胡椒，鋪上洋蔥、薑絲、蔥與蒜末，移入電鍋蒸約 7 分鐘至熟透即成。",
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
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "清蒸鮭魚 by YuanRu Wang",
    "recipeUrl": "https://icook.tw/recipes/485056"
  },
  {
    "id": "lazy-136",
    "tier": 1,
    "num": 245,
    "name": "柚香黑糖湯圓（懶人簡化版）",
    "isLazy": true,
    "analysis": "以糯米粉、柚子調味粉與清水直接揉成粉團，分割搓圓並以拇指壓出凹槽成牛汶水造型；另以清水融煮柚皮黑糖磚成甜湯底，下湯圓中小火煮至膨脹浮起再續煮 2 至 3 分鐘。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚柚黑糖湯圓｜簡易自製湯圓 by 梁小蝶",
    "recipeUrl": "https://icook.tw/recipes/497233"
  },
  {
    "id": "lazy-137",
    "tier": 1,
    "num": 246,
    "name": "豬肉番茄串（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "竹籤泡水防焦、牛番茄去蒂切瓣，以豬五花火鍋片撒胡椒鹽捲包番茄後串成肉串並撒七味粉；氣炸鍋烤網刷油防沾，以 200°C 氣炸 6 分鐘即完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "居酒屋簡單小菜｜豬肉蕃茄串 by May  姐健康台味",
    "recipeUrl": "https://icook.tw/recipes/465670"
  },
  {
    "id": "d1-142",
    "tier": 1,
    "num": 247,
    "name": "日式奶油鮮蝦蛤蠣烏龍麵",
    "analysis": "熱油將洋蔥段炒至半軟並嗆入日式醬油，接著倒入牛奶、奶油與鰹魚高湯煮沸後放入鮮蝦與蛤蠣；最後拌入烏龍麵略收湯汁，裝盤撒上柴魚片與青蔥。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式居酒屋奶油鮮蝦蛤蠣烏龍麵 by 酷客",
    "recipeUrl": "https://icook.tw/recipes/428875"
  },
  {
    "id": "lazy-138",
    "tier": 1,
    "num": 248,
    "name": "水煮蛋（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將常溫雞蛋洗淨後置於鋪有兩層沾濕廚房紙巾的電鍋內，按下開關待跳起後續燜 2 分鐘，再移入冰水冷卻 3 至 5 分鐘方便去殼。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "水煮蛋〔電鍋料理免顧火〕 by Ru Ru",
    "recipeUrl": "https://icook.tw/recipes/494962"
  },
  {
    "id": "lazy-139",
    "tier": 1,
    "num": 249,
    "name": "牛肉捲餅（市售蛋餅皮簡化版）",
    "isLazy": true,
    "analysis": "牛肉切小片以醬油與鹽略醃，熱油炒香蒜苗與胡蘿蔔絲後下牛肉炒熟盛起；另煎市售蛋餅皮並鋪上蛋液與豆包煎至微焦，最後包入炒牛肉捲起成型。",
    "reqs": {
      "刀工": 1,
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "牛肉捲餅(義美蛋餅皮)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24585525"
  },
  {
    "id": "lazy-140",
    "tier": 1,
    "num": 250,
    "name": "起司蛋包飯（即食調理飯懶人版）",
    "isLazy": true,
    "analysis": "將市售冷凍調味盒飯下鍋炒乾醬汁並拌入起司片盛盤整出造型，另以平底鍋將蛋液煎成蛋皮覆蓋其上，最後擠上番茄醬與撒蔥花點綴。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "炒飯蛋包飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24937183"
  },
  {
    "id": "lazy-141",
    "tier": 1,
    "num": 251,
    "name": "涼拌鷹嘴豆（電鍋懶人版）",
    "isLazy": true,
    "analysis": "鷹嘴豆泡水一夜後瀝乾，加鹽、八角與清水入電鍋燉軟瀝水，再與去籽小黃瓜丁、熟紅蘿蔔丁及蒜末混合，以香油與鹽拌勻即成清爽涼拌小菜。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "涼拌鷹嘴豆 by 秀秀手作",
    "recipeUrl": "https://icook.tw/recipes/496900"
  },
  {
    "id": "lazy-142",
    "tier": 1,
    "num": 252,
    "name": "蘋果豬肉捲串燒（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "竹籤先泡水防烤焦，豬里肌薄片撒胡椒鹽略醃後捲入去籽蘋果片，與玉米筍交錯串起；放入氣炸鍋以 170°C 氣炸 15 至 20 分鐘至熟透，撒上七味粉或燒烤粉享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蘋果豬肉捲串燒｜中秋烤肉串食譜，氣炸鍋串燒簡單做",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26636503"
  },
  {
    "id": "d1-143",
    "tier": 1,
    "num": 253,
    "name": "壽喜燒洋蔥豆腐鯖魚",
    "analysis": "洋蔥切粗絲、板豆腐切塊，熱鍋以中小火少油炒軟洋蔥並將豆腐略煎上色；接著放入熟煎鯖魚塊與清酒、醬油、味醂調成的壽喜燒醬汁，燒煮 2 至 3 分鐘略靜置入味並撒蔥花與七味粉。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "壽喜燒洋蔥豆腐鯖魚～剩菜再製食記",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16491451"
  },
  {
    "id": "lazy-143",
    "tier": 1,
    "num": 254,
    "name": "蘆筍玉米排骨湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "排骨汆燙去血水、玉米切塊且蘆筍切段，先將排骨、玉米與紅棗加水入電鍋以外鍋 1.5 杯水蒸熟；開關跳起後下蘆筍續燜 3 分鐘，最後加入風味高湯粉拌勻即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蘆筍玉米排骨湯(簡單料理)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26937095"
  },
  {
    "id": "lazy-144",
    "tier": 1,
    "num": 255,
    "name": "香煎台式排骨（免油炸懶人版）",
    "isLazy": true,
    "analysis": "豬排切斷筋膜並拍鬆，以蒜片、五香粉、醬油、米酒、糖、白胡椒與地瓜粉冷藏醃漬 2 小時；去除蒜片再均勻沾裹地瓜粉，入平底鍋以較多油半煎炸至兩面金黃熟透。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "零失敗香煎台式排骨~免油炸(附影音食譜) by 維妮食光",
    "recipeUrl": "https://icook.tw/recipes/486010"
  },
  {
    "id": "d1-144",
    "tier": 1,
    "num": 256,
    "name": "日式全素壽喜燒湯底",
    "analysis": "將鮮香菇無油乾炒至微上色盛出，再與大白菜、昆布、清水、薄鹽醬油、味醂及砂糖同入鍋煮滾，轉中小火續煮 10 分鐘即成清甜全素壽喜燒湯底。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "素食湯底系列🌿日式素食壽喜燒湯底(全素)｜觀音山薈供品捐贈｜愛心公益廣結善緣",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16411316"
  },
  {
    "id": "d1-145",
    "tier": 1,
    "num": 257,
    "name": "川味黑嚕嚕",
    "analysis": "熱油將豬絞肉炒乾出香，依序加入蒜末、辣椒、醬油與米酒爆香，再倒入清水、皮蛋塊、鹽與高湯粉煮滾收味，起鍋前撒上蔥花即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川菜黑嚕嚕 by 新手女也廚房",
    "recipeUrl": "https://icook.tw/recipes/416714"
  },
  {
    "id": "d1-146",
    "tier": 1,
    "num": 258,
    "name": "清蒸茄子",
    "analysis": "茄子切段後浸泡少許白醋水防氧化，入蒸鍋蒸至喜好軟度，最後淋上醬油、蠔油、蒜蓉與辣椒拌勻的醬汁並撒香菜享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "清蒸茄子 by Jn",
    "recipeUrl": "https://icook.tw/recipes/491821"
  },
  {
    "id": "d1-147",
    "tier": 1,
    "num": 259,
    "name": "鮭魚炒飯",
    "analysis": "將鮭魚煎熟去刺撥碎並備好洋蔥碎、蒜末與蔥花；平底鍋中小火炒蛋並下白飯炒散調味，再於鍋心爆香洋蔥與蒜末後與鮭魚合炒，最後加醬油與番茄醬拌勻試味起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鮭魚炒飯 by j",
    "recipeUrl": "https://icook.tw/recipes/493516"
  },
  {
    "id": "lazy-146",
    "tier": 1,
    "num": 260,
    "name": "紅糟肉捲餅（半成品懶人版）",
    "isLazy": true,
    "analysis": "鍋中倒入少許油，將市售冷凍酥炸紅糟肉不退冰直接半煎炸至兩面酥脆（各約 4 分鐘）後切片，再以現成蔥油餅依序鋪上小黃瓜薄片、紅糟肉與香菜捲起即成。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "酥炸紅糟肉捲餅 by 台畜 T-HAM Kitchen",
    "recipeUrl": "https://icook.tw/recipes/483674"
  },
  {
    "id": "lazy-147",
    "tier": 1,
    "num": 261,
    "name": "奶油鮪魚拌飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白米洗淨以等量清水入電鍋煮熟並續燜 15 分鐘，趁熱塞入無鹽奶油藉餘溫融化，再倒入水煮鮪魚罐頭與蒜泥、素蠔油、辣油、香油、黑胡椒及芝麻拌勻，搭配海苔享用。",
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
    "recipeTitle": "免開火鮪魚拌飯 by 魔人琪琪的天堂料理",
    "recipeUrl": "https://icook.tw/recipes/496999"
  },
  {
    "id": "lazy-148",
    "tier": 1,
    "num": 262,
    "name": "低脂雞肉南瓜濃湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "栗子南瓜切開入電鍋蒸熟後挖出果肉去籽，另起鍋以少許油炒香洋蔥丁；將南瓜肉、炒洋蔥與鮮奶以調理機打勻，回鍋小火煮滾並拌入手撕水煮雞胸肉與鹽、黑胡椒即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "破壁機 南瓜濃湯（低熱量版）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24799218"
  },
  {
    "id": "lazy-149",
    "tier": 1,
    "num": 263,
    "name": "椒鹽黃金豆腐（免油炸懶人版）",
    "isLazy": true,
    "analysis": "板豆腐切厚塊並以廚房紙巾拭乾水分，平底鍋小火少油分兩階段蓋鍋慢煎約 20 分鐘並拭去滲出水分，最後開蓋略煎收酥；撒鹽與黑白胡椒甩鍋沾勻，再下蒜末與蔥花煸香即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "平底鍋免油炸-椒鹽黃金豆腐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16954470"
  },
  {
    "id": "d1-148",
    "tier": 1,
    "num": 264,
    "name": "涼拌龍鬚菜",
    "analysis": "龍鬚菜洗淨切小段，投入沸水中汆燙 1 至 2 分鐘後撈起入冰水冰鎮保脆，徹底瀝乾水分裝盤並淋上沙拉醬即完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌龍鬚菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26394323"
  },
  {
    "id": "lazy-151",
    "tier": 1,
    "num": 265,
    "name": "海鮮番茄飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白米洗淨、蛤蜊吐沙且花枝切塊，將除蔥花外所有食材連同清水、米酒與鹽放入電鍋內鍋並於中央擺上牛番茄；外鍋加 1 杯水煮至跳起後續燜 10 分鐘，開蓋拌勻撒蔥花即可。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "電鍋番茄飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26599481"
  },
  {
    "id": "d1-149",
    "tier": 1,
    "num": 266,
    "name": "酒釀芹菜豆干",
    "analysis": "將白豆干切薄片、芹菜洗淨切段、辣椒去籽切絲，先爆香蒜末蒸炒芹菜與辣椒絲盛出；原鍋補油將豆干蓋鍋煸香 5 分鐘，淋入甜酒釀醬油汁與黑胡椒拌炒，最後倒回芹菜翻勻起鍋。",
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
    "recipeTitle": "酒釀芹菜豆干 / 簡單家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24316183"
  },
  {
    "id": "d1-150",
    "tier": 1,
    "num": 267,
    "name": "蔥爆偽臘肉（風味變奏）",
    "analysis": "將三層肉薄片抹上鹽與黑胡椒粒略醃，免油乾煎至雙面金黃逼出油脂後切適口大小，再投入洋蔥條與青蔥段翻炒吸油，最後淋少許醬油並撒匈牙利紅椒粉提香增色。",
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
    "recipeTitle": "年菜募集-熱炒僞蔥爆臘肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25391668"
  },
  {
    "id": "lazy-152",
    "tier": 1,
    "num": 268,
    "name": "豚骨拉麵（即食湯包懶人版）",
    "isLazy": true,
    "analysis": "先以沸水將豬五花肉片汆燙熟透撈起並倒掉浮油水，另起一鍋滾水沖開市售豚骨湯包，依序投入小白菜、金針菇與拉麵加蓋煮 3 分鐘，最後擺上肉片與水煮蛋即可。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【快煮鍋】一鍋我覺得很神聖的豚骨拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25437210"
  },
  {
    "id": "d1-151",
    "tier": 1,
    "num": 269,
    "name": "彩虹海鮮湯麵",
    "analysis": "蛤蜊事先吐沙、青蔥分切蔥白與蔥花，起鍋小火爆香蔥白並將蝦仁煎至轉紅盛出；續加水煮滾下彩虹麵煮 3 分鐘，再投入蛤蜊、魷魚花與蝦仁煮至蛤蜊開口，最後撒蔥花並以鹽、鰹魚粉與胡椒調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "彩虹海鮮湯麵(咖樂彩虹麵)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26631821"
  },
  {
    "id": "lazy-153",
    "tier": 1,
    "num": 270,
    "name": "滑蛋豆腐牛肉壽喜燒（調理醬懶人版）",
    "isLazy": true,
    "analysis": "鍋內倒入市售和風壽喜燒鍋醬與開水拌勻煮滾，放入嫩豆腐與洋蔥絲略煮後鋪上牛肉片；待牛肉煮至半熟淋入蛋液煮至喜好滑嫩度，最後撒上蔥花即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滑蛋豆腐牛肉壽喜燒 by 做便當給迪爾桑吃",
    "recipeUrl": "https://icook.tw/recipes/484578"
  },
  {
    "id": "d1-152",
    "tier": 1,
    "num": 271,
    "name": "蒜香韓式無骨牛小排",
    "analysis": "將無骨牛小排片入鍋乾煎熟透，淋上蔥蒜油並加入醬油、米酒與味醂各一匙略拌提香，搭配韓式泡菜與生菜包覆享用。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蒜香無骨牛小排韓式料理 by 劉小熊",
    "recipeUrl": "https://icook.tw/recipes/407322"
  },
  {
    "id": "d1-153",
    "tier": 1,
    "num": 272,
    "name": "蒜蓉牛油焗大蝦",
    "analysis": "將大蝦解凍洗淨並吸乾水分，與室溫軟化牛油、蒜蓉、鹽及黑胡椒拌勻醃漬 10 分鐘。平鋪於烤盤以 200°C 烤箱烘烤 10 分鐘至熟透，出爐後淋上檸檬汁提鮮。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蒜蓉牛油焗大蝦",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27022561"
  },
  {
    "id": "d1-154",
    "tier": 1,
    "num": 273,
    "name": "韓式炸醬辛拉麵",
    "analysis": "將辛拉麵與韓式炸醬泡麵的乾燥蔬菜包煮滾，依麵體熟度分批下鍋共煮 3 分鐘後倒除多餘水分留約一杯湯。拌入調味粉包煮至微稠，淋上炸醬油包與香油，最後擺上煎蛋、蔥花、白芝麻與海苔絲即可。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式炸醬辛拉麵 - 五星廚師版 by 米仔在德國的家常菜",
    "recipeUrl": "https://icook.tw/recipes/491399"
  },
  {
    "id": "d1-155",
    "tier": 1,
    "num": 274,
    "name": "美式烤鮭魚排",
    "analysis": "將鮭魚排洗淨後兩面撒上鹽與粗磨黑胡椒粒置於烤盤，上方鋪滿切塊洋蔥增香。以 200°C 烤箱烘烤 15 至 20 分鐘至熟透，出爐裝盤淋上少許檸檬汁即可上桌。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "烤三文魚排【25分鐘】【美式】【家常菜】【簡餐】【烤箱】",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16279964"
  },
  {
    "id": "lazy-156",
    "tier": 1,
    "num": 275,
    "name": "黑糖奶酪布丁（免烤箱簡化版）",
    "isLazy": true,
    "analysis": "先將玻璃瓶煮沸消毒風乾並於瓶底鋪黑糖蜜，再把撕碎的棉花糖與牛奶隔水加熱拌至完全融化。過濾表面泡沫後分裝入瓶，冷藏 4 小時以上利用棉花糖明膠自然凝固，免去吉利丁調理與蒸烤工序。",
    "reqs": {
      "火候": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "聖誕節風 免蒸免烤免吉利丁 簡易奶酪布丁 by 美工太太",
    "recipeUrl": "https://icook.tw/recipes/317698"
  },
  {
    "id": "d1-156",
    "tier": 1,
    "num": 276,
    "name": "皮蛋炒肉末",
    "analysis": "將青蔥切花、蒜頭切末並以湯匙壓碎皮蛋，熱油爆香蒜末後下豬粗絞肉大火炒香。嗆入米酒並以醬油、香菇素蠔油與白胡椒粉翻炒上色，最後加入皮蛋碎與蔥花拌炒均勻即可起鍋。",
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
    "recipeTitle": "👩‍🍳川菜黑嚕嚕_皮蛋炒肉末 by Peggy Lee 休假日小廚娘",
    "recipeUrl": "https://icook.tw/recipes/430534"
  },
  {
    "id": "lazy-157",
    "tier": 1,
    "num": 277,
    "name": "清蒸白蝦（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將白蝦洗淨去腸泥後平鋪於圓盤中，撒上蔥白、薑蒜碎並淋入醬油、味醂、米酒、香油與白胡椒等調味料。直接放入電鍋以外鍋 1 杯水蒸熟，免去開火顧鍋工序，起鍋撒上蔥綠與辣椒點綴即成。",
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
    "recipeTitle": "清蒸白蝦",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24646720"
  },
  {
    "id": "lazy-158",
    "tier": 1,
    "num": 278,
    "name": "木耳蘋果排骨湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "先以麵粉搓洗排骨與木耳，蘋果切塊泡鹽水防氧化，排骨冷水加薑酒焯燙洗淨。將排骨、木耳、紅棗與枸杞入電鍋外鍋 2 杯水燉煮，跳起後下蘋果續以外鍋半杯水蒸煮並燜 30 分鐘，起鍋前加鹽調味。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "木耳蘋果煲排骨湯～電鍋料理 by 海蔘喵的陽台小廚",
    "recipeUrl": "https://icook.tw/recipes/434977"
  },
  {
    "id": "d1-157",
    "tier": 1,
    "num": 279,
    "name": "米酒香牛肉壽喜燒",
    "analysis": "將牛肉片退冰並把青蔥切絲，以等比例料理米酒與清醬油加青蔥煮至微滾成醬汁。將牛肉片逐片下鍋快速涮煮防結塊，起鍋前補淋少許米酒提香即完成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "米酒香牛肉壽喜燒 by 洪通通",
    "recipeUrl": "https://icook.tw/recipes/489294"
  },
  {
    "id": "d1-158",
    "tier": 1,
    "num": 280,
    "name": "川味豆魚",
    "analysis": "將綠豆芽滾水燙熟後包入乾腐皮捲起，以麵粉水封口定型，再下平底鍋以少油將四面各煎 20 秒至金黃微酥。放涼切塊後，淋上芝麻醬、醬油、白醋與辣油拌勻的川味醬汁，撒上香菜即可。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "川味豆魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24981519"
  },
  {
    "id": "lazy-159",
    "tier": 1,
    "num": 281,
    "name": "剝皮辣椒雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將洗淨的小雞腿肉、剝皮辣椒與少許辣椒汁、薑片、高麗菜及木耳一併入鍋加水，免顧火直接放入電鍋一次燉熟。起鍋後調入米酒與鹽拌勻即可享用。",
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
    "recipeTitle": "電鍋料理   剝皮辣椒雞湯 by Jalin  軒軒的美味料理",
    "recipeUrl": "https://icook.tw/recipes/491555"
  },
  {
    "id": "lazy-160",
    "tier": 1,
    "num": 282,
    "name": "蘿蔔絲餅（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將白蘿蔔刨絲加鹽醃漬 20 至 30 分鐘殺青後擠乾水分，拌入蔥花與白胡椒粉成餡。改以市售冷凍蔥抓餅皮取代自製酥皮，解凍分切包餡壓扁沾白芝麻，以 180°C 氣炸 20 分鐘至金黃酥脆。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蘿蔔絲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25695645"
  },
  {
    "id": "d1-159",
    "tier": 1,
    "num": 283,
    "name": "涼拌乾絲",
    "analysis": "將紅蘿蔔切絲、芹菜切段、蒜頭切末，市售豆乾絲略切短便於夾取。沸水先汆燙紅蘿蔔絲與豆乾絲 2 分鐘，再下芹菜燙 1 分鐘撈起瀝乾，拌入素蠔油、鹽、胡椒粉、香油與麻油冷藏入味即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌乾絲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26414747"
  },
  {
    "id": "d1-160",
    "tier": 1,
    "num": 284,
    "name": "十三香乾煸四季豆",
    "analysis": "將四季豆去頭尾撕去粗絲，放入加鹽滾水焯燙 5 分鐘後控乾水分。熱鍋熱油爆香蒜粒並炒散豬絞肉，倒入四季豆拌炒收乾至熟透，最後撒入勁辣十三香、鹽、雞粉與白胡椒粉拌勻起鍋。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "十三香乾煸四季豆 by 灶頭鑊尾",
    "recipeUrl": "https://icook.tw/recipes/461859"
  },
  {
    "id": "lazy-161",
    "tier": 1,
    "num": 285,
    "name": "涼拌雞絲（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將帶皮雞胸肉抹鹽與白胡椒粉，鋪上拍碎蒜瓣後以電鍋外鍋 500 毫升水蒸熟並燜 20 分鐘鎖汁。放涼手撕成絲並拌入蒸出的蒜香雞汁，鋪於小黃瓜絲上，淋上辣醬並撒黑芝麻即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "涼拌雞絲 / 電鍋料理 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/493682"
  },
  {
    "id": "lazy-162",
    "tier": 1,
    "num": 286,
    "name": "壽喜燒雞肉鍋（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "將泡軟剪段的冬粉鋪底，依序疊放青江菜粗梗、去骨雞胸薄片與香菇片。直接倒入現成和風壽喜燒醬包與清水一鍋煮沸，最後放入青江菜葉燙熟即可上桌，省去調配壽喜燒醬汁工序。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "10分鐘上菜-壽喜燒雞肉鍋 by ching",
    "recipeUrl": "https://icook.tw/recipes/484634"
  },
  {
    "id": "d1-161",
    "tier": 1,
    "num": 287,
    "name": "香腸蛋炒飯",
    "analysis": "先將台式香腸以電鍋蒸熟再切片，雞蛋打散、蔥切花備用。起油鍋炒香香腸片，倒入蛋液快炒至半熟後下白飯與鹽、醬油、白胡椒粉炒散炒熱，最後撒入蔥花翻炒起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香腸蛋炒飯 by 陽光草莓就愛滷蛋",
    "recipeUrl": "https://icook.tw/recipes/490883"
  },
  {
    "id": "d1-162",
    "tier": 1,
    "num": 288,
    "name": "肉絲蛋炒飯（風味變奏）",
    "analysis": "將肉絲退凍、洋蔥切丁並把雞蛋與蔥花打散，先起油鍋炒熟肉絲，再倒入蛋液炒成蔥蛋肉絲盛出。續將白飯與洋蔥丁、肉絲炒蛋一同入鍋炒散，以鹽與醬油調味拌勻即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "媽媽的肉絲蛋炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26762043"
  },
  {
    "id": "d1-163",
    "tier": 1,
    "num": 289,
    "name": "涼拌杏鮑菇",
    "analysis": "將杏鮑菇以刮刀削成薄片，沸水汆燙約 2 分鐘後迅速冰鎮保持脆口。瀝乾後與辣椒片、蒜末及芥子醬拌勻，最後撒上蔥花與海苔香鬆即可上桌。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌杏鮑菇(簡單料理)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26722334"
  },
  {
    "id": "lazy-164",
    "tier": 1,
    "num": 290,
    "name": "麻辣茶葉蛋（電鍋懶人版）",
    "isLazy": true,
    "analysis": "先以電鍋將雞蛋蒸熟並輕敲出蛋殼裂紋，再與紅茶包、茶葉蛋滷包、醬油、辣椒及川味麻辣醬同鍋分段蒸煮，最後冷藏靜置一天使滷汁滲透入味。",
    "reqs": {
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
    "recipeTitle": "麻辣茶葉蛋 by 溫蒂廚房☾",
    "recipeUrl": "https://icook.tw/recipes/496444"
  },
  {
    "id": "lazy-165",
    "tier": 1,
    "num": 291,
    "name": "茶香雞湯（半成品懶人版）",
    "isLazy": true,
    "analysis": "將清水加熱至 60–80°C 浸泡綠茶包 3–5 分鐘釋出茶香，再倒入市售原味雞湯料理包與剩餘清水合煮至沸騰即成。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "茶香雞湯 by  東方不敗亞洲湯・鍋系列",
    "recipeUrl": "https://icook.tw/recipes/493653"
  },
  {
    "id": "d1-164",
    "tier": 1,
    "num": 292,
    "name": "麻藥蛋",
    "analysis": "將洋蔥、蔥、蒜與辣椒切丁並與醬油、水、糖及麻油調成醃汁，水煮蛋於滾水轉中小火煮 5 分鐘後泡冷水剝殼，放入醬汁撒白芝麻冷藏一夜入味。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "麻藥蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25182809"
  },
  {
    "id": "d1-165",
    "tier": 1,
    "num": 293,
    "name": "洋蔥炒豆苗",
    "analysis": "將小豆苗與切絲洋蔥洗淨瀝乾，小火下蒜瓣與洋蔥絲翻炒並加蓋燜炒 3 分鐘引出甜味，再放入小豆苗快炒斷生，以鹽和黑胡椒調味起鍋。",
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
    "recipeTitle": "洋蔥炒豆苗 / 銅板家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26658159"
  },
  {
    "id": "d1-166",
    "tier": 1,
    "num": 294,
    "name": "雜糧麵包雞肉三明治",
    "analysis": "將雜糧麵包略烤 2 分鐘後塗抹花生醬，煎熟雞蛋並將舒肥雞肉加熱切片，依序疊上生菜、煎蛋、雞肉與番茄片夾合即可。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "炸烤": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雜糧麵包雞肉三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14191541"
  },
  {
    "id": "d1-167",
    "tier": 1,
    "num": 295,
    "name": "不辣牛肉豆腐煲",
    "analysis": "先以少油爆香蔥末，倒入高湯、醬油與高麗菜煮滾，再加入嫩豆腐、牛肉片、金針菇與韓式魚板煮熟，最後打入雞蛋煮至理想熟度。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "不辣的「牛肉豆腐煲」暖心鍋物超好吃！！",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17218897"
  },
  {
    "id": "d1-168",
    "tier": 1,
    "num": 296,
    "name": "油豆腐三明治",
    "analysis": "將鹽滷油豆腐以熱開水汆燙後斜切對半並於中央劃刀成口袋，依序夾入起司片、水煮蛋片、番茄片與小黃瓜片，最後淋上沙拉醬完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "油豆腐三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15251224"
  },
  {
    "id": "d1-169",
    "tier": 1,
    "num": 297,
    "name": "豆腐乳起司夾蛋烤饅頭",
    "analysis": "以電鍋少量水蒸軟白饅頭並同步煎熟雞蛋，將饅頭剪半薄抹豆腐乳、夾入煎蛋與起司片，表層刷奶油後放入氣炸鍋 180°C 烤 4 分鐘至微酥融化起司。",
    "reqs": {
      "煎炒": 1,
      "蒸燉": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸鍋豆腐乳起司夾蛋饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25336191"
  },
  {
    "id": "d1-170",
    "tier": 1,
    "num": 298,
    "name": "蒜炒秋葵鴻禧菇",
    "analysis": "秋葵以鹽搓去茸毛並削去硬蒂不破皮，與撥散鴻禧菇備用；小火爆香蒜末先下鹽再放秋葵加蓋燜炒 1 分鐘，續入鴻禧菇快炒出香即成。",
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
    "recipeTitle": "炒秋葵 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/493294"
  },
  {
    "id": "d1-171",
    "tier": 1,
    "num": 299,
    "name": "古早味南薑胭脂李",
    "analysis": "將胭脂李洗淨瀝乾後以刀面拍裂保持脆口，裝袋加入南薑末、鹽與砂糖充分搖勻，靜置 10 分鐘入味即可享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "十分鐘料理-古早味南薑胭脂李",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24802294"
  },
  {
    "id": "d1-172",
    "tier": 1,
    "num": 300,
    "name": "醬燒洋蔥越式法國麵包",
    "analysis": "先煎熟雞蛋盛出，原鍋將洋蔥與紅蘿蔔絲加味醂和醬油膏炒軟入味，越式法國麵包入烤箱烤約 3 分鐘抹上花生醬，依序夾入番茄片、煎蛋與醬燒洋蔥。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "醬燒洋蔥越式法國麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15997041"
  },
  {
    "id": "lazy-168",
    "tier": 1,
    "num": 301,
    "name": "香煎芋頭粿（半成品懶人版）",
    "isLazy": true,
    "analysis": "直接使用現成芋頭粿切成薄片，於熱油鍋中採半煎半炸方式煎至雙面金黃酥脆，起鍋沾蒜蓉醬油膏食用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "長輩的芋頭粿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24163144"
  },
  {
    "id": "d1-173",
    "tier": 1,
    "num": 302,
    "name": "蛤蜊絲瓜炒豆包",
    "analysis": "蛤蜊泡水吐沙，絲瓜、紅蘿蔔、杏鮑菇切片與炸豆包切塊；爆香薑蒜末先炒豆包與菇類，再入絲瓜及蛤蜊加蓋中小火燜至開口，最後以鹽、辣椒末與蔥花拌勻。",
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
    "recipeTitle": "蛤蜊絲瓜炒豆包 by 靖潔的日常烹調😋",
    "recipeUrl": "https://icook.tw/recipes/493508"
  },
  {
    "id": "lazy-169",
    "tier": 1,
    "num": 303,
    "name": "泰式酸辣蛤蜊蔬菜湯（調理醬簡化版）",
    "isLazy": true,
    "analysis": "以熱水化開市售泰式酸辣湯膏並加入拍碎香菜梗作底，依耐煮度先後下紅蘿蔔薄片、腐皮、生文蛤，再入熟文蛤肉與西洋芹薄片煮滾，以魚露與香菜葉提味。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "快速宵夜~~泰式蛤蠣蔬菜湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14513695"
  },
  {
    "id": "d1-174",
    "tier": 1,
    "num": 304,
    "name": "香煎馬鈴薯蛋",
    "analysis": "馬鈴薯削皮切小塊泡鹽水後炒至鬆軟並以鹽、胡椒調味放涼，拌入打散蛋液下熱油鍋煎至雙面金黃熟透，起鍋淋上番茄醬享用。",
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
    "recipeTitle": "馬鈴薯蛋 by Grace Liu",
    "recipeUrl": "https://icook.tw/recipes/492966"
  },
  {
    "id": "lazy-170",
    "tier": 1,
    "num": 305,
    "name": "香菇蛤蜊蒜頭雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將泡軟香菇、洗淨雞腿塊與薑片蒜瓣入鍋加水，先以電鍋外鍋 500 毫升水蒸煮，跳起後將大蒜壓泥並撒白胡椒，再入蛤蜊補水進行第二段蒸煮出鮮。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "電鍋香菇雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26900180"
  },
  {
    "id": "lazy-171",
    "tier": 1,
    "num": 306,
    "name": "蜜汁叉燒（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "豬梅花肉以叉子戳洞後拌入市售叉燒醬、豉油與玫瑰露酒冷藏醃一夜，回溫刷油送入氣炸鍋以 180°C 烤 10 分鐘，翻面刷蜜糖再烤 8 分鐘上色切片。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸鍋叉燒",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25452222"
  },
  {
    "id": "d1-175",
    "tier": 1,
    "num": 307,
    "name": "蒜炒木耳小黃瓜",
    "analysis": "將木耳洗淨剪條、小黃瓜切長滾刀塊，小火爆香蒜末後先將木耳炒熟，再放入小黃瓜快速翻炒並以鹽調味保脆起鍋。",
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
    "recipeTitle": "木耳小黃瓜 / 簡單家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26533956"
  },
  {
    "id": "d1-176",
    "tier": 1,
    "num": 308,
    "name": "火鍋風沙茶燙茼蒿",
    "analysis": "將沙茶醬、生蛋黃、醬油膏、醬油與糖拌勻成火鍋風拌醬，另於滾水加少許油燙熟茼蒿、高麗菜與香菇去澀保脆，撈起拌醬即成。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "火鍋風燙茼蒿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17271003"
  },
  {
    "id": "lazy-172",
    "tier": 1,
    "num": 309,
    "name": "干貝香菇燉土雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "將泡軟香菇、洗淨土雞與干貝、紅棗、米酒及清水同入鍋，先以電鍋外鍋兩杯水燉煮，跳起加鹽調味後再補外鍋一杯水續燉至濃鮮。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "干貝香菇燉土雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25439333"
  },
  {
    "id": "lazy-173",
    "tier": 1,
    "num": 310,
    "name": "水餃皮乾拌麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "以市售水餃皮取代手工擀麵，攤平切成長條後下微滾並加鹽與少許油的水中煮約 4 分鐘至半透明熟透，撈起拌入喜愛醬料即可享用。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "👩🏻‍🍳水餃皮-煮麵條",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24469278"
  },
  {
    "id": "d1-177",
    "tier": 1,
    "num": 311,
    "name": "花生醬法式吐司佐水果",
    "analysis": "吐司抹上花生醬夾合後均勻沾滿雞蛋與鮮奶拌勻的蛋液，下油鍋煎至雙面金黃，盛盤搭配切片番茄與蘋果食用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "法式花生醬佐水果",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16990456"
  },
  {
    "id": "lazy-174",
    "tier": 1,
    "num": 312,
    "name": "香濃蛋塔（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "以市售現成空塔皮先送入氣炸鍋 160°C 盲烤定型放涼，再將溫熱融糖的鮮奶與鮮奶油拌入蛋液過篩兩次填入塔皮，以 160°C 烤至凝固後轉 180°C 烤 2 分鐘上色。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸鍋版｜蛋塔寶寶",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25549637"
  },
  {
    "id": "lazy-175",
    "tier": 1,
    "num": 313,
    "name": "櫻桃果醬乳酪千層酥（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "將市售冷凍酥皮回軟重疊擀壓切分，包入奶油乳酪與櫻桃果醬並壓密四邊、以叉子戳洞排氣，表面撒糖入 200°C 烤箱烘烤 15 分鐘即成。",
    "reqs": {
      "火候": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "五分鐘做~~果醬乳酪千層酥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2055549"
  },
  {
    "id": "d1-178",
    "tier": 1,
    "num": 314,
    "name": "蝦仁毛豆蛋炒飯",
    "analysis": "白飯煮熟放涼，冷凍蝦仁退冰拭乾並以鹽、白胡椒粉抓勻，毛豆去莢與蔥花分蔥白蔥綠備用；先將蝦仁炒變色盛起，再炒半熟蛋與蔥白並入白飯炒散，最後回鍋蝦仁、毛豆與蔥綠調味拌勻。",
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
    "recipeTitle": "蝦仁毛豆蛋炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26764938"
  },
  {
    "id": "lazy-176",
    "tier": 1,
    "num": 315,
    "name": "果醋糖醋鱸魚排（免油炸懶人版）",
    "isLazy": true,
    "analysis": "去刺金目鱸魚排解凍剪塊、洋蔥切絲與蒜切粗末，以果醋、米酒與素蠔油調勻糖醋醬汁；免油炸與翻炒，直接將魚排鋪入醬汁小火加蓋煨煮 8 分鐘，再鋪洋蔥絲續煨 5 分鐘至熟透入味。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "糖醋魚 / 一醬兩菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23903299"
  },
  {
    "id": "d1-179",
    "tier": 1,
    "num": 316,
    "name": "哈佛蔬菜雞肉湯",
    "analysis": "番茄、胡蘿蔔與南瓜切塊，洋蔥切絲、高麗菜切片並將熟烤雞肉手撕；將耐煮蔬菜與雞肉加水燉煮 15 至 20 分鐘至軟，最後加入番茄續煮 5 分鐘並以鹽調味。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "哈佛蔬菜雞肉湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26847486"
  },
  {
    "id": "d1-180",
    "tier": 1,
    "num": 317,
    "name": "番茄櫛瓜牛肉湯",
    "analysis": "櫛瓜切塊、羽衣甘藍切小片，入滾水煮軟後放牛肉片與蒜味鹽調味；待牛肉熟透拌入番茄醬續煮 30 秒，起鍋撒上新鮮香菜。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蕃茄櫛瓜牛肉湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17198982"
  },
  {
    "id": "lazy-178",
    "tier": 1,
    "num": 318,
    "name": "苦瓜綠豆雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "雞肉汆燙去血水、綠豆浸泡，苦瓜切小塊並切薑片；全部食材放入電鍋內鍋加水淹過，外鍋加 1 杯水蒸煮至跳起，起鍋前以鹽與胡椒鹽調味。",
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
    "recipeTitle": "苦瓜綠豆雞湯 by 小鹿愛吃荔枝",
    "recipeUrl": "https://icook.tw/recipes/492239"
  },
  {
    "id": "d1-181",
    "tier": 1,
    "num": 319,
    "name": "越式春捲皮蛋餅",
    "analysis": "蛋液加入蔥花、鮮奶、鹽與胡椒打勻，熱鍋下蛋液轉小火；將越南春捲皮快速過冷水 1 秒疊於半熟蛋液上，翻面短煎並折成三等份定型即盛盤。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "越式蛋餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17078901"
  },
  {
    "id": "lazy-179",
    "tier": 1,
    "num": 320,
    "name": "栗子香菇排骨湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "排骨汆燙去血水、鈕扣香菇泡軟並切片去皮老薑；全部食材與栗子放入電鍋內鍋加水淹過，外鍋 2 杯水蒸煮至跳起不掀蓋續燜 10 分鐘，起鍋以海鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "暖秋栗子煲湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17097406"
  },
  {
    "id": "d1-182",
    "tier": 1,
    "num": 321,
    "name": "培根番茄鮮蔬三明治",
    "analysis": "櫛瓜與牛番茄切片、生菜洗淨瀝乾，平底鍋將培根煎熟並把櫛瓜撒胡椒粒煎至金黃；最後將生菜、培根、番茄、櫛瓜與玉米粒依序夾入吐司。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "培根番茄鮮蔬三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24152513"
  },
  {
    "id": "lazy-180",
    "tier": 1,
    "num": 322,
    "name": "日式燉肉拉麵（電鍋懶人版）",
    "isLazy": true,
    "analysis": "五花肉汆燙去雜質後，與紅白蘿蔔及日式醬油、米酒、味醂一同放入電鍋與電煮鍋蒸燉至軟爛；另鍋燙熟黃麵瀝水盛碗，搭配兌水煮開的燉湯與肉料享用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式燉肉拉麵 by 粿哥的好味道👅",
    "recipeUrl": "https://icook.tw/recipes/482395"
  },
  {
    "id": "lazy-183",
    "tier": 1,
    "num": 323,
    "name": "牛蒡養生排骨湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "排骨汆燙去血水，紅白蘿蔔去皮切小塊，連同紅棗與市售牛蒡養生調理包放入電鍋內鍋加水八分滿，外鍋加 1.5 杯水蒸至跳起，最後拌入枸杞與香菇風味調味料。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "牛蒡養生排骨湯(簡單料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26845835"
  },
  {
    "id": "lazy-184",
    "tier": 1,
    "num": 324,
    "name": "韓式烤蛋（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "雞蛋洗淨後尖端朝下排入鋪有紙布的電子鍋內鍋，加水至蛋高三分之一；依序啟動兩次 1.5 小時煮湯模式與一次 1 小時糙米模式長時燜烘，取出放涼即成焦香烤蛋。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "韓式／南洋",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "電子鍋韓式烤蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25356329"
  },
  {
    "id": "d1-183",
    "tier": 1,
    "num": 325,
    "name": "雞肉番茄焗烤厚片",
    "analysis": "厚片吐司先以奶油略煎上色增香，另將番茄丁與雞絞肉炒熟並煎熟櫛瓜；吐司鋪上雙層乳酪絲夾入餡料防潮，送入烤箱烤約 5 分鐘至表面乳酪上色。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "炸烤": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雞肉番茄焗烤厚片",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24079976"
  },
  {
    "id": "lazy-187",
    "tier": 1,
    "num": 326,
    "name": "蘿蔔鹹水雞拉麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "直接運用現成鹹水雞切塊入鍋加白糖略炒上色，紅白蘿蔔切塊先以滾水煮軟後加入鍋中；續放蠔油、糖與汆燙過的拉麵及清水煮滾即完成。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蘿蔔菱角拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15751172"
  },
  {
    "id": "lazy-188",
    "tier": 1,
    "num": 327,
    "name": "茯神蓮子薏仁煲湯（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "茯神、生熟薏仁、蓮子、花豆與帶鬚玉米、紅蘿蔔、蜜棗洗淨且免浸泡，全部放入電子鍋加水啟動煲湯模式 1.5 小時，完成後加少許鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "煲湯：茯神蓮子薏仁湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14820656"
  },
  {
    "id": "lazy-189",
    "tier": 1,
    "num": 328,
    "name": "泡菜鯖魚豆腐湯泡飯（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "薑切絲、白蘿蔔切薄片放入美食鍋加水開二段火煮 10 分鐘，再依序加入韓式泡菜、薄鹽鯖魚、玉米粒與豆腐分段續煮 10 分鐘，最後下日本水菜與蔥關火略燜即完成。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "一個人也要好好吃飯之大同美食鍋-泡菜鯖魚豆腐湯泡飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24260476"
  },
  {
    "id": "lazy-190",
    "tier": 1,
    "num": 329,
    "name": "柚香燒肉丼（調理醬簡化版）",
    "isLazy": true,
    "analysis": "洋蔥切細絲下油鍋炒軟釋放甜味，放入薄牛肉片快速翻炒至熟；直接淋入市售果香柚子醋醬汁調味，起鍋前撒上黑胡椒粒與白芝麻拌勻搭配白飯享用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "十分鐘上菜-燒肉丼飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27048429"
  },
  {
    "id": "lazy-191",
    "tier": 1,
    "num": 330,
    "name": "蔬菜牛肉湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "高麗菜剝片洗淨墊於內碗底部、上層鋪上火鍋牛肉片防過老；將雞湯塊以熱水拌融倒入碗中蓋過食材，放入電鍋蒸至開關跳起即完成。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "[電鍋] 冬季必備蔬菜牛肉湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25273170"
  },
  {
    "id": "lazy-192",
    "tier": 1,
    "num": 331,
    "name": "咖哩豆腐丼飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "板豆腐切 2 至 3 公分方塊排入碗公，淋上現成或前餐剩餘的咖哩醬汁；放入電鍋外鍋加 350 毫升水蒸至跳起入味，盛於白飯上享用。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "咖哩豆腐丼飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26653489"
  },
  {
    "id": "lazy-194",
    "tier": 1,
    "num": 332,
    "name": "日式風味烤雞翅（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "雞翅肉面以叉子戳孔後用醬油、味醂、米酒、蒜泥、麻油與黑胡椒醃漬 1 小時；改用氣炸鍋先以 180°C 氣炸 10 分鐘，刷上餘醬再以 200°C 續炸 3 分鐘上色，撒白芝麻與花椒粉。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式風烤雞翅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26981347"
  },
  {
    "id": "d1-184",
    "tier": 1,
    "num": 333,
    "name": "古早味醬油蛋",
    "analysis": "雞蛋打散與醬油、少許鹽拌勻，下鍋以中小火慢煎至八分熟定型後翻面煎熟即可盛盤。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "古早味醬油蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25130585"
  },
  {
    "id": "d1-185",
    "tier": 1,
    "num": 334,
    "name": "牛肉蛋豆腐",
    "analysis": "洋蔥切絲炒香後鋪入雞蛋豆腐與梅花牛肉片，淋入預拌的醬油、蠔油、胡椒粉、糖與清水加蓋煮熟，最後淋上蛋液燜至定型並撒蔥花起鍋。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "牛肉蛋豆腐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26337455"
  },
  {
    "id": "d1-186",
    "tier": 1,
    "num": 335,
    "name": "涼拌酪梨豆腐",
    "analysis": "嫩豆腐脫水後切塊，酪梨去皮去核切片、皮蛋去殼切塊交錯排盤，最後淋上醬油膏並撒辣椒片即完成清爽冷盤。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌酪梨豆腐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26386376"
  },
  {
    "id": "d1-187",
    "tier": 1,
    "num": 336,
    "name": "法式培根馬鈴薯煎餅",
    "analysis": "馬鈴薯去皮刨絲，拌入蒜泥、雞蛋、巴西利碎與鹽胡椒成糊；先以熱鍋將切塊培根煎上色逼油，倒入馬鈴薯糊小火兩面各煎約三分鐘至定型熟透。",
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
    "recipeTitle": "法國Corrèze馬鈴薯煎餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17105108"
  },
  {
    "id": "d1-188",
    "tier": 1,
    "num": 337,
    "name": "台式涼拌小黃瓜",
    "analysis": "小黃瓜切兩公分小段並用刀面壓扁，加入蒜末、二砂糖、海鹽與釀造醋於保鮮盒中用力搖勻，冷藏醃漬一晚使其入味脆口。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式涼拌小黃瓜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23911968"
  },
  {
    "id": "d1-189",
    "tier": 1,
    "num": 338,
    "name": "皇帝豆蘿蔔玉米蔬菜湯",
    "analysis": "食材洗淨切塊並可將雞腿骨先川燙去血水，先以雞腿骨與白蘿蔔熬煮至蘿蔔變軟，再投入皇帝豆、玉米、南瓜、杏鮑菇與番茄等時蔬續煮至熟軟，加鹽調味。",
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
    "recipeTitle": "皇帝豆蘿蔔玉米蔬菜湯 by 靖潔的日常烹調😋",
    "recipeUrl": "https://icook.tw/recipes/496959"
  },
  {
    "id": "d1-190",
    "tier": 1,
    "num": 339,
    "name": "三杯荷包蛋",
    "analysis": "先將雞蛋煎成半熟荷包蛋盛出備用；另以麻油爆香薑末與蒜末，倒入預拌的鰹魚醬油、蠔油與糖煮滾後放回荷包蛋翻面沾附並略收醬汁。",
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
    "recipeTitle": "三杯荷包蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26866349"
  },
  {
    "id": "lazy-198",
    "tier": 1,
    "num": 340,
    "name": "嫩豆腐義式香料烘蛋（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "氣炸鍋內鋪摺好的烘焙紙並平放切塊嫩豆腐，將雞蛋與橄欖油、無糖豆漿、義式香料及昆布鹽充分打散混入空氣後倒入，先以一百九十度氣炸十五分鐘，再調至兩百度續烤至完全凝固。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蛋白質滿滿氣炸鍋料理-嫩豆腐義式香料烘蛋 by Anne -刺蝟的優雅生活日誌",
    "recipeUrl": "https://icook.tw/recipes/474413"
  },
  {
    "id": "d1-191",
    "tier": 1,
    "num": 341,
    "name": "馬鈴薯蛋餅",
    "analysis": "馬鈴薯削皮刨成細絲入熱鍋壓平，以中小火慢煎至底部定型後均勻淋上蛋液，待凝固翻面煎至金黃，撒鹽、黑胡椒並鋪上乳酪絲對折起鍋。",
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
    "recipeTitle": "馬鈴薯蛋餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26980752"
  },
  {
    "id": "lazy-199",
    "tier": 1,
    "num": 342,
    "name": "日式味噌烤鮭魚（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將味噌、美乃滋與少許檸檬汁拌勻塗抹於鮭魚表面，送入氣炸鍋以一百八十度烤八分鐘，翻面續烤六分鐘至上色熟透，出爐淋檸檬汁。",
    "reqs": {
      "火候": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式味噌烤鮭魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24972150"
  },
  {
    "id": "d1-192",
    "tier": 1,
    "num": 343,
    "name": "家常番茄蛋",
    "analysis": "先將雞蛋倒入鍋中煎炒，再加入切塊番茄、少許糖與清水同煮拌炒至番茄軟化入味。",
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
    "recipeTitle": "蕃茄蛋 by 媗媗",
    "recipeUrl": "https://icook.tw/recipes/495038"
  },
  {
    "id": "lazy-200",
    "tier": 1,
    "num": 344,
    "name": "佩克里諾乳酪蔬菜烘蛋（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "烤盤底抹橄欖油，鋪入紅蘿蔔絲與切段菠菜葉，倒入拌勻的蛋奶液後撒香草鹽並現刨佩克里諾羊奶乳酪絲，入氣炸鍋以一百八十度烤八分鐘凝固。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "佩克里諾乳酪蔬菜烘蛋(氣炸鍋料理) by 黑貓廚師",
    "recipeUrl": "https://icook.tw/recipes/457899"
  },
  {
    "id": "lazy-201",
    "tier": 1,
    "num": 345,
    "name": "夏威夷風味焗烤火雞麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "將煮熟的市售辣火雞麵與蛋液、罐頭玉米粒及義大利香料拌勻，鋪入墊有預熱乳酪絲的烤模中，擺上鳳梨塊與起司絲，以一百九十度焗烤十分鐘降低辣度並增添奶香。",
    "reqs": {
      "蒸燉": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "辣度削減80%！夏威夷風味3倍辣焗烤火雞麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24666013"
  },
  {
    "id": "d1-193",
    "tier": 1,
    "num": 346,
    "name": "秋葵炒蛋",
    "analysis": "秋葵以鹽輕搓去除表面茸毛並削去硬蒂頭切段；熱鍋先將打散蛋液炒至半熟盛出，再補油撒鹽快炒秋葵至翠綠熟透合炒起鍋。",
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
    "recipeTitle": "秋葵炒蛋 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/492114"
  },
  {
    "id": "d1-194",
    "tier": 1,
    "num": 347,
    "name": "蔥燒鴨肉片",
    "analysis": "蔥切段分蔥白與蔥綠，熱鍋先爆香蔥白再下洗淨鴨肉片翻炒至熟，起鍋前加入蔥綠與雞粉拌炒均勻。",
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
    "recipeTitle": "蔥燒鴨肉片",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16741387"
  },
  {
    "id": "d1-195",
    "tier": 1,
    "num": 348,
    "name": "燻鮭魚丼飯",
    "analysis": "溫熱白飯拌入壽司醋與糖放涼成醋飯，鋪上紫蘇葉並排放冷燻鮭魚切片，中央擺生蛋黃並撒蔥花與紫蘇碎，最後淋上柚子醋、鰹魚醬油、胡麻油與山葵調成的醬汁。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "燻鮭魚丼飯/零技術又美味的生魚片料理🍣",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24951783"
  },
  {
    "id": "d1-196",
    "tier": 1,
    "num": 349,
    "name": "歐式麵包四吃",
    "analysis": "歐式麵包表面劃刀但不切斷，均勻塗抹融化奶油後以烤箱兩百度回烤五分鐘至外酥內軟，並搭配搗碎的胡椒鹽核桃、初榨橄欖油、巴薩米克醋與黑橄欖四種配料享用。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "Enjoyable Bread 麵包四吃",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23894804"
  },
  {
    "id": "d1-197",
    "tier": 1,
    "num": 350,
    "name": "照燒雪花牛",
    "analysis": "洋蔥切絲與高湯、清酒及味醂煮滾後轉中小火煮五分鐘至軟甜，再加入醬油、薑汁與雪花牛肉片拌勻續煮三分鐘熟透，起鍋可撒白芝麻。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "照燒雪花牛",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17013642"
  },
  {
    "id": "lazy-202",
    "tier": 1,
    "num": 351,
    "name": "叉燒咖哩拉麵（一鍋到底懶人版）",
    "isLazy": true,
    "analysis": "一鍋加水與香菇中火煮軟後直接投入寬拉麵與市售咖哩塊加蓋悶煮，再放入現成厚切叉燒與雞蛋續悶五分鐘，最後放紫菜小火略煮起鍋。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "叉燒咖哩拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15898255"
  },
  {
    "id": "d1-198",
    "tier": 1,
    "num": 352,
    "name": "日式牛丼",
    "analysis": "牛小排切小片、洋蔥切絲；熱鍋先將洋蔥與薑泥炒軟出香，下牛肉拌炒至變色，再倒入日式醬油、糖、味醂、米酒與清水煮至熟透略收汁，淋在白飯上擺放生蛋黃。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "牛丼",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25890372"
  },
  {
    "id": "d1-199",
    "tier": 1,
    "num": 353,
    "name": "蛋花湯麵",
    "analysis": "滾水中先下貢丸與魚丸煮熟，再依序投入茼蒿、瘦肉片、黃麵與雞蛋煮成蛋花，最後以鹽與味精調味盛碗。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蛋花湯麵 by 粿哥的好味道👅",
    "recipeUrl": "https://icook.tw/recipes/486423"
  },
  {
    "id": "d1-200",
    "tier": 1,
    "num": 354,
    "name": "黑胡椒毛豆",
    "analysis": "將冷凍毛豆入滾水搭配八角與月桂葉煮約 3 至 5 分鐘至熟並徹底瀝乾。趁熱拌入黑胡椒粗粒、少許鹽與香油提香即可盛盤。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "黑胡椒毛豆",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26401082"
  },
  {
    "id": "d1-201",
    "tier": 1,
    "num": 355,
    "name": "火腿蛋營養三明治",
    "analysis": "小黃瓜刨薄片加鹽抓拌殺青靜置後擠乾水分，並以室溫軟化奶油拌勻糖粉製成甜奶油抹醬。平底鍋煎熟金黃蛋皮並微烤吐司，分層抹醬夾入蛋皮、黃瓜片、火腿與起司後去邊斜切。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【元氣早餐】營養三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24992636"
  },
  {
    "id": "lazy-206",
    "tier": 1,
    "num": 356,
    "name": "迷你起司薄餅（半成品懶人版）",
    "isLazy": true,
    "analysis": "以市售水餃皮取代自製餅皮，表面刷上融化奶油並鋪撒適量起司絲。放入預熱 180°C 烤箱烘烤 5 至 10 分鐘至金黃酥脆，出爐淋上蜂蜜增添鹹甜風味。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "水餃皮「迷你起士薄餅」酥酥脆脆好涮嘴！！",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26683933"
  },
  {
    "id": "lazy-207",
    "tier": 1,
    "num": 357,
    "name": "奶油玉米鮭魚炊飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白米洗淨加水並拌入玉米粒罐頭，鮭魚腹切除邊刺切大塊，以胡椒粉與米酒抓醃後入鍋煎至表面上色。將鮭魚鋪於米上以電鍋一般行程煮熟，起鍋趁熱拌入奶油與日式萬用調味粉。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "奶油玉米鮭魚飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25358417"
  },
  {
    "id": "lazy-208",
    "tier": 1,
    "num": 358,
    "name": "酸菜打拋拌麵醬（調理醬簡化版）",
    "isLazy": true,
    "analysis": "先將酸菜乾炒去除水分後加油炒香，再炒散絞肉並加入酸菜與冰糖續炒。改以市售打拋粉快速賦味，起鍋前拌入九層塔炒出香氣即成拌麵肉醬。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "打拋醬·拌面",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24980774"
  },
  {
    "id": "lazy-209",
    "tier": 1,
    "num": 359,
    "name": "茄汁鯖魚滑蛋蓋飯（半成品懶人版）",
    "isLazy": true,
    "analysis": "洋蔥切細絲、蔥白蔥綠分開切花，先以中火炒軟洋蔥與蔥白後，倒入市售茄汁鯖魚罐頭、少許水與鮮味炒手煮沸。拌入生菜絲並淋入蛋液煮至蛋白略凝固，撒上蔥綠淋於白飯即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "罐頭料理-茄汁鯖魚蓋飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25670138"
  },
  {
    "id": "d1-202",
    "tier": 1,
    "num": 360,
    "name": "椒鹽雞肉花生吐司",
    "analysis": "雞胸肉擦乾水分切片並撒椒鹽粉調味，依序將雞蛋與雞胸肉片煎至熟透。吐司烤 3 分鐘後抹上花生醬，夾入煎蛋、醃小黃瓜與椒鹽雞肉即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "椒鹽雞肉花生吐司",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26729205"
  },
  {
    "id": "d1-203",
    "tier": 1,
    "num": 361,
    "name": "韓式泡菜豆腐鍋",
    "analysis": "蒜頭與洋蔥切片炒香後，加入韓式泡菜與醃過的雞腿肉拌炒，再加水與基礎調味料轉小火煮開。依序下豆腐、冬粉、青菜與雞蛋煮熟，可視喜好加起司片融化提香。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泡菜豆腐鍋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25230454"
  },
  {
    "id": "d1-204",
    "tier": 1,
    "num": 362,
    "name": "蘋果煎蛋生菜越南麵包",
    "analysis": "生菜洗淨瀝乾、蘋果切片，越式麵包送入烤箱烘烤 3 分鐘增脆，並以平底鍋煎熟雞蛋。烤好的麵包塗抹花生醬，依序夾入生菜、煎蛋與蘋果片即完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "炸烤": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蛋生菜越南麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26529436"
  },
  {
    "id": "d1-205",
    "tier": 1,
    "num": 363,
    "name": "香菇燒蓮藕",
    "analysis": "蓮藕去皮切片後先以滾水短燙約 10 秒撈起，香菇洗淨切片備用。擦乾鍋面起油鍋爆香蒜末，下蓮藕片以鹽、料酒與少許水拌炒，待將熟時加入香菇炒熟裝盤。",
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
    "recipeTitle": "香菇燒蓮藕（家常菜）（簡單料理）（快速料理）（便當菜）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16507054"
  },
  {
    "id": "lazy-210",
    "tier": 1,
    "num": 364,
    "name": "咖啡巴斯克乳酪蛋糕（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "奶油乳酪拌順後依序拌入細砂糖、分次蛋液、過篩玉米澱粉、濃縮即溶咖啡液與鮮奶油成滑順麵糊。倒入 6 吋模震出氣泡，改以氣炸鍋 200°C 烤 5 分鐘轉 180°C 烤 15 分鐘，放涼冷藏過夜定型。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "咖啡巴斯克乳酪蛋糕┃氣炸鍋料理 by Arthur's Home",
    "recipeUrl": "https://icook.tw/recipes/448218"
  },
  {
    "id": "lazy-211",
    "tier": 1,
    "num": 365,
    "name": "老菜脯雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "老菜脯洗淨泡水 15 至 20 分鐘降低鹹度，土雞腿冷水下鍋中小火走活水去雜質洗淨。鍋內鋪入老菜脯、拍蒜、雞肉、香菇與薑片加水煮滾後，移入電鍋以外鍋 2 杯水燉煮，起鍋以鹽與少許米酒提味。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "老菜脯雞湯～溫暖自然好喝 by 以食為樂趣的料理人妻",
    "recipeUrl": "https://icook.tw/recipes/496360"
  },
  {
    "id": "lazy-212",
    "tier": 1,
    "num": 366,
    "name": "小松菜番茄烘蛋（微波懶人版）",
    "isLazy": true,
    "analysis": "雞蛋打散加入少許豆漿與鹽拌勻，排入切段小松菜與番茄片並讓食材均勻沾裹蛋液。以微波爐中高火加熱 3 至 4 分鐘取代爐火或烤箱烘烤，迅速凝熟成菜。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "微波爐便當菜 小松菜烘蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16603283"
  },
  {
    "id": "lazy-213",
    "tier": 1,
    "num": 367,
    "name": "法式起司吐司（懶人簡化版）",
    "isLazy": true,
    "analysis": "將高低筋麵粉、糖、鹽、檸檬汁、水與酵母粉依序投入專用內缽，啟動水波爐自動烘焙行程一鍵完成揉麵發酵與烘烤。途中依提示投入切丁加工乳酪，烤畢脫模放涼切片。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "法國起司吐司麵包｜過熱水蒸氣烤箱微波爐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17064526"
  },
  {
    "id": "lazy-214",
    "tier": 1,
    "num": 368,
    "name": "冬瓜排骨蛤蜊湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "排骨先汆燙去除血水雜質，冬瓜切塊、蛤蜊清水浸泡備用。將全部食材加水投入電鍋，外鍋加 1.5 杯水蒸煮並燜 10 分鐘取代顧火煲湯，起鍋以米酒與鹽巴調味。",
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
    "recipeTitle": "冬瓜排骨蛤蜊湯 by 新手村😘",
    "recipeUrl": "https://icook.tw/recipes/494698"
  },
  {
    "id": "d1-206",
    "tier": 1,
    "num": 369,
    "name": "全素花生芽沙茶湯麵",
    "analysis": "花生芽搓除種皮並與小白菜、紅蘿蔔切適口大小；先熱油炒香紅蘿蔔，加水與素沙茶醬拌勻蓋鍋燜煮。依序下麵條、小白菜、花生芽及生豆包、豆皮加鹽燜熟即可上桌。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "這次花生芽花生芽沙茶湯麵 by 素食先生vegan220206",
    "recipeUrl": "https://icook.tw/recipes/496249"
  },
  {
    "id": "lazy-215",
    "tier": 1,
    "num": 370,
    "name": "韓式辣味噌牛肉湯（調理醬簡化版）",
    "isLazy": true,
    "analysis": "以市售韓國湯底包兌水煮滾省去熬湯與調醬工序，放入無骨牛小排、凍豆腐與高麗菜中小火煮熟，並可依口味撒入韓式辣椒粉與鮮味炒手微調。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式辣味增牛肉湯 （快速簡單料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16348469"
  },
  {
    "id": "d1-207",
    "tier": 1,
    "num": 371,
    "name": "麻油薑絲煎蛋",
    "analysis": "先以香油煸香薑絲，再倒入黑麻油打入雞蛋，加入砂糖、米酒、枸杞與少許水煮滾。依喜好掌控火候煎至半熟流心或全熟即可起鍋。",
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
    "recipeTitle": "麻油煎蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26877283"
  },
  {
    "id": "d1-208",
    "tier": 1,
    "num": 372,
    "name": "雞腿排蛋總匯三明治",
    "analysis": "生菜洗淨擦乾，吐司微煎上色，再分別以中小火煎蛋並以小火將雞腿排兩面煎至微焦全熟。將四片吐司塗抹沙拉醬分層夾入煎蛋、生菜與雞腿排，以保鮮膜包緊壓實後切半。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雞腿排蛋三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26823210"
  },
  {
    "id": "lazy-219",
    "tier": 1,
    "num": 373,
    "name": "桂花蜜芝麻湯圓（半成品懶人版）",
    "isLazy": true,
    "analysis": "市售冷凍芝麻湯圓免解凍直接入滾水輕推防沾底，煮至浮起後轉小火續煮 5 至 6 分鐘至熟透。另將市售桂花蜜以熱水沖開激發香氣，盛入湯圓即可享用。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "桂花蜜湯圓 by 水瓶貓 ü",
    "recipeUrl": "https://icook.tw/recipes/497282"
  },
  {
    "id": "lazy-220",
    "tier": 1,
    "num": 374,
    "name": "檸檬烤蝦（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "鮮蝦洗淨剪開蝦背去腸泥，檸檬榨汁並搭配魚露將蝦拌勻入味。鋪入氣炸鍋撒上黑胡椒粒與鹽巴，設定 170°C 氣炸 10 分鐘取代傳統烤製。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "氣炸鍋料理-檸檬烤蝦 by 維比料理筆記",
    "recipeUrl": "https://icook.tw/recipes/438489"
  },
  {
    "id": "lazy-221",
    "tier": 1,
    "num": 375,
    "name": "港式花生醬西多士（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "去邊吐司塗抹花生醬夾合，各面充分浸泡於蛋奶液約 10 分鐘吸飽汁液。表面噴油後改以氣炸鍋 180 至 185°C 氣炸 10 至 15 分鐘並中途翻面取代油炸，出鍋放奶油與蜂蜜。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "西多士(氣炸鍋)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25482149"
  },
  {
    "id": "lazy-222",
    "tier": 1,
    "num": 376,
    "name": "南瓜濃湯（懶人簡化版）",
    "isLazy": true,
    "analysis": "南瓜去皮切小塊與洋蔥塊、水、鹽及黑白胡椒投入調理機，啟動濃湯米糊模式一鍵自動煮打至滑順。完成後拌入奶油與香料粉並撒南瓜籽點綴。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "南瓜濃湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26630880"
  },
  {
    "id": "lazy-223",
    "tier": 1,
    "num": 377,
    "name": "壽喜燒洋蔥炒雞肉（調理醬簡化版）",
    "isLazy": true,
    "analysis": "洋蔥切粗絲入油鍋爆香炒出甜味，加入切薄片的去骨雞胸肉同炒。淋入市售和風壽喜燒鍋醬免自行配醬，快速拌炒至雞肉熟透即可盛盤。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "十分鐘上菜-壽喜鍋醬炒洋蔥雞肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25240573"
  },
  {
    "id": "d1-209",
    "tier": 1,
    "num": 378,
    "name": "秋葵炒蛋（風味變奏）",
    "analysis": "秋葵洗淨去蒂切薄片，雞蛋打散加鹽調味。先下秋葵加少許鹽炒熟，再淋入蛋液快速翻炒至八分熟關火盛起，保持蛋體滑嫩。",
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
    "recipeTitle": "秋葵炒蛋（低醣生酮餐）（家常菜）（便當菜）（10分鐘快速料理）（簡單料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16542152"
  },
  {
    "id": "lazy-224",
    "tier": 1,
    "num": 379,
    "name": "味噌美乃滋鮭魚（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將醬油、美乃滋與砂糖或味噌調勻塗抹於鮭魚片表面，以氣炸鍋 150°C 氣炸 12 至 14 分鐘並中途翻面，省去開火煎烤與控油步驟。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "簡易氣炸鮭魚—懶人",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24949491"
  },
  {
    "id": "lazy-226",
    "tier": 1,
    "num": 380,
    "name": "豆漿麵包布丁（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "吐司剪塊與葡萄乾鋪入容器，淋上以雞蛋與豆漿 1:2 調勻的蛋奶液充分浸潤。以氣炸鍋 160°C 烘烤 8 分鐘取代烤箱隔水烤，確認底部蛋液凝固後放上新鮮莓果點綴。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸麵包布丁",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25445815"
  },
  {
    "id": "lazy-227",
    "tier": 1,
    "num": 381,
    "name": "自製脆薯（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "馬鈴薯去皮切均勻粗條，泡水去澱粉後冷水煮滾續煮五分鐘並靜置晾乾表面。拌入油、鹽與胡椒粉後以氣炸鍋 200°C 氣炸並適時翻面至金黃酥脆。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "自製脆薯(氣炸鍋)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/10577721"
  },
  {
    "id": "d1-210",
    "tier": 1,
    "num": 382,
    "name": "火腿酪梨蛋三明治",
    "analysis": "將切碎酸黃瓜與水煮蛋搗碎拌入美乃滋，酪梨加海鹽壓泥；依序於烤吐司間夾入蛋沙拉、酪梨泥與火腿片，包覆保鮮膜定型後對切固定盛盤。",
    "reqs": {
      "刀工": 1,
      "調味": 1,
      "塑形": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "火腿酪梨蛋三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24037720"
  },
  {
    "id": "lazy-229",
    "tier": 1,
    "num": 383,
    "name": "紅豆紫米芋頭粥（豆漿機懶人版）",
    "isLazy": true,
    "analysis": "紅豆、紫米洗淨並將芋頭切小塊，一同放入豆漿機加水至刻度線，啟動粥品模式烹煮約四十二分鐘。完成後趁熱拌入黑糖調味即可食用。",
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
    "recipeTitle": "紅豆紫米芋頭粥~豆漿機食譜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25432710"
  },
  {
    "id": "d1-211",
    "tier": 1,
    "num": 384,
    "name": "塔香野生蛤蜊",
    "analysis": "先將蒜末、蔥白與薑絲下鍋煸香，加入蠔油、糖、米酒與少許水煮滾。放入蛤蜊與蔥綠加蓋燜至開殼，起鍋前淋香油、撒胡椒粉並拌入九層塔炒香。",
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
    "recipeTitle": "塔香野生蛤蜊",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25557648"
  },
  {
    "id": "d1-212",
    "tier": 1,
    "num": 385,
    "name": "無麩質紅扁豆麵包",
    "analysis": "紅扁豆浸泡隔夜瀝乾後，與鹽、孜然粉、泡打粉、洋車前子草殼、水及橄欖油以調理機打勻成糊。倒入烤模靜置十分鐘待草殼吸水，再以 190°C 烘烤一小時並完全放涼後切片。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅扁豆麵包（無麵粉無麩質）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25926619"
  },
  {
    "id": "lazy-231",
    "tier": 1,
    "num": 386,
    "name": "日式味噌燉蘿蔔（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白蘿蔔去皮切厚圓塊並於雙面劃刀，與嫩薑片、清水及溶散的味噌一同放入電鍋內鍋，外鍋加一杯水蒸煮。跳起後試味並靜置十五分鐘使湯味滲透，再補半杯外鍋水續蒸至透軟。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式味增燉蘿蔔（家常燉菜）（便當菜）（清冰箱料理）（簡單料理）（電鍋料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16543748"
  },
  {
    "id": "d1-213",
    "tier": 1,
    "num": 387,
    "name": "鷹嘴豆炒饅頭",
    "analysis": "饅頭蒸熱切塊沾少許蛋液，先入鍋煎至兩面酥脆盛起備用。另將剩餘蛋液與熟鷹嘴豆、玉米粒拌勻下鍋炒至半熟，再倒回酥脆饅頭翻炒均勻，起鍋可撒海苔酥或白芝麻提香。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鷹嘴豆炒饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25363112"
  },
  {
    "id": "d1-214",
    "tier": 1,
    "num": 388,
    "name": "日式牛丼（風味變奏）",
    "analysis": "熱鍋炒軟洋蔥後加入醬油、味醂與清水煮出湯底，放入牛五花肉片以小火短煮三至五分鐘避免肉質變柴，最後拌入少許奶油略微收汁即可淋飯享用。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式牛丼",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25511631"
  },
  {
    "id": "d1-215",
    "tier": 1,
    "num": 389,
    "name": "泡菜牛肉親子丼",
    "analysis": "熱鍋炒軟洋蔥絲後放入牛肉片翻炒變色，再加入韓式泡菜、泡菜汁與醬油拌勻入味。維持中小火將蛋液由外向內螺旋淋入，待蛋液半凝固滑嫩時直接蓋於熱白飯上並撒蔥花。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "泡菜牛肉親子丼飯 by 倩",
    "recipeUrl": "https://icook.tw/recipes/496971"
  },
  {
    "id": "d1-216",
    "tier": 1,
    "num": 390,
    "name": "枸杞絲瓜蛤蜊",
    "analysis": "蛤蜊加鹽冷藏吐沙至少一小時，枸杞泡水、絲瓜切塊備用。鍋中下油鋪入薑段、絲瓜、蛤蜊與枸杞，淋米酒加蓋中火燜煮至蛤蜊開殼即可盛盤。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "枸杞絲瓜蛤蜊 by 那那 煮什麼？",
    "recipeUrl": "https://icook.tw/recipes/481596"
  },
  {
    "id": "d1-217",
    "tier": 1,
    "num": 391,
    "name": "鴨肉丸湯麵",
    "analysis": "將杏鮑菇切滾刀塊、高麗菜與黑輪洗淨切配，另鍋水滾轉中小火點水煮熟寬版麵條約七分鐘撈起。取湯鍋放入鴨肉丸、黑輪、杏鮑菇、高麗菜與清水煮滾後小火續煮十分鐘，加鹽調味再淋入麵碗即可。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鴨肉丸湯麵 by 葉子",
    "recipeUrl": "https://icook.tw/recipes/490855"
  },
  {
    "id": "lazy-234",
    "tier": 1,
    "num": 392,
    "name": "烤肉醬雞翅（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將生鮮雞翅以市售烤肉醬抓醃均勻並冷藏醃漬隔夜入味，排入鋪有烘焙紙的氣炸鍋中，以 170°C 定溫氣炸二十至二十五分鐘至熟透上色。",
    "reqs": {
      "備料": 1,
      "炸烤": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸烤肉醬雞翅：烤肉醬新吃法，輕鬆氣炸香烤雞翅🍖",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24086771"
  },
  {
    "id": "d1-218",
    "tier": 1,
    "num": 393,
    "name": "韓式泡菜涼拌豬肉沙拉",
    "analysis": "洋蔥直切細絲泡冰水去嗆味，香菜與金針菇切段後，依序於同一鍋滾水中汆燙金針菇與豬肉片。將洋蔥絲與香菜拌鹽與香油鋪底，依序放上金針菇、豬肉片並以韓式泡菜鋪頂即可。",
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
    "recipeTitle": "Korean Kimchi Pork Salad 韓式泡菜涼拌豬肉沙拉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25186782"
  },
  {
    "id": "d1-219",
    "tier": 1,
    "num": 394,
    "name": "鮭魚優格醬",
    "analysis": "紫洋蔥切丁泡冷水去辛辣瀝乾，鮭魚先煎脆魚皮再去皮煎至兩面金黃靜置；以叉子撥碎魚肉，與希臘優格、檸檬汁、黃芥末籽醬、紅椒粉、黑胡椒及洋蔥丁拌勻並以鹽微調鹹淡。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鮭魚優格醬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25430823"
  },
  {
    "id": "d1-220",
    "tier": 1,
    "num": 395,
    "name": "燻鮭魚胡麻脆餅",
    "analysis": "洋蔥餅乾以乾熱鍋略烘 20 秒回脆，燻鮭魚切寬條捲成花瓣狀；依序於餅乾上鋪羅勒葉、胡麻醬、鮭魚捲與西洋芹碎，最後滴上等比例調勻的莓果醋與橙酒增香。",
    "reqs": {
      "刀工": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "下酒小點心",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17206032"
  },
  {
    "id": "d1-221",
    "tier": 1,
    "num": 396,
    "name": "咖哩豚肉丼飯",
    "analysis": "先煎兩顆荷包蛋鋪在白飯上，原鍋續炒洋蔥細絲與薄豬肉片；加入少許水將咖哩塊煮化並略微煨煮收濃，熄火淋於飯面即完成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "十分鐘上菜-咖哩豚肉丼飯 by ching",
    "recipeUrl": "https://icook.tw/recipes/493989"
  },
  {
    "id": "lazy-236",
    "tier": 1,
    "num": 397,
    "name": "杏仁千層酥派（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "以市售冷凍酥皮取代傳統開酥工序，退冰切寬條後厚抹蛋白、糖粉與檸檬汁調勻的糖霜並撒上杏仁粒，入預熱烤箱以 170°C 烘烤 25 分鐘至膨鬆酥脆。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "超簡易♫杏仁千層酥派❤",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2054920"
  },
  {
    "id": "lazy-237",
    "tier": 1,
    "num": 398,
    "name": "寶寶巴斯克蛋糕（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "以希臘優格、雞蛋與麵粉三樣食材混合攪勻取代傳統乳酪糊，過篩倒入烤模後直接以氣炸鍋 320°F 定溫烘烤 20 分鐘即可完成。",
    "reqs": {
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "寶寶巴斯克蛋糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26949333"
  },
  {
    "id": "lazy-239",
    "tier": 1,
    "num": 399,
    "name": "脆瓜苦瓜雞湯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "苦瓜去籽去白囊切塊，雞小腿以薑片米酒滾水汆燙去血沫洗淨；將雞肉、苦瓜、薑片、脆瓜與醬汁、米酒加水入鍋，改以電鍋外鍋 2 杯水免顧火燉煮，起鍋再補脆瓜視鹹淡微調。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "瓜瓜雞湯（脆瓜苦瓜）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25986081"
  },
  {
    "id": "d1-222",
    "tier": 1,
    "num": 400,
    "name": "地瓜蔬果早餐拼盤",
    "analysis": "地瓜刷洗乾淨以電鍋外鍋 1.5 杯水蒸熟，雞蛋水煮 8 分鐘沖冷水剝殼；將洗淨的蓮霧、草莓與地瓜、水煮蛋及醃小黃瓜一同整齊盛盤。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "統籌": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "地瓜蔬果早餐拼盤",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25461590"
  },
  {
    "id": "lazy-240",
    "tier": 1,
    "num": 401,
    "name": "原味貓掌雞蛋糕（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "以市售鬆餅粉搭配鮮奶與全蛋拌勻成簡易麵糊，分兩次倒入塗油貓掌烤盤，運用氣炸烤箱先 100°C 烤 5 分鐘定底再 150°C 烤 15 分鐘完成脫模。",
    "reqs": {
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸烤箱｜原味貓掌雞蛋糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24885053"
  },
  {
    "id": "d1-223",
    "tier": 1,
    "num": 402,
    "name": "茄子鮓蠔油煮地瓜葉乾",
    "analysis": "地瓜葉乾以滾水汆燙 1 分鐘回軟並沖洗擰乾切小段；小鍋煮沸蒜碎、茄子鮓、酒、味醂與蠔油出香，加入昆布柴魚高湯再下地瓜葉乾邊拌邊收汁。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "茄子鮓蠔油煮地瓜葉乾",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25268788"
  },
  {
    "id": "d1-224",
    "tier": 1,
    "num": 403,
    "name": "菜心牛肉粥",
    "analysis": "白米洗淨加水慢煮成濃稠白粥，依序投入牛肉片、薑片、菜心粒與木耳煮熟，最後以鹽簡單調味即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "菜心牛肉粥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25354466"
  },
  {
    "id": "d1-225",
    "tier": 1,
    "num": 404,
    "name": "日式牛丼（風味變奏 2）",
    "analysis": "洋蔥順紋切絲、柴魚片裝入滷包袋，與昆布醬油、味醂、清酒及水同鍋中小火煮約 10 分鐘至洋蔥半透明；下火鍋牛肉片快煮 1～2 分鐘即鋪於白飯上，撒蔥花與七味粉。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "究極美味牛丼",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26239932"
  },
  {
    "id": "d1-226",
    "tier": 1,
    "num": 405,
    "name": "味噌貢丸湯麵",
    "analysis": "滾水加少許鹽將拉麵煮至八分熟盛碗；另鍋以洋蔥、胡蘿蔔與薑片煮出蔬果清甜，下貢丸煮滾後再拌入味噌與砂糖煮沸，淋於麵條上即成。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "味增貢丸湯麵 by 德德",
    "recipeUrl": "https://icook.tw/recipes/490266"
  },
  {
    "id": "d1-227",
    "tier": 1,
    "num": 406,
    "name": "美乃滋煉乳煎蝦",
    "analysis": "大白蝦去殼挑除腸泥，熱油爆香蒜末與洋蔥丁後排入蝦仁兩面略煎並淋米酒煎至金黃熟透；起鍋前拌入奶油、煉乳、番茄醬與美乃滋均勻裹醬即可。",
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
    "recipeTitle": "簡單家常菜-美乃滋煉乳蝦蝦",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24311691"
  },
  {
    "id": "d1-228",
    "tier": 1,
    "num": 407,
    "name": "蝦籽拌麵",
    "analysis": "蝦子麵餅入滾水煮 2～3 分鐘散開，取半數煮麵湯加鰹魚汁煮沸熄火點麻油使麵條沾裹鹹香；濾出麵條排於燙青菜旁，最後撒上蝦籽增鮮。",
    "reqs": {
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蝦籽拌麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22599214"
  },
  {
    "id": "lazy-243",
    "tier": 1,
    "num": 408,
    "name": "海鮮拉麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "以市售包裝拉麵搭配甜不辣與蟹腿棒簡化備料，先煎一顆酥脆荷包蛋，另煮沸湯水依序投入拉麵、火鍋料、鮮蝦、油蔥酥與青菜，起鍋前以醬油與鹽調味。",
    "reqs": {
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "海鮮拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26597232"
  },
  {
    "id": "d1-229",
    "tier": 1,
    "num": 409,
    "name": "鴨肉炒菠菜",
    "analysis": "鴨肉洗淨切薄片、蒜頭切粗末；中火熱油爆香蒜末後下鴨肉炒至變色，再轉大火快炒菠菜至軟化斷生並以鹽拌勻盛盤。",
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
    "recipeTitle": "好市多鴨肉炒波菜 by 小蕊媽媽",
    "recipeUrl": "https://icook.tw/recipes/469506"
  },
  {
    "id": "lazy-244",
    "tier": 1,
    "num": 410,
    "name": "韓式辣味炒泡麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "使用市售韓式泡麵與內附醬料包簡化調味，麵體水煮 4 分鐘備用；另鍋中小火煸香豬肉片與洋蔥蔬菜，加水、泡麵醬料包與少許米酒拌炒後關火拌入麵條與生蒜提香。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "炒辛拉麵 by M0’s lazy room",
    "recipeUrl": "https://icook.tw/recipes/486656"
  },
  {
    "id": "lazy-245",
    "tier": 1,
    "num": 411,
    "name": "法式豬肉高麗菜（懶人簡化版）",
    "isLazy": true,
    "analysis": "豬肩肉切約 0.5 公分薄片以鹽、胡椒醃漬 30 分鐘並淋橄欖油，蔬菜入塑膠袋搖勻；全數鋪盤撒小茴香、胡椒與起司後，交由過熱水蒸氣烤箱內建自動行程一鍵烹調完成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "法式豬肉高麗菜｜過熱水蒸氣烤箱微波爐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22617285"
  },
  {
    "id": "d1-230",
    "tier": 1,
    "num": 412,
    "name": "杏鮑菇親子丼",
    "analysis": "洋蔥切絲少油炒軟後加水、薄鹽醬油與味醂煮滾，依序投入去骨雞腿肉與杏鮑菇煮熟；淋入太白粉水輕勾薄芡，再均勻淋上蛋液略加熱即關火凝出滑蛋，盛蓋於白飯並撒蔥花。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "親子丼",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26573242"
  },
  {
    "id": "d1-231",
    "tier": 1,
    "num": 413,
    "name": "柚香鳳梨炒木耳",
    "analysis": "黑木耳與鳳梨切片、薑切絲；熱油中火爆香薑絲與黑木耳，加入鳳梨片快炒後以柚子醋醬汁、鳳梨汁、鹽與少許水拌煮收汁即可起鍋。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "炒鳳梨木耳 by patty",
    "recipeUrl": "https://icook.tw/recipes/496943"
  },
  {
    "id": "d1-232",
    "tier": 1,
    "num": 414,
    "name": "鮭魚玉子雜炊",
    "analysis": "鮭魚抹鹽醃漬 15 分鐘吸乾水分後煎至兩面金黃，去皮剔刺剝成小塊；原鍋煸香鴻喜菇加水、干貝高湯粉、醬油與胡椒煮滾，下白飯與鮭魚煮至合意濃稠度，淋入蛋液靜置凝固再撒蔥花拌勻。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鮭魚玉子雜炊",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24998682"
  },
  {
    "id": "d1-233",
    "tier": 1,
    "num": 415,
    "name": "蒜苗番茄鯖魚蔬菜湯",
    "analysis": "冷鍋橄欖油爆香蒜苗並炒出牛番茄丁香氣，下高麗菜略炒加蓋燜軟後拌入茄汁鯖魚罐頭、白胡椒與鰹魚粉；沖入熱開水大火煮滾 3 分鐘，起鍋前點綴蒜綠即成。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "運動後的宵夜~~蒜苗蕃茄鮪魚蔬菜湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17294334"
  },
  {
    "id": "d1-234",
    "tier": 1,
    "num": 416,
    "name": "地瓜稀飯",
    "analysis": "地瓜洗淨去皮切塊，與熟白米飯和適量清水同鍋煮滾後續煮 5 分鐘並略燜至地瓜鬆軟、米湯滑稠。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "地瓜稀飯-食在簡單",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24756329"
  },
  {
    "id": "lazy-246",
    "tier": 1,
    "num": 417,
    "name": "桂圓紅茶花朵小湯圓（微波懶人版）",
    "isLazy": true,
    "analysis": "市售紅白小湯圓沾水拼黏成花朵造型並冷凍 20 分鐘定型後滾水煮浮；改以鋁箔包紅茶搭配桂圓乾微波加熱 2 分鐘作甜湯底，將湯圓花放入即成。",
    "reqs": {
      "蒸燉": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "脆上的麥香紅茶小湯圓花",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27026880"
  },
  {
    "id": "d1-235",
    "tier": 1,
    "num": 418,
    "name": "馬鈴薯黃瓜番茄蛋沙拉（風味變奏）",
    "analysis": "小黃瓜切片撒鹽抓醃去生水，馬鈴薯蒸熟趁熱壓碎；與水煮蛋、小番茄、美乃滋、黑胡椒粒及義式香料混合拌勻即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "馬鈴薯黃瓜蕃茄蛋沙拉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26986958"
  },
  {
    "id": "lazy-247",
    "tier": 1,
    "num": 419,
    "name": "海鮮濃湯麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "以市售海鮮濃湯粉加水煮沸作底，直接下麵條煮 3 分鐘後再放入蛤蜊、鮮蝦與香菇同煮 4 分鐘至熟，盛碗撒蔥花與七味粉即可。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "海鮮濃湯麵 by Emma",
    "recipeUrl": "https://icook.tw/recipes/490187"
  },
  {
    "id": "d1-236",
    "tier": 1,
    "num": 420,
    "name": "健康五色粥",
    "analysis": "紅黃彩椒洗淨切丁、豬肉絲先水煮熟，再將蒸好的白飯加 8 杯水與蔬菜、肉絲同鍋煮成粥，最後加鹽、小魚乾與蔥提鮮。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "健康五色粥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26459842"
  },
  {
    "id": "lazy-248",
    "tier": 1,
    "num": 421,
    "name": "咖哩豆腐丼飯（電鍋懶人版）（風味變奏）",
    "isLazy": true,
    "analysis": "將板豆腐切 2～3 公分塊狀鋪入深碗，淋上現成咖哩醬汁，以電鍋外鍋加水蒸至跳起入味後直接淋在白飯上享用。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "咖喱豆腐丼飯 / 清冰箱 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/494947"
  },
  {
    "id": "d1-237",
    "tier": 1,
    "num": 422,
    "name": "香煎櫛瓜",
    "analysis": "櫛瓜洗淨切約 2 公分厚圓片，以鹽、白胡椒與橄欖油輕抓拌勻，中火熱鍋平鋪煎至雙面金黃微酥並保留內裡多汁。",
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
    "recipeTitle": "宵夜下酒菜必備！一煎入魂 家常味 Juicy 煎櫛瓜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24676448"
  },
  {
    "id": "d1-238",
    "tier": 1,
    "num": 423,
    "name": "貓王熱壓吐司",
    "analysis": "平底鍋乾煎吐司微焦並原鍋煎脆培根瀝油，吐司厚抹花生醬夾入培根與香蕉段，再以融化奶油配鍋鏟輕壓慢煎至雙面金黃酥脆，對切搭配溏心蛋與青花菜盛盤。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "答應我，花生控一定要試這道貓王熱壓吐司！",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26804877"
  },
  {
    "id": "d1-239",
    "tier": 1,
    "num": 424,
    "name": "蛤蜊絲瓜湯",
    "analysis": "絲瓜去皮切厚片，熱油爆香蝦皮與薑絲後下絲瓜拌炒，沖入開水加蓋燜煮 3～5 分鐘，再下蛤蜊與米酒煮至開殼，以鹽調味並撒蔥花。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蛤蠣絲瓜湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25608964"
  },
  {
    "id": "d1-240",
    "tier": 1,
    "num": 425,
    "name": "照燒蜂蜜雞翅",
    "analysis": "熱鍋免加油將二節雞翅煎至雙面略為焦黃逼油，倒入水、醬油與蜂蜜小火熬煮至醬汁黏稠裹附即完成。",
    "reqs": {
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
    "recipeTitle": "照燒蜂蜜雞翅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17308011"
  },
  {
    "id": "d1-241",
    "tier": 1,
    "num": 426,
    "name": "日式鰹魚肉片湯麵",
    "analysis": "以水、鰹魚和露、醬油與高湯粉煮成日式湯底，依序放入娃娃菜、香菇、蔥段、蟹肉條與豬五花薄片煮熟，另鍋煮好麵條撈入湯中加白胡椒試味煮滾。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式鰹魚肉片湯麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26590841"
  },
  {
    "id": "lazy-250",
    "tier": 1,
    "num": 427,
    "name": "白醬鮮菇蛤蜊麵（調理醬簡化版）",
    "isLazy": true,
    "analysis": "麵條水煮撈起拌油備用；小火炒香蒜末與鴻禧菇，加水煮滾燙熟蛤蜊與花椰菜先取出，原鍋溶入市售白醬料理塊後回鍋拌煮麵條，以鹽與黑胡椒調味並擺回蛤蜊。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "湯汁": 1,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "白醬菇菇蛤蜊彩虹麵 by Feng  Lin",
    "recipeUrl": "https://icook.tw/recipes/494650"
  },
  {
    "id": "lazy-251",
    "tier": 1,
    "num": 428,
    "name": "千層蝴蝶酥（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "市售冷凍起酥皮略回溫後兩面撒砂糖壓實，左右向中央兩次對摺並冷藏 10 分鐘定型，切 1 公分厚片留間距排盤，以 180～190°C 翻面烤至雙面金黃酥脆。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "♡宛の烘培好”食“光 ✿ 千層蝴蝶酥餅乾",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2080081"
  },
  {
    "id": "d1-242",
    "tier": 1,
    "num": 429,
    "name": "川菜黑嚕嚕",
    "analysis": "蔥切花、蒜切末、皮蛋壓碎；熱油大火炒香絞肉並爆香蒜末，嗆米酒加醬油、蠔油與白胡椒粉炒至上色，倒入皮蛋與蔥花大火拌炒均勻即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "川菜黑嚕嚕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26975111"
  },
  {
    "id": "d1-243",
    "tier": 1,
    "num": 430,
    "name": "涼拌茄子",
    "analysis": "茄子整條洗淨入蒸鍋蒸 20 分鐘至熟透，放涼後手撕成條，撒上蔥花淋白醋、豉油與糖調勻的醬汁，最後澆淋熱油激香拌勻。",
    "reqs": {
      "火候": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌茄子",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24956305"
  },
  {
    "id": "d1-244",
    "tier": 1,
    "num": 431,
    "name": "塔香玉米雞肉餅",
    "analysis": "雞胸肉切小塊加醬油、素蠔油、胡椒鹽與清水以調理機攪打均勻，拌入太白粉鎖水再混入玉米粒、九層塔碎與香油，捏成圓餅狀以中小火兩面煎至金黃微焦。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "塔香玉米雞肉餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26825893"
  },
  {
    "id": "lazy-253",
    "tier": 1,
    "num": 432,
    "name": "紙包台灣鯛時蔬（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "台灣鯛魚片擦乾順紋切塊撒椒鹽，置於烘焙紙上鋪市售綜合蔬菜包與燒烤調味粉折捲密封，先以氣炸鍋 180°C 氣炸 15 分鐘，拆開紙包再 190°C 續烤 3～5 分鐘。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸紙包台灣鯛蔬菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27002201"
  },
  {
    "id": "lazy-254",
    "tier": 1,
    "num": 433,
    "name": "椒鹽凍豆腐（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "板豆腐切小塊冷凍 2 小時以上自製凍豆腐，退冰輕擠水分後拌裹葵花油與胡椒鹽靜置 20 分鐘，入氣炸鍋以 180°C 烤 15 分鐘再視上色轉 190°C 續烤 5 分鐘至金黃酥脆。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸椒鹽凍豆腐｜自製凍豆腐&凍豆腐料理",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26937870"
  },
  {
    "id": "lazy-255",
    "tier": 1,
    "num": 434,
    "name": "海鮮蝦餅佐柚子醋（半成品懶人版）",
    "isLazy": true,
    "analysis": "鮮蝦打成泥塊狀與市售花枝漿混合，均勻鋪夾於沾水疊合的雙層越南米紙之間定型，平底鍋煎至外皮酥脆與內餡熟透，佐柚子醋沾食。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "海鮮蝦餅佐柚子醋 by 張寧倢",
    "recipeUrl": "https://icook.tw/recipes/497396"
  },
  {
    "id": "d1-245",
    "tier": 1,
    "num": 435,
    "name": "酸筍蛤蜊排骨湯",
    "analysis": "排骨先汆燙去血水，蒜頭去膜、酸筍略洗；鍋中先煮排骨與酸筍 20 分鐘，再加蒜頭續煮 5 分鐘，最後下蛤蜊煮開並以鹽與白胡椒粉調味。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "酸筍蛤蜊排骨湯 by 阿娘喂",
    "recipeUrl": "https://icook.tw/recipes/495621"
  },
  {
    "id": "d1-246",
    "tier": 1,
    "num": 436,
    "name": "石頭火鍋佐和風柚香沾醬",
    "analysis": "中火依序炒香蒜末、洋蔥絲與肉片後先盛出肉片，倒入高湯大火煮滾並加白菜蓋鍋燉至軟甜；同步以柚子醋、醬油、糖、香油配香菜辣椒調成和風沾醬。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "「柚子醋」和風沾醬（含石頭火鍋湯底作法） by 不一樣的手路菜",
    "recipeUrl": "https://icook.tw/recipes/497158"
  },
  {
    "id": "d1-247",
    "tier": 1,
    "num": 437,
    "name": "雞肉親子丼",
    "analysis": "雞腿肉抓鹽皮朝下煎至微變色，下洋蔥與蔥白炒軟後加水、醬油與味醂煮滾，均勻淋入蛋液略晃鍋身待將熟時撒蔥綠起鍋。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "雞肉丼飯 by 家庭主婦營養煮",
    "recipeUrl": "https://icook.tw/recipes/496859"
  },
  {
    "id": "d1-248",
    "tier": 1,
    "num": 438,
    "name": "番茄滑蛋丼飯",
    "analysis": "先以電鍋煮好五穀雜糧飯，將牛番茄切一口大小、青蔥切段；不沾鍋冷油小火慢煮番茄至微糊化，加辣味番茄醬與蔥段炒勻後倒入調味蛋液，由外往內緩推成柔嫩滑蛋鋪於熱飯上。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "番茄滑蛋丼飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26486481"
  },
  {
    "id": "d1-249",
    "tier": 1,
    "num": 439,
    "name": "柚子醋煎豆皮簡餐",
    "analysis": "分別蒸熟栗子南瓜、煮熟水煮蛋並洗瀝萵苣，再煮一鍋花枝丸海帶芽清湯；平底鍋少油小火將豆皮兩面煎香切塊，與蔬果蛋及酸種麵包組盤後淋柚子醋並撒上烘焙蕎麥粒。",
    "reqs": {
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚子醋豆皮簡餐 by Emily Liu",
    "recipeUrl": "https://icook.tw/recipes/497409"
  },
  {
    "id": "d1-250",
    "tier": 1,
    "num": 440,
    "name": "白芝麻燙菠菜",
    "analysis": "嫩菠菜修剪紅根、逐葉剝開泡水換洗瀝乾，全程維持同方向擺放；滾水蓋鍋汆燙 1.5 分鐘至斷生，夾起整齊對折盛盤並撒上白芝麻即可。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "統籌": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "燙菠菜 / 簡單家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24283267"
  },
  {
    "id": "lazy-257",
    "tier": 1,
    "num": 441,
    "name": "千層薄餅肉餡一口酥（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將豬絞肉與洋蔥末、薑末、蛋黃及醬油、糖、鹽、胡椒拌勻成餡，以市售千層薄餅皮包覆成鍋貼狀；表面噴油後送入氣炸鍋 180°C 烘烤 12 至 15 分鐘至金黃酥脆。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸千層薄餅一口酥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/11129745"
  },
  {
    "id": "d1-251",
    "tier": 1,
    "num": 442,
    "name": "清蒸高麗菜",
    "analysis": "高麗菜洗淨切大片或粗絲置於耐熱碗中，加少許水並可先拌入鹽昆布；電鍋外鍋加水預先空鍋加熱至大量冒蒸氣，再快速放入高麗菜計時蒸 4 至 6 分鐘取出拌香油與白芝麻。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸高麗菜 (蒸氣鍋口感強化)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25607077"
  },
  {
    "id": "d1-252",
    "tier": 1,
    "num": 443,
    "name": "涼拌香菜鮮蝦皮",
    "analysis": "水滾關小火快速汆燙鮮蝦皮瀝乾，再以大火滾水先燙香菜根部後全株汆燙約 10 秒並立即過冷飲用水冰鎮；香菜擠乾去根切 1 公分小段，拌入鹽、味精、蝦皮與香油即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香菜拌鮮蝦皮",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25080260"
  },
  {
    "id": "d1-253",
    "tier": 1,
    "num": 444,
    "name": "草莓巧克力脆片熱壓吐司",
    "analysis": "將草莓切片，牛奶吐司折置於熱壓機中，依序抹上果醬並放上巧克力麥片與草莓片；扣緊上蓋熱壓約 2.5 至 3 分鐘至外層酥脆封邊即可。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "草莓巧克力脆片熱壓吐司",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24937140"
  },
  {
    "id": "lazy-258",
    "tier": 1,
    "num": 445,
    "name": "千層杏仁酥（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "將市售冷凍酥皮切分三等份並以叉子均勻戳孔，刷上拌勻糖粉的全蛋液後鋪上杏仁片；以 180°C 先烤 8 分鐘再翻面烤 3 分鐘，出爐撒糖粉完成。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "千層杏仁酥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/12113691"
  },
  {
    "id": "d1-254",
    "tier": 1,
    "num": 446,
    "name": "蒜炒地瓜葉",
    "analysis": "地瓜葉摘撕粗纖維洗淨瀝乾，蒜瓣拍碎去膜切末；小火爆香蒜末並先下鹽，放入地瓜葉轉中小火不蓋鍋以長筷快速翻炒至葉片變軟翠綠起鍋。",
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
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "炒地瓜葉 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/495304"
  },
  {
    "id": "d1-255",
    "tier": 1,
    "num": 447,
    "name": "酥烤火腿起司三明治",
    "analysis": "吐司去邊後鋪上對半切開的火腿片與起司片，撒黑胡椒並擠美乃滋，對折以牙籤固定成型；表面刷少許蛋液，放入氣炸鍋 180°C 烘烤 5 至 6 分鐘至表皮酥脆、起司融化。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸鍋「火腿起士三明治」簡單又好吃。",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25351049"
  },
  {
    "id": "lazy-259",
    "tier": 1,
    "num": 448,
    "name": "果醬千層酥（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "將室溫微軟的冷凍起酥片均切四等份，於對角劃出切口後交叉摺疊壓實並於中央填入果醬；送入預熱小烤箱烘烤約 10 至 15 分鐘至膨脹金黃酥脆。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "果醬千層酥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/10094165"
  },
  {
    "id": "lazy-261",
    "tier": 1,
    "num": 449,
    "name": "花生叻沙海鮮小火鍋（懶人簡化版）",
    "isLazy": true,
    "analysis": "在研磨臼將蒜頭與蝦米搗碎，拌入咖哩粉、香茅粉、市售泰式調味粉與顆粒花生醬成簡易叻沙底；熱水鍋依耐煮順序下現成火鍋組時蔬、菇類與冬粉，再拌融叻沙底、炸豆皮、椰奶、熟白蝦與蛤蠣並以魚露提鮮。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "花生叻沙鮮蝦蛤蠣蔬菜小火鍋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24239088"
  },
  {
    "id": "d1-256",
    "tier": 1,
    "num": 450,
    "name": "薑絲菠菜炒鮭魚",
    "analysis": "菠菜切段，鮭魚切塊以米酒與鹽略醃 10 分鐘；熱鍋少油爆香薑絲後下鮭魚塊炒至表面上色，再入菠菜、水與調味料拌勻加蓋燜軟起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "波菜鮭魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25383531"
  },
  {
    "id": "d1-257",
    "tier": 1,
    "num": 451,
    "name": "烤香料馬鈴薯時蔬",
    "analysis": "小馬鈴薯與洋蔥切塊、櫛瓜切厚片放入烤盤，淋橄欖油並撒綜合烤雞香料與黑胡椒粒拌勻；送入預熱 170°C 烤箱烘烤至馬鈴薯熟透微焦。",
    "reqs": {
      "刀工": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清冰箱料理 - 烤香料馬鈴薯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24787839"
  },
  {
    "id": "d1-258",
    "tier": 1,
    "num": 452,
    "name": "焗烤燒肉三角飯糰",
    "analysis": "以醬油與二砂調勻拌入白飯，利用三角飯糰模具夾入燒肉片壓緊成型並脫模；送入烤箱兩面各烤 15 分鐘定型上色，最後鋪上起司絲續烤 10 分鐘至融化微焦。",
    "reqs": {
      "炸烤": 1,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "焗烤燒肉三角飯糰（宵夜）（點心）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14849366"
  },
  {
    "id": "lazy-262",
    "tier": 1,
    "num": 453,
    "name": "鮭魚鴻喜菇炊飯（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白米洗淨加水放入電鍋內鍋，依序鋪上洋蔥絲、鴻喜菇與鮭魚塊並淋醬油、米酒、鹽及柴魚粉；直接按下煮飯鍵至跳起即完成一鍋炊飯。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鮭魚菇菇炊飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25398603"
  },
  {
    "id": "lazy-263",
    "tier": 1,
    "num": 454,
    "name": "水餃水煮蛋便當（半成品懶人版）",
    "isLazy": true,
    "analysis": "冷水下市售冷凍水餃以漏杓輕推防沾並於水滾後點冷水煮熟放涼，另煮全熟水煮蛋沖冷水剝殼對切；搭配回溫冷凍花椰菜、過鹽水蘋果片與辣椒醬油沾料裝盒成便當。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "水餃家常便當",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26661445"
  },
  {
    "id": "d1-259",
    "tier": 1,
    "num": 455,
    "name": "優格小黃瓜醬",
    "analysis": "小黃瓜刨絲並以廚房紙巾吸乾多餘水分，新鮮薄荷葉與蒔蘿切碎；將優格與檸檬汁拌勻後，加入小黃瓜絲、香草碎與鹽充分混勻即成清爽沾醬。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "中東餐2-優格小黃瓜醬tzatziki",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24987647"
  },
  {
    "id": "lazy-264",
    "tier": 1,
    "num": 456,
    "name": "優格蛋糕（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "雞蛋打勻依序拌入砂糖、無糖優格與過篩鬆餅粉成免打發麵糊，倒入噴油的電子鍋內鍋輕敲排氣；以無壓白米模式炊煮 45 至 60 分鐘，並用竹籤插入測試中心熟透。",
    "reqs": {
      "蒸燉": 1,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "電子鍋「優格蛋糕」口感濕潤、好簡單。",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26873013"
  },
  {
    "id": "lazy-265",
    "tier": 1,
    "num": 457,
    "name": "焗烤奶油娃娃菜（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "爆香蒜末後依序炒熟肉片、杏鮑菇、香菇與娃娃菜，加水加蓋燜軟後溶入市售奶油白醬塊與牛奶拌勻；盛入耐熱容器鋪上馬茲瑞拉乳酪絲，以氣炸鍋 200°C 焗烤 6 分鐘上色。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "炸烤": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "氣炸鍋料理-焗烤奶油娃娃菜 by Shin Yi Huang",
    "recipeUrl": "https://icook.tw/recipes/482944"
  },
  {
    "id": "lazy-266",
    "tier": 1,
    "num": 458,
    "name": "香烤鮭魚排（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "鮭魚以日式醬油、海鹽與黑胡椒醃漬 5 至 10 分鐘，切塊的櫛瓜與玉米筍入氣炸內鍋噴油調味墊底；將鮭魚擺於蔬菜上方以 180°C 氣炸 20 分鐘並中途翻面至外酥內嫩。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "炸烤": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香烤鮭魚排～氣炸鍋料理",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24937408"
  },
  {
    "id": "d1-260",
    "tier": 1,
    "num": 459,
    "name": "醬煮茄子",
    "analysis": "茄子對切再切段後泡白醋水防氧化，將醬油、味醂、米酒、香油、糖、胡椒與水煮滾成醬汁；放入茄子以中小火燜煮至軟嫩入味並略收汁。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "醬煮茄子",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24863540"
  },
  {
    "id": "lazy-267",
    "tier": 1,
    "num": 460,
    "name": "古早味芋頭鹹粥（豆漿機懶人版）",
    "isLazy": true,
    "analysis": "白米洗淨，與切塊芋頭、紅蘿蔔、芹菜、泡發香菇絲及豬肉絲一併投入豆漿機，加入油蔥酥、蒜頭酥、五香粉、胡椒與鹽並加水至刻度線；啟動粥品模式約 42 分鐘全自動煮成綿密鹹粥。",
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
    "recipeTitle": "古早味芋頭粥~豆漿機食譜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25432435"
  },
  {
    "id": "lazy-268",
    "tier": 1,
    "num": 461,
    "name": "日式白味噌烤鮭魚（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "拌勻白味噌、米酒與味醂成醃醬，均勻塗抹於洗淨擦乾的鮭魚兩面並冷藏醃漬 8 小時以上；放入氣炸鍋以 180°C 先烤 10 分鐘，取出翻面續烤 10 分鐘即可。",
    "reqs": {
      "備料": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "日式鮭魚（氣炸鍋料理） by sandra宅在家的幸福料理",
    "recipeUrl": "https://icook.tw/recipes/449439"
  },
  {
    "id": "d1-261",
    "tier": 1,
    "num": 462,
    "name": "蛋煎金針菇",
    "analysis": "金針菇去根平切後撕成扁平片狀，浸入拌有香鬆或碎海苔的蛋液完整沾附；平底鍋潤油後中小火煎至兩面金黃定型，撒胡椒鹽與香料粉提味。",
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
    "recipeTitle": "蛋煎金針菇",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26875408"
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
    "id": "d2-128",
    "tier": 2,
    "num": 149,
    "name": "涼拌黃瓜",
    "analysis": "黃瓜削皮拍裂切塊後灑鹽殺青去水並瀝乾；熱油炸香花椒撈出，趁熱潑入蒜片與辣椒激香，再調入醬油、烏醋與糖拌勻。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "涼拌黃瓜 by 🐈‍⬛",
    "recipeUrl": "https://icook.tw/recipes/495546"
  },
  {
    "id": "d2-129",
    "tier": 2,
    "num": 150,
    "name": "奶油烤杏鮑菇",
    "analysis": "杏鮑菇切滾刀塊，先以平底鍋乾煎逼出多餘水分並煎至上色，再拌入蒜末、奶油、蠔油、日式醬油、黑胡椒與香料，入烤箱 180°C 烘烤 15 分鐘。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 2,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶油烤杏鮑菇-簡單好做的居酒屋料理 by Chef Cheng",
    "recipeUrl": "https://icook.tw/recipes/471132"
  },
  {
    "id": "d2-130",
    "tier": 2,
    "num": 151,
    "name": "咖哩蝦仁炒飯",
    "analysis": "紫洋蔥與紅蘿蔔切丁、鮮蝦去殼去腸泥切段，先煎蛋鬆並炒香蔬菜與蝦仁；再以小火將咖哩粉炒香成糊，倒入冷飯炒散無結塊後回鍋配料加鹽拌勻。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "咖哩蝦仁炒飯 by 小磨坊",
    "recipeUrl": "https://icook.tw/recipes/492221"
  },
  {
    "id": "d2-131",
    "tier": 2,
    "num": 152,
    "name": "沙茶炒牛肉乾麵",
    "analysis": "寬麵水煮 7 分鐘瀝乾，牛肉片先快炒至表面熟化盛起；原鍋以油炒香沙茶與蒜末，再將麵條與牛肉回鍋，淋醬油、烏醋並拌入辣椒與蔥花快炒均勻。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "十分鐘上菜-沙茶炒牛肉乾麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26766092"
  },
  {
    "id": "d2-132",
    "tier": 2,
    "num": 153,
    "name": "酥炸溪蝦肉餅（風味變奏）",
    "analysis": "新鮮溪蝦反覆淘洗瀝乾，拌入白胡椒粉、蒜粉與麵粉使其黏合成團，入熱油鍋炸至雙面金黃酥脆後撈起瀝油。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "下酒菜-酥炸溪蝦全蝦肉餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26927077"
  },
  {
    "id": "lazy-81",
    "tier": 2,
    "num": 154,
    "name": "蔥肉包（電鍋懶人版）",
    "isLazy": true,
    "analysis": "中筋麵粉與酵母揉糰後借電鍋保溫完成兩段發酵，豬絞肉拌入蠔油、米酒、糖與蔥花冷藏入味；分糰擀皮包餡收口並以枸杞點綴，以電鍋外鍋一杯水蒸熟續燜 5 分鐘。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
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
    "recipeTitle": "蔥肉包 by 阿怡",
    "recipeUrl": "https://icook.tw/recipes/459128"
  },
  {
    "id": "d2-133",
    "tier": 2,
    "num": 155,
    "name": "滷豆腐海帶",
    "analysis": "炸豆腐先水煮 20 分鐘去油去豆腥，乾昆布略泡後捲起以牙籤固定再泡發；依序放入老滷汁煮滾轉小火，分別滷煮豆腐 30 分鐘與海帶 20 分鐘至入味軟化。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "蒸燉": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "滷味(豆腐和海帶) by 貓貓愛吃肉",
    "recipeUrl": "https://icook.tw/recipes/486336"
  },
  {
    "id": "d2-134",
    "tier": 2,
    "num": 156,
    "name": "韓式蔬菜煎餅",
    "analysis": "馬鈴薯與紅蘿蔔切絲並將馬鈴薯絲泡水去澱粉，連同洋蔥與蔥段拌入氣泡水粉漿；中小火兩面慢煎並補油至酥脆，置鐵網散氣後搭配韓式辣味沾醬食用。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "《韓式料理》蔬菜煎餅 by 老畢廚房",
    "recipeUrl": "https://icook.tw/recipes/417096"
  },
  {
    "id": "d2-135",
    "tier": 2,
    "num": 157,
    "name": "壽喜燒醬鮭魚",
    "analysis": "洋蔥切絲、蒜苗白切段，先將鮭魚煎至表面焦香後撥至一旁，續下蒜苗白與洋蔥絲炒香，最後倒入壽喜燒醬汁、少許水與胡椒鹽拌炒收味起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "壽喜燒醬鮭魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25269135"
  },
  {
    "id": "d2-136",
    "tier": 2,
    "num": 158,
    "name": "清蒸赤鯮",
    "analysis": "赤鯮洗淨劃刀擺盤，淋上破布子、蒜泥、蠔油、米酒與烏醋調成的醬汁，以 100°C 清蒸 12 至 15 分鐘至熟，出爐鋪生蔥絲與辣椒絲並澆淋熱油激香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "清蒸赤鯮 by 熱血煮婦Amy的實驗廚房",
    "recipeUrl": "https://icook.tw/recipes/495660"
  },
  {
    "id": "lazy-82",
    "tier": 2,
    "num": 159,
    "name": "川味麻辣肉末豆腐（懶人簡化版）",
    "isLazy": true,
    "analysis": "板豆腐切塊以中小火煎至兩面金黃盛起，原鍋炒散豬絞肉並以現成川味麻辣鍋醬炒香取代繁複辛香調料，加水煮滾後回鍋豆腐燒煮入味，起鍋撒蔥花即可。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "川味麻辣肉末豆腐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17264666"
  },
  {
    "id": "d2-137",
    "tier": 2,
    "num": 160,
    "name": "酥炸水餃皮包年糕",
    "analysis": "將年糕切成均勻小片，以市售水餃皮邊緣抹水包覆封口；起油鍋將開口面朝下先煎炸定型，翻面炸至金黃酥脆且年糕微膨後撈起瀝油即可趁熱享用。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "炸烤": 2,
      "塑形": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "👩🏻‍🍳油炸水餃皮包年糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24469335"
  },
  {
    "id": "d2-138",
    "tier": 2,
    "num": 161,
    "name": "乾煸四季豆",
    "analysis": "四季豆去絲折段並先滾水汆燙，豬肉切小丁煸炒出油盛起；續以底油將四季豆乾煸收水加鹽盛出，最後回鍋肉丁爆香蒜末與辣椒、嗆醬油炒香後合炒四季豆起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "乾煸四季豆",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17309044"
  },
  {
    "id": "d2-139",
    "tier": 2,
    "num": 162,
    "name": "香辣雞丁",
    "analysis": "去骨雞腿切丁以醬油、米酒、鹽與胡椒醃漬 1 小時，先以半煎炸煎至金黃盛起瀝油；原鍋爆香薑蒜末、花椒與擦乾的乾辣椒段，再回鍋雞丁翻拌均勻撒芝麻出鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "經典川菜之香辣雞丁 by Sa的料理小食堂",
    "recipeUrl": "https://icook.tw/recipes/477193"
  },
  {
    "id": "d2-140",
    "tier": 2,
    "num": 163,
    "name": "螞蟻上樹",
    "analysis": "冬粉冷水泡軟剪段、辛香料切細末，先煸炒豬絞肉至微金黃嗆醬油盛起；另起油鍋爆香薑蒜蔥與辣豆瓣醬，回鍋肉末與高湯煮滾後下冬粉拌炒收汁，起鍋點綴蔥綠香菜與辣油。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川菜｜螞蟻上樹 by Darling Tasty 🌿",
    "recipeUrl": "https://icook.tw/recipes/267282"
  },
  {
    "id": "d2-141",
    "tier": 2,
    "num": 164,
    "name": "蒼蠅頭",
    "analysis": "豆豉泡水去鹹、韭菜花切細丁、蒜與去籽辣椒切末；以香油炒香豆豉與蒜辣，下豬絞肉炒散至半熟，再分批放入韭菜花快炒並加少許水加蓋燜 10 秒，起鍋前調味即成。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川菜餐廳必點👉蒼蠅頭，好下飯 by 茶茶深夜食堂",
    "recipeUrl": "https://icook.tw/recipes/396312"
  },
  {
    "id": "d2-142",
    "tier": 2,
    "num": 165,
    "name": "柚香蜂蜜豆腐白玉",
    "analysis": "板豆腐壓過細篩後與水磨糯米粉及常溫水分次揉成柔軟麵糰，靜置鬆弛後分割搓圓，滾水煮至浮起續煮 2 分鐘撈起，搭配柚子醋與蜂蜜調成的酸甜沾醬享用。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "日式",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香蜂蜜豆腐白玉 by 愛料理の仟仟",
    "recipeUrl": "https://icook.tw/recipes/496960"
  },
  {
    "id": "d2-143",
    "tier": 2,
    "num": 166,
    "name": "綜合海鮮粥",
    "analysis": "竹筍與薑切絲並將蛤蜊吐沙及多樣海鮮洗淨，先以小火熬煮筍絲與薑絲 30 分鐘成鮮甜底湯，再轉大火依易熟度分批下肉絲、魚柳、中卷、蚵仔、蛤蜊與蝦子煮熟，淋入白飯撒蒜酥與胡椒粉即成。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "綜合海鮮粥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26611438"
  },
  {
    "id": "d2-144",
    "tier": 2,
    "num": 167,
    "name": "西洋菜玉米湯",
    "analysis": "陳皮泡軟刮除白囊去苦，豬後腿肉冷水小火焯去血水洗淨；與西洋菜、玉米、紅蘿蔔及蜜棗同入滾水鍋中，轉小火慢煲 1.5 至 2 小時後加鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【煲湯】西洋菜玉米湯 by 麵包碎碎念",
    "recipeUrl": "https://icook.tw/recipes/436420"
  },
  {
    "id": "d2-145",
    "tier": 2,
    "num": 168,
    "name": "蔓越莓柳橙蛋糕",
    "analysis": "油、糖、蛋與香草精打發後加入柳橙汁，分三次篩入粉類翻拌均勻並加入對切蔓越莓，入模以 180°C 烘烤約 55 至 60 分鐘至竹籤不沾黏，略涼後淋上現調柳橙糖霜即成。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔓越莓柳橙蛋糕 by 狗兒廚房",
    "recipeUrl": "https://icook.tw/recipes/497280"
  },
  {
    "id": "d2-146",
    "tier": 2,
    "num": 169,
    "name": "壽喜燒",
    "analysis": "板豆腐切塊先煎至兩面金黃盛起，另炒香洋蔥、蔥白與番茄後加入日式醬油、糖、柴魚與水成湯底，依序放入煎豆腐、香菇與白菜煨煮，最後涮入烏龍麵與肉片即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "壽喜燒 by wei",
    "recipeUrl": "https://icook.tw/recipes/473835"
  },
  {
    "id": "d2-147",
    "tier": 2,
    "num": 170,
    "name": "涼拌蘿鳳雙片",
    "analysis": "白蘿蔔去皮切薄片，以鹽抓醃殺青靜置十分鐘並擠乾澀水，先拌入少許砂糖維持脆口，再加入市售柚子醋醬汁、辣椒片與鳳梨薄片拌勻即可上桌。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌蘿鳳雙片",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27006476"
  },
  {
    "id": "d2-148",
    "tier": 2,
    "num": 171,
    "name": "三杯米血甜不辣",
    "analysis": "米血糕與甜不辣先分別汆燙備用，以中小火煸香薑片、蒜末與麻油後下米血糕及三杯醬汁小火燜煮，再加甜不辣續燜收汁，起鍋前轉大火下辣椒與九層塔快炒提香。",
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
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "三杯米血甜不辣 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/493674"
  },
  {
    "id": "d2-149",
    "tier": 2,
    "num": 172,
    "name": "貝里斯辣醬洋蔥燒牛肉",
    "analysis": "先將蔥切絲泡水備用，熱鍋下蒜末將牛五花片煎至上色後移至鍋邊炒軟洋蔥絲，暫時取出牛肉並於洋蔥中加入味醂、米酒與貝里斯辣醬拌勻，最後回鍋合炒並放上蔥絲點綴。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "洋蔥燒牛肉貝里斯辣醬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26403038"
  },
  {
    "id": "lazy-96",
    "tier": 2,
    "num": 173,
    "name": "西班牙海鮮燉飯（電子鍋懶人版）",
    "isLazy": true,
    "analysis": "鮮蝦去殼去腸泥後以蝦頭蝦殼炒香壓出蝦膏熬煮過濾成蝦高湯，於鑄鐵電子鍋炒香培根、番茄與白米後倒入高湯燜煮，再分階段鋪入鮮蝦與鮭魚塊藉餘熱燜熟，搭配熟章魚切片與義式香料擺盤。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西班牙海鮮燉飯-Vermicular by 兒醫四寶媽魚丸的懶人廚房",
    "recipeUrl": "https://icook.tw/recipes/496862"
  },
  {
    "id": "d2-150",
    "tier": 2,
    "num": 174,
    "name": "涼拌青椒鹽昆布",
    "analysis": "青椒去籽切細絲後入滾水汆燙一分鐘，撈起立即冰鎮並瀝乾水分，再加入鹽昆布、蒜泥、香油、七味粉、白芝麻與辣油充分拌勻即可享用。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌青椒鹽昆布",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26929717"
  },
  {
    "id": "d2-151",
    "tier": 2,
    "num": 175,
    "name": "起司印度烙餅佐肉醬",
    "analysis": "將烙餅粉與水拌勻蓋布醒麵三十分鐘，揉至光滑後分割擀開並包入起司，入鍋煎至兩面熟透，最後搭配罐頭牛肉肉醬食用。",
    "reqs": {
      "火候": 1,
      "煎炒": 1,
      "塑形": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "自製印度烙餅加肉醬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26386629"
  },
  {
    "id": "d2-152",
    "tier": 2,
    "num": 176,
    "name": "日式牛肉壽喜燒",
    "analysis": "先按比例調勻醬油、米酒、味醂與清水的壽喜燒醬汁，熱鍋爆香洋蔥與蔥白並炒出少量牛肉汁，倒入醬汁轉小火鋪入耐煮蔬材煮滾，再分批放入餘下牛肉片與蒟蒻煮熟。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 1
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "簡單煮壽喜燒",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16875683"
  },
  {
    "id": "d2-153",
    "tier": 2,
    "num": 177,
    "name": "豬排蔬菜湯麵",
    "analysis": "高麗菜與胡蘿蔔切絲，豬里肌敲打斷筋後以醬油、米酒、孜然粉與蓮藕粉抓醃上漿並煎至兩面金黃；另行煮熟麵條，再以高湯煮軟菜絲調味，最後組裝鋪上現煎豬排與蔥花。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "豬排蔬菜湯麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26768409"
  },
  {
    "id": "d2-154",
    "tier": 2,
    "num": 178,
    "name": "花旗參煲雞湯",
    "analysis": "雪耳泡發去蒂撕小朵瀝乾，熱鍋以水珠測試控溫後下油將雞腿肉煎至金黃，加入雪耳、花旗參、米酒與清水加蓋燉煮三十分鐘，起鍋前投入枸杞並以鹽調味。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "花旗參煲雞湯 by 大古鑄鐵",
    "recipeUrl": "https://icook.tw/recipes/452872"
  },
  {
    "id": "d2-155",
    "tier": 2,
    "num": 179,
    "name": "麻辣煮川式酸白菜",
    "analysis": "將自製泡酸白菜切段輕擰去多餘水分，取小鍋放入花椒粒、郫縣豆瓣醬、酒與味醂煮滾出香後下酸白菜拌裹，再倒入少許昆布柴魚高湯邊拌邊收汁即可。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "麻辣煮川式酸白菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25100323"
  },
  {
    "id": "d2-156",
    "tier": 2,
    "num": 180,
    "name": "川味豆干回鍋肉",
    "analysis": "冷鍋下橄欖油爆香蒜碎後，放入五花肉片與五香豆干拌炒出香，加入黑豆豉、醬油與紹興酒提味，最後下蒜苗、青椒、辣椒片與芹菜段快速合炒均勻即成。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川菜回鍋肉-豆油伯金美好醬油 by 豆油伯",
    "recipeUrl": "https://icook.tw/recipes/358563"
  },
  {
    "id": "d2-157",
    "tier": 2,
    "num": 181,
    "name": "韓式辣炸醬炒年糕",
    "analysis": "豬肉絲抓醃十分鐘、黃瓜與紅蘿蔔洋蔥切細丁，年糕煮軟後過冷水去黏液；中火炒香豬肉絲與春醬至溶油，續下蔬菜、韓式辣醬等調味料與年糕燉煮十分鐘，起鍋前以太白粉水勾芡收濃。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 1,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式辣炸醬炒年糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26880846"
  },
  {
    "id": "d2-158",
    "tier": 2,
    "num": 182,
    "name": "韓式辣炒年糕",
    "analysis": "先以韓式辣醬、辣椒粉、辣椒片、醬油、蜜糖與蒜蓉調勻辣醬，炒香洋蔥、蔥白與紅蘿蔔後加入年糕、高湯與辣醬加蓋煮十分鐘並防沾，再分批放入魚糕、高麗菜與蔥綠收濃起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式料理｜辣炒年糕 by Cherrypicked",
    "recipeUrl": "https://icook.tw/recipes/487145"
  },
  {
    "id": "d2-159",
    "tier": 2,
    "num": 183,
    "name": "港式甜豉油與芝麻醬",
    "analysis": "紅蔥頭切碎下油鍋爆香後熄火，拌入生抽、老抽、蠔油、冷開水與二砂至糖溶解並過濾放涼成甜豉油；另將芝麻醬、無糖花生醬與芝麻油混勻調配成港式腸粉淋醬。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "粵菜／閩菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "甜豉油、芝麻醬（港式腸粉淋醬）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17245294"
  },
  {
    "id": "lazy-102",
    "tier": 2,
    "num": 184,
    "name": "台式雞排（免油炸懶人版）",
    "isLazy": true,
    "analysis": "將雞胸肉片開降低厚度，以五香粉、白胡椒、蠔油、蒜末、米酒與雞蛋抓醃冷藏隔夜，兩面沾地瓜粉靜置返潮後，以平底鍋少油中小火各煎四分鐘並於起鍋前轉中火逼油，免油炸即可香酥多汁。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "免油炸雞排 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/488705"
  },
  {
    "id": "lazy-104",
    "tier": 2,
    "num": 185,
    "name": "韭菜盒（市售水餃皮簡化版）",
    "isLazy": true,
    "analysis": "將豆干切丁、韭菜切末並泡軟冬粉，依序炒香蛋碎、豆干丁與蝦皮調味並拌入冬粉放涼，再與韭菜末及麻油拌勻成餡；以三張市售水餃皮沾水疊擀取代揉麵，包餡收口後小火乾烙至各面金黃。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 1,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韭菜盒 （水餃皮應用） by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/485836"
  },
  {
    "id": "d2-160",
    "tier": 2,
    "num": 186,
    "name": "金沙香腸炒飯",
    "analysis": "先炒蛋並加入洋蔥丁、飛魚卵香腸、高麗菜絲、白飯與鹹蛋白拌炒盛出，原鍋再將鹹蛋黃炒至微焦起沙後倒回炒飯，加入蔥花與胡椒等調味料翻炒至粒粒分明。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "超美味金沙香腸炒飯 by 步步愛的小廚房❤️",
    "recipeUrl": "https://icook.tw/recipes/492651"
  },
  {
    "id": "d2-161",
    "tier": 2,
    "num": 187,
    "name": "韓式涼拌蛤蜊",
    "analysis": "將蔥花、蒜粒與大醬、韓式辣醬、魚露、細辣椒粉、香油及碎泡菜拌勻成韓式涼拌醬，去殼蛤蜊入滾水汆燙後以冷水降溫，再與醬汁拌勻冷藏入味即可食用。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式涼拌蛤蜊",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26372782"
  },
  {
    "id": "d2-162",
    "tier": 2,
    "num": 188,
    "name": "泰式酸辣涼拌什錦時蔬",
    "analysis": "將紅黃椒、馬鈴薯與黑木耳切絲並備妥蝦仁與九層塔，熱鍋下少許油依序炒熟馬鈴薯絲、黑木耳、紅黃椒與九層塔，最後拌入市售泰式酸辣醬並擠上檸檬汁提味。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泰式涼拌料理",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16216867"
  },
  {
    "id": "d2-163",
    "tier": 2,
    "num": 189,
    "name": "貝里斯酸辣海鮮熱炒",
    "analysis": "白蝦退冰去殼開背去腸泥並吸乾水分，熱鍋以蝦油與橄欖油爆香蒜末後中大火炒軟金針菇，淋入酸辣辣椒醬並下白蝦中火燒至轉紅，最後加入青江菜段與鹽大火快炒熟透。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "貝里斯酸辣蔬食海鮮熱炒 by 雪莉廚娘",
    "recipeUrl": "https://icook.tw/recipes/492358"
  },
  {
    "id": "d2-164",
    "tier": 2,
    "num": 190,
    "name": "香辣蒜頭蛤蜊雞湯",
    "analysis": "先乾煸泡發的香菇片出香，再下雞腿塊雞皮朝下配薑片與鹽煸出清澈雞油，續炒蒜頭、蔥白與乾辣椒並沿鍋邊嗆米酒，沖入香菇水與清水煮滾撈沫後小火燉二十分鐘，最後試味下蛤蜊以餘溫燜至剛開殼起鍋。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香辣蒜頭蛤蜊雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26906788"
  },
  {
    "id": "d2-165",
    "tier": 2,
    "num": 191,
    "name": "果香柚子醋醬雞佐蘿蔔泥",
    "analysis": "去骨雞腿肉擦乾切塊後裹地瓜粉靜置反潮，以半煎炸煎至表面金黃盛出；另起鍋將柚子醋醬汁與砂糖小火煮融，再下順紋洋蔥絲、蔬菜、雞肉與瀝乾蘿蔔泥拌勻收味。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "果香柚子醋醬雞佐蘿蔔泥 by 瑄 Hsuan",
    "recipeUrl": "https://icook.tw/recipes/497398"
  },
  {
    "id": "d2-166",
    "tier": 2,
    "num": 192,
    "name": "熱炒風紅椒蘑菇濃湯",
    "analysis": "紅甜椒與部分蘑菇先以平底鍋無油乾烙出焦香，再以奶油炒軟洋蔥並拌入麵粉與煙燻紅椒粉炒勻；加水與醬油小火燉煮 20 至 30 分鐘，離火拌入牛奶打成濃湯並以炒蘑菇與蔥絲點綴。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "熱炒風紅椒蘑菇濃湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16928239"
  },
  {
    "id": "d2-167",
    "tier": 2,
    "num": 193,
    "name": "柚香海鮮冬粉",
    "analysis": "鮮蝦去殼挑泥、透抽去軟骨外膜切塊後分批汆燙並過冷水保脆；另鍋煮熟冬粉與豬絞肉，最後與洋蔥絲、番茄及香菜拌入柚子醋、魚露與糖調成的酸甜涼拌醬汁。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 1,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "柚香海鮮冬粉 by 珍妮花",
    "recipeUrl": "https://icook.tw/recipes/496580"
  },
  {
    "id": "d2-168",
    "tier": 2,
    "num": 194,
    "name": "芋泥起司湯圓佐紅豆甜湯",
    "analysis": "紅豆以萬用鍋煮成甜湯，芋頭蒸熟壓泥拌入糖與牛奶後包入起司片成內餡；糯米糰取部分煮成粿粹揉合增加延展性，包餡搓圓後滾水煮熟浮起，盛入紅豆湯中即成。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "芋泥起司湯圓佐紅豆甜湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27019316"
  },
  {
    "id": "d2-169",
    "tier": 2,
    "num": 195,
    "name": "水煮牛",
    "analysis": "牛肉以米酒、蛋液、太白粉與香油抓醃上漿，鍋中爆香蒜薑末與豆瓣醬加水煮豆芽鋪底；牛肉另以熱水汆燙至八分熟鋪上，最後淋上熱油爆香的乾辣椒油並撒香菜。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川菜 水煮牛 by 張嘉凌",
    "recipeUrl": "https://icook.tw/recipes/266365"
  },
  {
    "id": "d2-170",
    "tier": 2,
    "num": 196,
    "name": "基隆廟口風沙茶羊肉滷飯佐黃金脆饅頭",
    "analysis": "羊肉片粗剁成丁抓米酒去腥，先煸香培根並炒香羊肉盛出；原鍋爆香蒜末與沙茶醬後回鍋加醬油膏、米酒與糖小火燉 15 分鐘並大火收汁，另將饅頭丁六面煎酥，搭配倒扣白飯與蔥花上桌。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "基隆廟口風沙茶羊肉滷飯佐黃金脆饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27018165"
  },
  {
    "id": "d2-171",
    "tier": 2,
    "num": 197,
    "name": "芒果優格奶酪布丁",
    "analysis": "將優格、鮮奶、鮮奶油與糖拌勻後加熱至 50°C，融入冷水泡軟的吉利丁片與新鮮芒果泥，倒入杯中冷藏 3 至 4 小時凝結，最後擠上希臘優格花並放芒果丁點綴。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "芒果優格奶酪布丁~水波爐料理 by 幸福彤話",
    "recipeUrl": "https://icook.tw/recipes/302016"
  },
  {
    "id": "d2-172",
    "tier": 2,
    "num": 198,
    "name": "義式檸檬香煎雞排",
    "analysis": "雞胸肉橫切薄片後調味並拍上薄層麵粉，以中小火兩面煎熟；倒入雞高湯小火略煮收出薄醬汁，起鍋前擠入檸檬汁並拌入酸豆提味。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "義式檸檬香煎雞排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16145128"
  },
  {
    "id": "lazy-114",
    "tier": 2,
    "num": 199,
    "name": "龍蝦濃湯海鮮燉飯（市售濃湯簡化版）",
    "isLazy": true,
    "analysis": "以市售龍蝦濃湯取代熬湯並先將白米蒸至三分熟放涼；鍋中先煸蝦頭出油再分段煎香蝦仁與透抽盛出，炒香洋蔥後拌炒米粒並分次加濃湯與水燜煮，途中蒸開蛤蜊並於起鍋前拌起司與海鮮合體。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "龍蝦濃湯海鮮燉飯 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/495478"
  },
  {
    "id": "d2-173",
    "tier": 2,
    "num": 200,
    "name": "台式蘿蔔糕",
    "analysis": "白蘿蔔刨絲後與泡發香菇絲、蝦皮、油蔥酥及五香胡椒炒香並加香菇水小火煨透，依含水量調配純在來米粉漿拌勻入模，足時蒸熟放涼定型後再切片乾煎至金黃酥香。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "塑形": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式蘿蔔糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27047978"
  },
  {
    "id": "d2-174",
    "tier": 2,
    "num": 201,
    "name": "濃白蒜頭蛤蜊雞湯",
    "analysis": "先以雞皮逼出雞油後將雞肉兩面大火煎至金黃，同鍋煎香蒜頭、洋蔥絲與蘑菇；保持大火嗆入米酒揮發酒氣，再沖入開水加蓋燉煮 30 分鐘至湯色濃白，起鍋前下蛤蜊煮開並加鹽調味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "濃白蒜頭蛤蜊雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16246777"
  },
  {
    "id": "d2-175",
    "tier": 2,
    "num": 202,
    "name": "米血糕（智慧糕）",
    "analysis": "紫糯米提前浸泡 3 小時以上，紫菜加水打成泥並與木薯粉水、紫糯米及鹽、白胡椒、香油拌勻；倒入墊烘焙紙的長模中火蒸 40 分鐘至中心黏實熟透，放涼脫模切塊即成。",
    "reqs": {
      "備料": 2,
      "火候": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "磅蛋糕模米血糕（智慧糕） by 薇琪吃好飽",
    "recipeUrl": "https://icook.tw/recipes/485880"
  },
  {
    "id": "d2-176",
    "tier": 2,
    "num": 203,
    "name": "鮪魚蔥燒滑蛋丼飯佐台式泡菜",
    "analysis": "小白菜切條以鹽抓醃殺青擠乾水分，拌入醋、糖、蒜末與辣椒粉冷藏成台式泡菜；另鍋炒香洋蔥加醬油與水，放入鮪魚塊略煮再淋蛋液至微凝固滑嫩即起鍋鋪於白飯上。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鮪魚蔥燒滑蛋丼飯佐醃製台式泡菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25259570"
  },
  {
    "id": "d2-177",
    "tier": 2,
    "num": 204,
    "name": "韓式辣豬手粉絲",
    "analysis": "豬手拔淨餘毛並冷水汆燙去血水，鍋中煸香蒜、薑蔥及花椒、八角、草果、桂皮後炒香蘿蔔，加入豬手、老抽、醬油、米酒與韓國辣醬燉煮 1 小時至軟爛，最後下粉絲煮至收汁。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式料理🍢韓式辣豬手粉絲 by janicoco.kitchen",
    "recipeUrl": "https://icook.tw/recipes/355851"
  },
  {
    "id": "d2-178",
    "tier": 2,
    "num": 205,
    "name": "肉絲蛋炒飯",
    "analysis": "豬肉絲先加太白粉與調味料抓醃上漿，白飯拌入蛋液利於炒散；熱鍋先炒半熟蛋，再爆香洋蔥蔥蒜並滑炒肉絲至八分熟，最後下蛋液白飯晃鍋炒至粒粒分明並拌入高麗菜與蔥綠調味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "肉絲蛋炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25545802"
  },
  {
    "id": "d2-179",
    "tier": 2,
    "num": 206,
    "name": "花生湯圓",
    "analysis": "先將糯米粉乾炒至熟，與花生醬、芝麻粉、奶粉及鹽拌勻冷凍定型成內餡；外皮以糯米粉加糖粉、奶粉分次加水揉勻並取部分煮熟作粿粹混揉，包入花生餡搓圓後滾水煮熟即成。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "花生湯圓",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26918113"
  },
  {
    "id": "d2-180",
    "tier": 2,
    "num": 207,
    "name": "香菇蒜頭雞煲湯",
    "analysis": "乾香菇泡發並保留香菇水，去骨雞腿排皮面朝下乾煎逼出雞油後炒香半數蒜頭與香菇；沖入香菇水與清水並加入白菜梗與剩餘配料小火燉 15 分鐘，再放劃刀紅棗與枸杞續燉 25 分鐘。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香菇蒜頭雞煲湯 by Berber's kitchen",
    "recipeUrl": "https://icook.tw/recipes/455474"
  },
  {
    "id": "d2-181",
    "tier": 2,
    "num": 208,
    "name": "台式炸醬麵",
    "analysis": "乾香菇泡發與豆干切細丁、菜脯泡洗去鹹，先起油鍋透過漏勺將蛋液炸成金黃蛋酥；原鍋炒散豬絞肉並依序爆香蒜末、糖、豆干、菜脯、香菇丁與三醬合炒，加香菇水小火煮 10 分鐘成炸醬，拌入麵條、豆芽、小黃瓜絲與蛋酥。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式炸醬(麵) by Even's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/495066"
  },
  {
    "id": "d2-182",
    "tier": 2,
    "num": 209,
    "name": "涼拌酸辣海鮮",
    "analysis": "寬冬粉煮熟過冷水鋪底，原水加米酒分批汆燙大蝦仁與透抽後立刻冰鎮保脆彈；以魚露、檸檬汁、甜辣醬、辣醬、糖及蒜辣末調成酸辣醬，先拌海鮮與小番茄冷藏入味再鋪上寬冬粉淋醬。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "涼拌酸辣海鮮 by 鄭恬",
    "recipeUrl": "https://icook.tw/recipes/491500"
  },
  {
    "id": "d2-183",
    "tier": 2,
    "num": 210,
    "name": "清蒸絲瓜海鮮",
    "analysis": "絲瓜去皮切厚片排盤放薑片並淋上米酒、鹽與鰹魚粉水，大滾蒸鍋先蒸 3 分鐘後鋪上蝦仁、魷魚圈與扇貝大火續蒸 30 秒並燜 30 秒，起鍋撒蔥花淋熱油激香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸絲瓜海鮮",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24623372"
  },
  {
    "id": "d2-184",
    "tier": 2,
    "num": 211,
    "name": "猴頭菇蟲草花螺片湯",
    "analysis": "乾猴頭菇去蒂反覆浸泡擠水洗去苦味再汆燙，螺片與蟲草花分時泡發、瘦肉冷水焯水；主料與薑片、蜜棗、淮山加水煮滾後轉小火慢煲 1.5 小時，最後分批下蟲草花與枸杞續煲 30 分鐘。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "湯汁": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "【港式煲湯】猴頭菇蟲草花螺片湯 by 珍珠",
    "recipeUrl": "https://icook.tw/recipes/428047"
  },
  {
    "id": "d2-185",
    "tier": 2,
    "num": 212,
    "name": "咖哩梅花豬",
    "analysis": "梅花豬修下肥油切塊，先小火煸出豬油依序翻炒馬鈴薯、紅蘿蔔、洋蔥與豬肉，蓋鍋小火燜 10 分鐘釋出蔬菜甜味；加水與蒜泥煮滾後放入咖哩塊與黑巧克力，沿鍋底推融至醬汁濃稠。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "咖哩梅花豬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26783717"
  },
  {
    "id": "d2-186",
    "tier": 2,
    "num": 213,
    "name": "白湯鮮魚拉麵",
    "analysis": "整尾午仔魚去鱗除內臟切段擦乾後兩面煎至金黃，先夾出數塊備用；原鍋煸香薑蔥並沖入滾開水與娃娃菜蓋煮 10 分鐘成濃白魚湯，同時另鍋煮熟拉麵盛碗，最後舀入魚湯與香煎魚塊。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白湯鮮魚拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25760191"
  },
  {
    "id": "d2-187",
    "tier": 2,
    "num": 214,
    "name": "麻油蒜爆蝦",
    "analysis": "大白蝦低溫解凍後修剪蝦鬚蝦腳並沿背剪開去腸泥；以少許油小火將蝦兩面煎香，再於鍋中挪出空位以黑麻油煸香蒜末與蔥白，撒黑白胡椒與鹽翻炒至蝦殼微酥，熄火拌入蔥綠與辣椒末即成。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "麻油蒜爆蝦 / 家常熱炒",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16844495"
  },
  {
    "id": "d2-188",
    "tier": 2,
    "num": 215,
    "name": "素三杯時蔬杏鮑菇",
    "analysis": "杏鮑菇切滾刀塊、彩椒與糯米椒切塊切段、薑切片；以黑麻油與香油小火煸香薑片，倒入時蔬加蓋燜熟，再下醬油、味醂、烏醋與香菇粉中火翻炒收汁。",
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
    "recipeTitle": "素炒三杯時蔬（杏鮑菇、糯米椒、青椒、紅椒）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24984905"
  },
  {
    "id": "d2-189",
    "tier": 2,
    "num": 216,
    "name": "海鮮麵",
    "analysis": "蛋液打散入油鍋炸成金黃蛋酥撈起；另鍋煮熟拉麵，續入蛋酥、鮮蝦、甜不辣、蟹腿棒與油蔥酥、醬油同煮至熟，起鍋前加蘿蔓並以鹽調味。",
    "reqs": {
      "火候": 2,
      "蒸燉": 1,
      "炸烤": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "海鮮麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26597241"
  },
  {
    "id": "d2-190",
    "tier": 2,
    "num": 217,
    "name": "滷味拼盤",
    "analysis": "鵝胗以鹽抓揉去腥後汆燙洗淨，豆干預先冷凍解凍助吸汁；小火煸香老薑片、辣豆瓣醬與五香粉，加入鵝胗、豆干、白煮蛋、萬用滷包與醬油小火加蓋滷 60 分鐘，搭滷汁香菜蒜辣沾醬享用。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "滷味拼盤 / 滷鵝胗",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16890426"
  },
  {
    "id": "d2-191",
    "tier": 2,
    "num": 218,
    "name": "古早味熱炒豬肝",
    "analysis": "豬肝先以沸水汆燙放涼後切薄片；小火熱麻油煸香薑絲、蒜末與辣椒避免麻油發苦，倒入豬肝片與醬油膏、香菜段快炒，起鍋前淋烏醋提香。",
    "reqs": {
      "刀工": 2,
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
    "recipeTitle": "十分鐘上菜-古早味熱炒豬肝",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25400681"
  },
  {
    "id": "d2-192",
    "tier": 2,
    "num": 219,
    "name": "洋蔥炒牛肉",
    "analysis": "牛小排以鹽、胡椒粉與柚子醋冷藏醃漬 40 分鐘；洋蔥切絲炒軟後，放入牛肉中火翻炒，續淋米酒與薄鹽醬油調味即可起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 1,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "洋蔥炒牛肉 by Hello Iris",
    "recipeUrl": "https://icook.tw/recipes/496721"
  },
  {
    "id": "d2-193",
    "tier": 2,
    "num": 220,
    "name": "海鮮米煎餅",
    "analysis": "白米煮熟放冷，蝦仁去腸泥、透抽切塊擦乾，洋蔥與高麗菜切細絲；中筋麵粉、雞蛋與冰水調成粉漿拌入冷飯與海鮮蔬菜，熱油攤平壓實，中小火兩面補油煎至金黃酥脆。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "美國米海鮮煎餅 by YPH",
    "recipeUrl": "https://icook.tw/recipes/496905"
  },
  {
    "id": "d2-194",
    "tier": 2,
    "num": 221,
    "name": "西洋菜玉米豬腱湯",
    "analysis": "陳皮泡軟刮除內側白囊、豬後腿肉冷水小火汆燙去血水沖淨；大鍋水滾後放入西洋菜、玉米、紅蘿蔔、蜜棗、陳皮與豬肉，轉小火煲煮 1.5 至 2 小時後加鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【煲湯】西洋菜玉米豬𦟌湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16891650"
  },
  {
    "id": "d2-195",
    "tier": 2,
    "num": 222,
    "name": "黃金XO醬炒飯",
    "analysis": "先以蛋黃將白飯抓勻裹覆，另起熱鍋中大火炒散全蛋與蛋白盛出；原鍋中火炒軟洋蔥丁後倒入蛋黃飯壓散炒至粒粒鬆爽，最後回鍋炒蛋並拌入 XO 醬、雞粉與蔥花炒勻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "黃金蝦XO醬炒飯 by Emma",
    "recipeUrl": "https://icook.tw/recipes/480629"
  },
  {
    "id": "d2-196",
    "tier": 2,
    "num": 223,
    "name": "黑糖酒釀烙餅",
    "analysis": "將酵母、酒釀、微溫水與黑糖拌勻後加入中筋麵粉攪拌成團，發酵 60 分鐘再拌入油脂；麵胚入鍋加蓋二次靜置 40 分鐘後，以小火慢烙翻面至兩面金黃熟透。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "黑糖酒釀烙餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26346958"
  },
  {
    "id": "d2-197",
    "tier": 2,
    "num": 224,
    "name": "辣豆腐蔥捲餅",
    "analysis": "中筋麵粉加泡打粉、水與奶油揉團醒麵後，分割撒蔥末搓圓擀平並乾烙成餅皮；板豆腐壓乾水分切塊煎至金黃，與炒軟洋蔥絲拌入辣椒醬炒勻，包入餅皮捲起享用。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "辣豆腐/咖喱蔥捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25219790"
  },
  {
    "id": "d2-198",
    "tier": 2,
    "num": 225,
    "name": "豬排紫米飯糰早餐盤",
    "analysis": "二層肉修除油膜後以五香醬油醃漬並裹地瓜粉返潮，小火慢煎兩面熟透再轉中火逼油搶酥；原鍋續煎櫛瓜，同步以電鍋炊熟紫米飯與蒸蛋，搭配生菜與水果組裝成早餐盤。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "早餐盤-豬排紫米飯糰 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/497272"
  },
  {
    "id": "d2-199",
    "tier": 2,
    "num": 226,
    "name": "素食香煎腐皮捲",
    "analysis": "香菇、黑木耳與洋蔥切絲同胡蘿蔔絲炒熟並以素蠔油調味成餡；以對剪豆腐皮包入蔬菜絲捲緊，塗抹太白粉水封口，再以中火平底鍋煎至兩面金黃香脆。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "粵菜／閩菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香煎腐皮卷(素食)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22564165"
  },
  {
    "id": "d2-200",
    "tier": 2,
    "num": 227,
    "name": "滷薄片豆干",
    "analysis": "薄片豆干洗淨後先入滾水汆燙 3 分鐘瀝乾；入鍋加香菇素蠔油、糖、白胡椒與清水煮滾，轉小火加蓋慢滷約 80 分鐘後熄火浸泡放涼入味。",
    "reqs": {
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
    "recipeTitle": "滷薄片豆干",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16535825"
  },
  {
    "id": "lazy-131",
    "tier": 2,
    "num": 228,
    "name": "大米發糕（電鍋懶人版）",
    "isLazy": true,
    "analysis": "白米浸泡 4 小時後加水以調理機打成米漿，拌入酵母、砂糖與中筋麵粉進行兩次發酵並消泡入模撒堅果，再以電鍋外鍋 2 杯水蒸熟，趁熱刷油放涼脫模。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "電鍋料理（大米發糕 by 李夏天",
    "recipeUrl": "https://icook.tw/recipes/484740"
  },
  {
    "id": "d2-201",
    "tier": 2,
    "num": 229,
    "name": "韓式海鮮煎餅",
    "analysis": "蝦仁擦乾切段，洋蔥、胡蘿蔔與高麗菜切細絲；韓式煎餅粉、酥炸粉與冰水調成帶狀粉漿後分批拌料入鍋攤薄，中火兩面補油煎至定型，最後中大火短時收脆並搭自調醋醬享用。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓式海鮮煎餅 by Bosh",
    "recipeUrl": "https://icook.tw/recipes/496627"
  },
  {
    "id": "d2-202",
    "tier": 2,
    "num": 230,
    "name": "客家湯圓",
    "analysis": "乾香菇泡軟切絲、蝦米泡洗，紅蔥頭切片煸至金黃成紅蔥酥，再依序爆炒肉絲、香菇、蝦米與紅蘿蔔絲調味；另鍋煮熟市售小湯圓並燙熟茼蒿，最後與熱湯、韭菜、紅蔥酥及香菜組合享用。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "客家湯圓 by 葳葳",
    "recipeUrl": "https://icook.tw/recipes/497238"
  },
  {
    "id": "d2-203",
    "tier": 2,
    "num": 231,
    "name": "清蒸鱸魚",
    "analysis": "鱸魚洗淨劃刀後以鹽水浸泡緊實肉質，大火蒸 10 至 12 分鐘並熄火燜熟、倒除腥水；同步爆香洋蔥與蔥薑絲熬煮過濾成蒸魚醬汁，最後鋪上新鮮三絲淋醬並澆熱香油。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸鱸魚-家的日常",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17065752"
  },
  {
    "id": "lazy-132",
    "tier": 2,
    "num": 232,
    "name": "南瓜雜糧小饅頭（預拌粉簡化版）",
    "isLazy": true,
    "analysis": "栗子南瓜去皮蒸熟取泥，與市售全穀饅頭預拌粉、酵母及清水揉至三光成團；一次發酵後排氣搓條切小塊，於蒸屜二次發酵 15 分鐘再上爐蒸 15 分鐘、熄火靜置 8 分鐘防塌皮。",
    "reqs": {
      "火候": 2,
      "蒸燉": 2,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "南瓜雜糧小饅頭（使用預拌粉製作）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26905124"
  },
  {
    "id": "d2-204",
    "tier": 2,
    "num": 233,
    "name": "牛腩煲湯南瓜盅",
    "analysis": "栗子南瓜橫切蒸至五分熟後挖空果肉成盅；牛腩與蔥薑蒜、滷包及調味料燉煮 1.5 小時至軟爛濃郁，續入紅白蘿蔔塊煮熟，最後盛入南瓜盅上桌。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "牛腩煲湯南瓜盅🎃 by 紅豆✨",
    "recipeUrl": "https://icook.tw/recipes/459337"
  },
  {
    "id": "lazy-133",
    "tier": 2,
    "num": 234,
    "name": "厚切梅花豬排（免油炸懶人版）",
    "isLazy": true,
    "analysis": "厚切梅花豬排以鹽與黑白胡椒冷藏醃漬，平底鍋小火加蓋兩面各煎 6 分鐘後夾出靜置鎖汁；原鍋續炒洋蔥粗絲並嗆入果醋，最後轉大火將豬排回鍋壓煎 50 秒搶酥上色。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免油炸厚切梅花豬排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17042506"
  },
  {
    "id": "d2-205",
    "tier": 2,
    "num": 235,
    "name": "安東辣燉雞",
    "analysis": "去骨雞腿切塊加米酒汆燙去腥，與醬油、素蠔油、韓式辣椒醬及黑糖先煮上色再加水燜燉；依序下紅蘿蔔、馬鈴薯與洋蔥燜熟，同步另鍋煮軟韓式冬粉，最後與韓式年糕同入鍋收汁。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "安東辣燉雞/韓式料理 by Helen（海倫小姐）",
    "recipeUrl": "https://icook.tw/recipes/493650"
  },
  {
    "id": "d2-206",
    "tier": 2,
    "num": 236,
    "name": "金沙燴餃",
    "analysis": "水餃煮熟備用，鹹蛋黃與蛋白分開切碎壓泥；熱油後轉微火將鹹蛋黃畫圈炒至融化起泡，再下蒜末、鹹蛋白與水餃輕拌均勻裹上金沙，最後微調鹽與香油起鍋。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "👩🏻‍🍳 金沙燴餃（鹹蛋炒水餃）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24047154"
  },
  {
    "id": "d2-207",
    "tier": 2,
    "num": 237,
    "name": "青江菜炒牛肉",
    "analysis": "牛肉切片以醬油、蠔油、米酒、太白粉與香油抓醃上漿 10 分鐘；熱鍋爆香蒜末後將牛肉片中小火滑炒至五分熟，續入青江菜段與少許清水快炒約 2 分鐘至熟透。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【炒】青江菜炒牛肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26314895"
  },
  {
    "id": "d2-208",
    "tier": 2,
    "num": 238,
    "name": "蘿蔔栗子蛤蜊雞煲湯",
    "analysis": "土雞腿先汆燙去血水，與白蘿蔔塊、栗子、乾干貝、香菇、薑蔥、當歸、杜仲、紅棗及米酒入鍋加水煮滾，轉中小火加蓋煲煮 20 分鐘；最後放入蛤蜊轉中大火煮至開口，加鹽調味即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "秋季暖胃｜蘿蔔栗子蛤蜊雞煲湯 by tingslife.com",
    "recipeUrl": "https://icook.tw/recipes/427593"
  },
  {
    "id": "d2-209",
    "tier": 2,
    "num": 239,
    "name": "原味豬腸粉",
    "analysis": "將在來米粉、澄粉、玉米粉、鹽、油與冷水調勻靜置成米漿，蒸盤抹薄油舀入薄層粉漿，大火足汽蒸 2 至 3 分鐘至起泡熟透；取出墊濕布以刮板捲成條狀切段，淋醬撒蔥花享用。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "塑形": 2
    },
    "tags": [
      "粵菜／閩菜",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "原味豬腸粉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17245280"
  },
  {
    "id": "d2-210",
    "tier": 2,
    "num": 240,
    "name": "鮮蝦炒飯",
    "analysis": "甜椒、辣椒與洋蔥切絲，白蝦分開蝦頭與蝦肉；熱鍋爆香蒜瓣、洋蔥、辣椒與蝦頭逼出蝦油香氣，續下甜椒、蛋液與蝦肉炒至上色，最後入白飯加鹽翻炒至乾爽微焦。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鮮蝦炒飯 by 娜娜的果腹小記",
    "recipeUrl": "https://icook.tw/recipes/492211"
  },
  {
    "id": "d2-211",
    "tier": 2,
    "num": 241,
    "name": "青椒牛肉",
    "analysis": "牛肉片先以醬油與太白粉抓醃上漿，熱油鍋爆香蒜頭並快炒青椒，再投入牛肉片與辣椒迅速拌炒至牛肉剛熟起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "青椒牛肉 by 家庭主婦營養煮",
    "recipeUrl": "https://icook.tw/recipes/493401"
  },
  {
    "id": "d2-212",
    "tier": 2,
    "num": 242,
    "name": "法式紅酒梅醋牛排醬",
    "analysis": "將肉汁、梅漿醋、紅酒、砂糖與醬油倒入小鍋以小火煮沸並濃縮至濃稠，起鍋前投入無鹽奶油拌勻乳化關火，製成酸甜醇厚的牛排淋醬。",
    "reqs": {
      "火候": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "<祥記梅子>法式牛排淋醬沾醬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16401963"
  },
  {
    "id": "d2-213",
    "tier": 2,
    "num": 243,
    "name": "青紅蘿蔔豬腱湯",
    "analysis": "將青紅蘿蔔切塊、南北杏與蜜棗洗淨，豬後腿肉以冷水小火焯燙去血沫後沖淨；全數材料投入滾水中轉小火慢煲 1.5 至 2 小時，起鍋前加鹽調味即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【煲湯】青紅蘿蔔豬𦟌湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16924555"
  },
  {
    "id": "d2-214",
    "tier": 2,
    "num": 244,
    "name": "阿根廷青醬牛肉捲餅",
    "analysis": "牛肉切塊撒鹽與胡椒後入鍋煎熟，另以香菜、巴西里、多種香料、醋與分次加入的橄欖油攪打成阿根廷青醬；最後在墨西哥捲餅上鋪生菜、甜椒絲與牛肉，淋上青醬及白芝麻醬捲起。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 2,
      "湯汁": 2,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "阿根廷青醬牛肉捲餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24628590"
  },
  {
    "id": "d2-215",
    "tier": 2,
    "num": 245,
    "name": "梅花肉滷蘿蔔拼盤",
    "analysis": "小火爆香蒜頭並將梅花肉塊煎至微焦，淋醬油與蠔油炒香上色後加水、紅蘿蔔與滷包小火燉煮 30 至 40 分鐘；盛出後以餘下滷汁續煮甜不辣切塊，組裝拼盤並撒蔥花淋香油。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "梅花肉滷蘿蔔&滷味拼盤",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16515334"
  },
  {
    "id": "d2-216",
    "tier": 2,
    "num": 246,
    "name": "法式藍莓果乾台式三寶",
    "analysis": "將香腸與鹹豬肉切薄片、熟大腸圈切厚片，先以大火煎香腸與鹹豬肉逼油，再翻煎大腸圈至金黃酥脆擺盤佐蒜片；最後藉鍋中肉油小火煮濃藍莓果醬、柚子醬、米酒、醬油膏與碎果乾淋於肉片上。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "法式藍莓果乾台式三寶",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26870376"
  },
  {
    "id": "d2-217",
    "tier": 2,
    "num": 247,
    "name": "麻油雞酒",
    "analysis": "先以雞油爆香薑片與玉米雞肉塊，淋入麻油續煸出香，再倒入泡過米酒的紅棗枸杞與兩瓶米酒煮至雞肉熟透，最後加入高麗菜燜煮至軟甜即成。",
    "reqs": {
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
    "recipeTitle": "麻油雞酒💕 by Michelle Li",
    "recipeUrl": "https://icook.tw/recipes/497210"
  },
  {
    "id": "d2-218",
    "tier": 2,
    "num": 248,
    "name": "草莓奶酪布丁",
    "analysis": "將草莓切片貼於杯壁，剩餘草莓加檸檬打汁並將吉利丁泡冰水軟化；把奶油乳酪打發後拌入砂糖、牛奶、草莓汁與吉利丁至滑順無顆粒，倒入杯中冷藏 2 至 3 小時凝固。",
    "reqs": {
      "刀工": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "草莓奶酪布丁 by 欣芸",
    "recipeUrl": "https://icook.tw/recipes/319887"
  },
  {
    "id": "d2-219",
    "tier": 2,
    "num": 249,
    "name": "免揉佛卡夏",
    "analysis": "將高筋麵粉、速發酵母、糖鹽與水、橄欖油拌至無乾粉後翻折一次並冷藏發酵過夜；隔日整形收圓以 35°C 二次發酵 50 分鐘，刷橄欖油戳出氣孔後置鑄鐵鍋以 200°C 烘烤 20 分鐘至表皮酥脆。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "免揉佛卡夏 by 木子太太",
    "recipeUrl": "https://icook.tw/recipes/484062"
  },
  {
    "id": "d2-220",
    "tier": 2,
    "num": 250,
    "name": "蒼蠅頭（風味變奏）",
    "analysis": "將韭菜切細小段瀝乾、辣椒切丁，少油先將豬絞肉煸炒至鍋中無水去腥，再爆香豆豉與辣椒並加少許水略燒；最後調味並投入韭菜大火快炒約 1 分半鐘保脆起鍋。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "經典川菜蒼蠅頭 by 謝老闆",
    "recipeUrl": "https://icook.tw/recipes/482339"
  },
  {
    "id": "d2-221",
    "tier": 2,
    "num": 251,
    "name": "韭菜鮮蝦水餃",
    "analysis": "豬絞肉摔打出黏性並拌入蛋液，加入薑泥、去腸泥蝦仁塊、韭菜末與鹽、胡椒及麻油拌勻冷藏；以市售水餃皮包入內餡捏緊，再入滾水點水煮至皮熟餡透。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "自己包水餃/ 韭菜鮮蝦水餃 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/494453"
  },
  {
    "id": "d2-222",
    "tier": 2,
    "num": 252,
    "name": "爐烤南瓜濃湯",
    "analysis": "將去皮南瓜塊、蘋果塊與洋蔥丁拌橄欖油、鹽與胡椒，以 180°C 烘烤 40 分鐘至熟透；移入湯鍋加水打泥後小火煮滾，依序融化起司絲、拌入牛奶熄火，最後藉餘溫融入奶油調味。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "炸烤": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "爐烤好純南瓜濃湯 by KOKO好食光",
    "recipeUrl": "https://icook.tw/recipes/496280"
  },
  {
    "id": "lazy-145",
    "tier": 2,
    "num": 253,
    "name": "西京燒油甘魚腩丼（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將清酒煮沸揮發酒精後拌入西京白味噌與味醂成醃醬，油甘魚腩撒鹽脫水吸乾，包覆料理棉紙抹醬冷藏醃漬 48 小時；取出以氣炸鍋 170°C 烤 5 分鐘再升溫至 180°C 上色，鋪於淋有鰻魚汁的白飯上。",
    "reqs": {
      "備料": 2,
      "火候": 1,
      "炸烤": 1,
      "調味": 2
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "西京燒油甘魚腩丼",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27037283"
  },
  {
    "id": "d2-223",
    "tier": 2,
    "num": 254,
    "name": "黃金雞腿排佐時蔬炒蛋",
    "analysis": "將雞腿去骨、紅蘿蔔等時蔬切片切絲，雞皮朝下以中火免油慢煎約 15 分鐘至金黃熟透；續用鍋內逼出的雞油依熟度分批炒軟紅蘿蔔、蘑菇、洋蔥與番茄，倒入蛋液半熟翻炒並與雞排一同擺盤。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西式排餐。黃金雞排佐時蔬炒蛋 by 喬喬動動手。小小留學生",
    "recipeUrl": "https://icook.tw/recipes/278592"
  },
  {
    "id": "d2-224",
    "tier": 2,
    "num": 255,
    "name": "麻油松阪高麗菜",
    "analysis": "將松阪豬逆紋切薄片、鮮香菇切片，冷鍋以香油小火慢煸薑片至邊緣微捲，再下松阪豬中大火快炒至微焦金黃；續入雙菇嗆米酒與麻油炒香，加水、醬油及高麗菜煮滾蓋鍋燜 2 分鐘，起鍋前下枸杞與鹽。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "麻油松阪高麗菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26909969"
  },
  {
    "id": "lazy-150",
    "tier": 2,
    "num": 256,
    "name": "椒麻雞（免油炸懶人版）",
    "isLazy": true,
    "analysis": "無骨雞腿排修邊逆紋劃刀擦乾並以鹽胡椒抓醃，平底鍋免油小火皮朝下蓋鍋慢煎 18 分鐘再翻面至皮脆肉嫩；切塊鋪於瀝乾的高麗菜絲上，淋上果醋、檸檬汁、醬油與香菜蒜辣調成的醬汁即可。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 1,
      "煎炒": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免油炸椒麻雞 / 簡單家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16894826"
  },
  {
    "id": "d2-225",
    "tier": 2,
    "num": 257,
    "name": "自製客家粄條",
    "analysis": "將在來米粉、地瓜粉與水調勻至無顆粒，倒盤中火隔水蒸 3 分鐘後冷卻脫模泡水防沾再切條；另泡發香菇切絲並備好蝦米與酸菜末，小火爆香後倒入現成高湯煮滾，下粄條絲拌煮收汁。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "自製客家粄條",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16908913"
  },
  {
    "id": "d2-226",
    "tier": 2,
    "num": 258,
    "name": "香滷雞腿",
    "analysis": "雞棒棒腿戳洞並以部分醬料醃漬 1 小時，乾香菇泡軟、豆干與紅蘿蔔切塊；少油爆香蔥蒜並略炒紅蘿蔔與香菇，放入雞腿、豆干、醬油豆瓣醬與清水蓋鍋滷 15 分鐘，再關火餘熱續燜 15 分鐘入味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香滷雞腿 by xin cooking",
    "recipeUrl": "https://icook.tw/recipes/493133"
  },
  {
    "id": "d2-227",
    "tier": 2,
    "num": 259,
    "name": "芹菜炒小卷",
    "analysis": "將小卷剝除外皮、清除內臟與眼睛後洗淨切塊，芹菜斜切小段；熱油爆香蒜末後下芹菜加少許水略燜至深綠，開蓋投入小卷快炒至變白熟透，加鹽調味起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "《芹菜炒小卷》 by YunJun",
    "recipeUrl": "https://icook.tw/recipes/494478"
  },
  {
    "id": "d2-228",
    "tier": 2,
    "num": 260,
    "name": "奶油鮭魚蝦仁蛋炒飯",
    "analysis": "先煮白飯翻鬆放涼並將蝦子剝殼開背去腸泥，依序分批煸炒蝦仁、炒蛋與炒香洋蔥甜椒蒜末盛出；再煎熟鮭魚撥碎，合入所有配料與白飯拌炒，最後加醬油、蔥花與奶油炒至融化增香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "奶油鮭魚蝦仁蛋炒飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25393715"
  },
  {
    "id": "d2-229",
    "tier": 2,
    "num": 261,
    "name": "日式香煎蒜片雞胗串",
    "analysis": "將雞胗分切並於中段深劃一刀不斷，蒜頭逆紋切厚片防碎裂，與雞胗交錯夾串且保持凸面朝上防煎時變形；中火少油撒鹽兩面各煎約 3 分鐘，淋清酒或米酒蓋鍋轉小火燜 1 分鐘收乾，起鍋撒七味粉。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香煎雞胗：在家複製日式居酒屋風味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25148939"
  },
  {
    "id": "d2-230",
    "tier": 2,
    "num": 262,
    "name": "腐竹雞蛋糖水",
    "analysis": "先將雞蛋小火煮熟剝殼，白果汆燙後以牙籤去芯除苦。將五分之四腐竹與白果小火慢燉 40 分鐘至融化似豆漿，再下剩餘腐竹續煮 10 分鐘保留片狀口感，最後加入冰糖與水煮蛋完成。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "港式點心：腐竹雞蛋糖水 by 女巫下油鍋 WITCHEF",
    "recipeUrl": "https://icook.tw/recipes/386301"
  },
  {
    "id": "d2-231",
    "tier": 2,
    "num": 263,
    "name": "台式酸辣湯",
    "analysis": "將豬肉絲抓醃，並把紅蘿蔔、竹筍、黑木耳與泡發香菇全數切細絲，先爆香炒料再加水煮滾。調入鹽、糖與白胡椒粉後，微滾淋入太白粉水勾芡並沿鍋邊滑入蛋液成蛋絲，起鍋前下白醋、蔥花與香油提香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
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
    "recipeTitle": "零廚藝系列：台式酸辣湯 by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/495858"
  },
  {
    "id": "lazy-154",
    "tier": 2,
    "num": 264,
    "name": "韭菜盒子（水餃皮簡化版）",
    "isLazy": true,
    "analysis": "將豆乾切丁、冬粉泡軟剪段，先炒散細蛋花並煸香豆乾丁與蝦皮調味，熄火拌入冬粉放涼後再與韭菜混合防出水。改以三張市售水餃皮抹水疊合擀薄取代自製燙麵，包餡封口後小火將雙面與立邊乾烙至金黃酥脆。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 2,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韭菜盒子 （水餃皮應用）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26566365"
  },
  {
    "id": "lazy-155",
    "tier": 2,
    "num": 265,
    "name": "五香肉條（免油炸懶人版）",
    "isLazy": true,
    "analysis": "將腰內肉逆紋剪條，依序以五香粉、胡椒、醬油與全蛋抓醃冷藏 20 分鐘，裹上地瓜粉並靜置返潮防脫粉。改採 2 大匙少油免油炸煎法，小火雙面各煎 3 分鐘，起鍋前轉大火逼油瀝乾即成。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "免油炸肉條 / 簡單蘋果雕 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/485315"
  },
  {
    "id": "d2-232",
    "tier": 2,
    "num": 266,
    "name": "炸醬麵",
    "analysis": "先將絞肉炒乾水分逼出油脂，爆香蒜末並加入豆干丁炒熟，再以甜麵醬、豆瓣醬、老抽、生抽與糖加水煮沸轉小火收濃成炸醬。另切小黃瓜絲並水煮 6 分半鐘冰鎮製成溏心蛋，搭配現煮麵條拌勻享用。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "炸醬麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26982631"
  },
  {
    "id": "d2-233",
    "tier": 2,
    "num": 267,
    "name": "台式炒米粉",
    "analysis": "先泡發乾香菇與蝦米並保留浸泡水，將米粉以油鹽滾水燙煮 1 分鐘後加蓋燜 5 分鐘保持彈性。另煸香蒜末與紅蔥頭煉油倒出，原鍋乾煸香菇、蝦米、肉絲與高麗菜，再入米粉熗鍋邊醬油、紹興酒並分次加香菇水炒至乾爽，關火拌入香菜與蔥蒜油。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "台式炒米粉 by 角落媽媽的家常餐桌",
    "recipeUrl": "https://icook.tw/recipes/489330"
  },
  {
    "id": "d2-234",
    "tier": 2,
    "num": 268,
    "name": "清蒸龍膽石斑魚",
    "analysis": "將龍膽石斑擦乾擺上薑片淋米酒並覆保鮮膜，待鍋水大滾後大火精準蒸 6 分鐘，取出倒除腥水。淋上豆腐乳汁、干貝蠔油、味醂與烏醋調勻的醬汁，鋪上冰鎮蔥薑絲再潑熱油激香。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸龍膽石斑魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24614354"
  },
  {
    "id": "d2-235",
    "tier": 2,
    "num": 269,
    "name": "客家大湯圓",
    "analysis": "泡發乾香菇切絲留汁、蝦米泡米酒，先爆香肉絲、香菇絲、蝦米、蒜白與油蔥酥後，加香菇水與清水煮滾成鹹湯底。另起一鍋水煮熟大湯圓撈入湯鍋，並利用煮圓水快燙茼蒿，匯合芹菜珠與蒜綠調味即成。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "客家大湯圓 by Doris紀錄媽媽的味道",
    "recipeUrl": "https://icook.tw/recipes/485834"
  },
  {
    "id": "d2-236",
    "tier": 2,
    "num": 270,
    "name": "韓式雜菜",
    "analysis": "將泡發香菇、紅蘿蔔與煎好的蛋皮分別切絲，依序炒香香菇絲、紅蘿蔔絲與醃漬豬肉絲，另汆燙菠菜與番薯粉絲後冰鎮瀝乾。最後將所有配料與醬油、麻油、蒜末、糖、白芝麻等醬汁充分拌勻即成。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式雜菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26828404"
  },
  {
    "id": "d2-237",
    "tier": 2,
    "num": 271,
    "name": "海帶結玉米排骨湯",
    "analysis": "先將豬排骨以冷水加薑片汆燙去血沫並洗淨，再與甜玉米段同煮，沸騰撇沫後轉小火慢燉 30 分鐘釋放鮮甜。隨後加入洗淨的海帶結續煮 15 分鐘至軟口，起鍋前以鹽與白胡椒粉調味。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "暖和湯品｜海帶結玉米排骨湯 by 燕子的料理時光",
    "recipeUrl": "https://icook.tw/recipes/495465"
  },
  {
    "id": "d2-238",
    "tier": 2,
    "num": 272,
    "name": "川辣滷味",
    "analysis": "將牛腱修除多餘筋油並汆燙去血水，鍋中以花椒油爆香青蔥與紅辣椒後，放入牛腱、紅白蘿蔔、醬油、水與八角、花椒、乾辣椒。加蓋小火滷煮 1 小時並關火靜置浸泡 30 分鐘入味，冷藏定型後切片撒蔥花與辣椒碎。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川辣滷味 by 溫蒂廚房☾",
    "recipeUrl": "https://icook.tw/recipes/485328"
  },
  {
    "id": "d2-239",
    "tier": 2,
    "num": 273,
    "name": "乾鍋花椰白肉",
    "analysis": "將五花肉切薄片加鹽抓醃，白花椰菜切小朵鹽水汆燙 1 分鐘後冰鎮保脆。先乾煸五花肉片至焦香盛出，原鍋爆香薑蒜、蒜苗白與辣椒並炒香豆瓣醬及調味料，再匯入花椰菜與五花肉拌炒均勻，淋香油起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "乾鍋花椰白肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24646524"
  },
  {
    "id": "d2-240",
    "tier": 2,
    "num": 274,
    "name": "涼拌塔香醬蒜茄子",
    "analysis": "將茄子剖半泡水防褐變，沸水下鍋以盤重壓防浮起，加鹽與白醋加蓋水煮 15 分鐘鎖住紫皮，取出冰鎮降溫切段。另以蒜末、紅辣椒、九層塔碎、醬油膏、麻油與黑醋拌勻成醬汁淋上即可。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "夏日小菜同樂會-涼拌塔香醬蒜茄子",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26382979"
  },
  {
    "id": "d2-241",
    "tier": 2,
    "num": 275,
    "name": "台式沙茶炒螺肉",
    "analysis": "將螺肉洗淨後先入鍋乾煸並倒除滲出水分以保脆口，盛起備用。另以麻油與香油小火慢煸老薑片至微翹防發苦，再下螺肉與沙茶醬、醬油、糖快炒 2 分鐘，起鍋前拌入辣椒與九層塔提香。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "媲美熱炒店の炒螺肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16968682"
  },
  {
    "id": "d2-242",
    "tier": 2,
    "num": 276,
    "name": "青醬海鮮燉飯",
    "analysis": "以油炒軟洋蔥丁與蒜碎至透明，倒入生米翻炒均勻後加入米酒、水與鹽小火燉煮約 10 分鐘。於 7 至 8 分鐘時下蝦子、干貝、煙燻鮭魚與青醬翻拌續煮至米飯熟透，起鍋前撒上起司絲增香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "青醬海鮮燉飯 by Quantum",
    "recipeUrl": "https://icook.tw/recipes/493474"
  },
  {
    "id": "d2-243",
    "tier": 2,
    "num": 277,
    "name": "台式花生麻糬",
    "analysis": "將水、椰奶、砂糖與油拌勻，加入糯米粉、澄粉與玉米粉調勻並過篩兩次，覆上戳孔鋁箔紙大火蒸 20 分鐘至熟透。趁溫熱反覆揉捶敲打至光滑有韌性，再捏成適口小團均勻裹上花生糖粉。",
    "reqs": {
      "火候": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式花生麻糬 Taiwanese Peanut Mochi",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24955753"
  },
  {
    "id": "d2-244",
    "tier": 2,
    "num": 278,
    "name": "乾煸四季豆（風味變奏）",
    "analysis": "將四季豆去絲、蒜頭切碎，入鍋以小火耐心乾煸四季豆至表皮微焦上色後撈起備用。另將絞肉炒熟並爆香蒜碎，以醬油、鹽與白胡椒粉調味後倒回四季豆拌炒均勻即可起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "懶人菜譜-乾煸四季豆 by 凱倫下班後",
    "recipeUrl": "https://icook.tw/recipes/490730"
  },
  {
    "id": "d2-245",
    "tier": 2,
    "num": 279,
    "name": "香茅薑黃炒五花肉",
    "analysis": "將三層肉切薄片不放油直接乾煎逼出油脂並上色，倒出多餘豬油後加入去老頭尾切碎的香茅與紅蔥頭薄片爆香。分次淋入魚露、糖與薑黃粉調勻的醬汁拌炒並試味調整，炒至鹹香微酥即成。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "越南家常菜—香茅薑黃炒五花肉 by DaDa ❁ 休日台所",
    "recipeUrl": "https://icook.tw/recipes/497243"
  },
  {
    "id": "d2-246",
    "tier": 2,
    "num": 280,
    "name": "馬鈴薯燉雞胸",
    "analysis": "將雞胸肉切條以醬油、米酒、糖、全蛋與樹薯粉抓醃上漿鎖水，洋蔥、馬鈴薯與紅蘿蔔切塊。先炒軟洋蔥與紅蘿蔔提香，再轉入陶鍋加入馬鈴薯、蒟蒻絲、雞肉條與醬油味醂米酒湯汁燉煮至根莖軟透。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "馬鈴薯燉雞胸 by 漢柏格小廚房",
    "recipeUrl": "https://icook.tw/recipes/497150"
  },
  {
    "id": "d2-247",
    "tier": 2,
    "num": 281,
    "name": "清爽南瓜濃湯",
    "analysis": "以中小火乾煎整瓣蒜頭爆香，再將去皮切片的南瓜與大塊洋蔥炒出甜味後，移入料理機加少許水打成泥。倒回鍋中加水煮滾並持續攪拌防焦底，最後加入無鹽奶油、鹽與牛奶微沸即成濃湯。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清爽版南瓜濃湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24877504"
  },
  {
    "id": "d2-248",
    "tier": 2,
    "num": 282,
    "name": "檸香豬排佐時蔬",
    "analysis": "將豬里肌斷筋拍鬆並以鹽、黑胡椒與檸檬皮屑醃入味，另小火熬濃紅酒巴薩米克醋醬汁。先以平底鍋將豬排兩面各煎 1 分鐘上色，原鍋分段煎炒玉米筍、美白菇與洋蔥甜椒丁，再將豬排入 200°C 氣炸鍋翻面續烤 5 分鐘至熟透，擺盤淋醬完成。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "炸烤": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "檸香豬排佐時蔬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25048947"
  },
  {
    "id": "lazy-163",
    "tier": 2,
    "num": 283,
    "name": "草莓蛋糕（免烤箱簡化版）",
    "isLazy": true,
    "analysis": "以市售兩層蛋糕取代自行烘烤蛋糕體，將乳脂 35% 鮮奶油墊冰水盆加糖手動打發至七至九分發，留意不致過打油水分離。將蛋糕夾層刮除原餡後鋪上鮮奶油與切塊草莓，疊合抹平表面並點綴草莓即成。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "草莓蛋糕 by T.J.cooking",
    "recipeUrl": "https://icook.tw/recipes/497227"
  },
  {
    "id": "d2-249",
    "tier": 2,
    "num": 284,
    "name": "韓式泡菜炒年糕",
    "analysis": "將雞蛋蒸熟剝殼，韓式年糕先行滾水煮軟瀝乾，鍋中依序炒軟洋蔥絲與豬五花肉片，再下泡菜、韓式辣醬、糖與醬油拌炒出香。倒入熱水與泡菜湯汁煮滾後放入年糕與蛋，轉中小火邊攪拌煮 7 至 8 分鐘至醬汁收濃包裹即成。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式泡菜炒年糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26896174"
  },
  {
    "id": "d2-250",
    "tier": 2,
    "num": 285,
    "name": "干蒸燒賣",
    "analysis": "將海蝦去殼除腸泥切粒，豬絞肉先以鹽與太白粉水抓醃上漿，再混合蝦粒與雞粉、胡椒、香油拌勻冷藏定型。取黃燒賣皮以虎口打圈收攏包餡並撒上蟹籽，置於打孔烘焙紙竹籠中大火蒸 6 分鐘即成。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "粵菜／閩菜",
      "麵點主食",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "港式點心系列：干蒸燒賣 by 煮  ·  家菜",
    "recipeUrl": "https://icook.tw/recipes/289665"
  },
  {
    "id": "d2-251",
    "tier": 2,
    "num": 286,
    "name": "沙茶牛肉燴飯",
    "analysis": "先將洋蔥切絲、蔥與玉米筍切段，熱油將牛梅花片快炒至半熟盛出防過老。原鍋爆香辛香料與蔬菜後加水、醬油與沙茶醬微煮，淋入玉米粉水邊攪邊勾芡，最後回鍋牛肉略煮入味並澆淋於白飯上。",
    "reqs": {
      "刀工": 2,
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
    "recipeTitle": "沙茶牛肉燴飯 by 溫蒂廚房☾",
    "recipeUrl": "https://icook.tw/recipes/496442"
  },
  {
    "id": "d2-252",
    "tier": 2,
    "num": 287,
    "name": "沙律明蝦角",
    "analysis": "將海蝦去殼除腸泥切丁，與肥豬肉、紅蘿蔔末、芹菜末及鹽、胡椒粉拌醃 10 分鐘，另以沙拉醬、煉乳與檸檬汁調勻蘸醬。取兩張雲吞皮疊合包入蝦餡捏成雞冠形，入油鍋小火炸 5 分鐘至金黃酥脆即成。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "港式點心系列：沙律明蝦角 by 煮  ·  家菜",
    "recipeUrl": "https://icook.tw/recipes/314516"
  },
  {
    "id": "d2-253",
    "tier": 2,
    "num": 288,
    "name": "客家黃酒",
    "analysis": "將大量糯米蒸熟並徹底自然放涼，把酒麴與紅麴磨粉混合後，在酒甕中以一層糯米、一層酒麴交替鋪疊。先沿甕壁倒入 5 瓶米酒頭，三天後再補倒 3 瓶酒與酒麴，靜置發酵一個月後除表層菌膜，置入酒篩逐日濾取黃酒。",
    "reqs": {
      "備料": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "客家黃酒",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16982336"
  },
  {
    "id": "d2-254",
    "tier": 2,
    "num": 289,
    "name": "美式烤豬排",
    "analysis": "烤箱預熱至 204°C，將豬排兩面均勻抹上海鹽、煙燻胡椒、蒜粉、洋蔥粉、奧勒岡葉與橄欖油抓勻。入爐烘烤 18 分鐘至熟成上色，出爐後覆蓋鋁箔紙靜置回溫 5 分鐘鎖住肉汁。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【美式】烤豬排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16250691"
  },
  {
    "id": "lazy-166",
    "tier": 2,
    "num": 290,
    "name": "泰式烤雞肉沙嗲（調理醬簡化版）",
    "isLazy": true,
    "analysis": "雞胸肉經鹽水浸泡嫩化切條後，搭配市售沙嗲調理包與椰奶分別抓醃烤熟及小火煮濃成辣味花生醬，另煮糖醋汁醃漬小黃瓜、洋蔥、紅蔥頭與香菜佐食。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "炸烤": 1,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "在家也能做！用泰式調理包輕鬆重現濃郁花生香氣的雞肉烤沙嗲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26479763"
  },
  {
    "id": "d2-255",
    "tier": 2,
    "num": 291,
    "name": "肉末拌麵",
    "analysis": "里肌肉切丁炒香後加入黃豆醬、甜麵醬、醬油、老抽與糖炒勻並加水煮成肉醬，另燙熟胡蘿蔔絲、切小黃瓜絲並煮熟細麵拌油，最後淋上肉醬拌勻。",
    "reqs": {
      "刀工": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "肉末拌麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26122520"
  },
  {
    "id": "d2-256",
    "tier": 2,
    "num": 292,
    "name": "沙茶炒素雞丁",
    "analysis": "將素雞切丁以醬油、砂糖與太白粉抓醃入味，爆香薑絲後先將素雞丁炒至表面微金黃，再入小黃瓜丁與甜椒丁，加沙茶醬、醬油膏、糖與水拌炒均勻。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "最受歡迎的便當菜料理-沙茶炒素雞丁",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25609353"
  },
  {
    "id": "d2-257",
    "tier": 2,
    "num": 293,
    "name": "薑母鴨",
    "analysis": "帶皮鴨肉以麻油中火煎炒逼出鴨油，下拍裂老薑片翻炒至充分吸油出香，再倒入米酒、清水與黃耆、川芎、當歸、枸杞小火慢燉 30 分鐘以上至鴨肉軟嫩。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "薑母鴨 by 羽涵廚房",
    "recipeUrl": "https://icook.tw/recipes/473906"
  },
  {
    "id": "d2-258",
    "tier": 2,
    "num": 294,
    "name": "醋拌茄子櫛瓜",
    "analysis": "茄子切片泡醋水防氧化並擦乾下油鍋炸熟瀝油，另將洋蔥丁、蒜末與烏醋、日式醬油、韓式辣椒醬及糖調醬，與煎至微焦的櫛瓜片同鍋拌煮 2 分鐘入味。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 1,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "醋拌茄子櫛瓜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25329721"
  },
  {
    "id": "d2-259",
    "tier": 2,
    "num": 295,
    "name": "牛油三色椒炒鴻喜菇",
    "analysis": "將三色椒切等長條狀、鴻喜菇不放油乾煸出香備用，再以大火將牛油浮油煉乾水分後快炒彩椒，回鍋合炒菇類並加鹽、黑胡椒與鍋邊米酒收乾起鍋。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "便當菜色｜燉牛肋條剩下的精華，變身「牛油三色椒炒鴻喜菇」",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25704926"
  },
  {
    "id": "d2-260",
    "tier": 2,
    "num": 296,
    "name": "清燉牛肉湯",
    "analysis": "牛腱切大塊冷水下鍋加薑片、米酒汆燙並沖洗血沫，再與白蘿蔔塊、玉米段大火煮沸後轉小火慢燉至牛肉軟爛、蘿蔔半透明，起鍋以鹽、白胡椒與香菜調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "清燉牛肉湯 by Amy",
    "recipeUrl": "https://icook.tw/recipes/497141"
  },
  {
    "id": "d2-261",
    "tier": 2,
    "num": 297,
    "name": "五香半煎炸鹹酥雞",
    "analysis": "雞胸肉去皮切適口塊，以料酒、醬油與五香粉抓醃靜置入味，均勻裹上地瓜粉後下油鍋採半煎炸方式煎至雙面金黃熟透，瀝油起鍋。",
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
    "recipeTitle": "鹹酥雞（宵夜/點心）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/20499667"
  },
  {
    "id": "d2-262",
    "tier": 2,
    "num": 298,
    "name": "菠菜牛肉豆腐湯麵",
    "analysis": "將嫩豆腐與大黃瓜高湯攪打成滑順湯底並煮熟鴻禧菇，另鍋燙熟菠菜與關廟麵；再以醬油、味醂與糖快炒牛肉片微收汁，最後組合湯麵並擺料盛盤。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "菠菜牛肉豆腐湯麵 by 兒醫四寶媽魚丸的懶人廚房",
    "recipeUrl": "https://icook.tw/recipes/496198"
  },
  {
    "id": "d2-263",
    "tier": 2,
    "num": 299,
    "name": "肉排蛋三明治",
    "analysis": "豬里肌肉排以蒜末、蠔油、醬油、糖、十三香、地瓜粉與水醃漬鎖水，平底鍋煎熟肉排與洋蔥絲並另煎荷包蛋，再與番茄、小黃瓜片同夾吐司切半。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "肉排三明治",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24065736"
  },
  {
    "id": "d2-264",
    "tier": 2,
    "num": 300,
    "name": "蛋黃果磅蛋糕",
    "analysis": "完熟蛋黃果去皮去籽壓泥過篩並淋酒冷藏熟成，再以植物油拌合過篩低筋麵粉與泡打粉，依序輕拌糖、蛋液與牛奶果泥防出筋，入模以 180°C 烘烤約 40 分鐘。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蛋黃果磅蛋糕 by 蔣宇成",
    "recipeUrl": "https://icook.tw/recipes/492960"
  },
  {
    "id": "d2-265",
    "tier": 2,
    "num": 301,
    "name": "家常紅燒鮸魚",
    "analysis": "鮸魚片擦乾水分薄拍麵粉後中火煎至兩面金黃，以餘油爆香蔥薑蒜辣椒，再加入醬油、烏醋、砂糖、米酒與熱水紅燒收汁至濃稠均勻扒附魚身。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "家常美味紅燒鮸魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17083099"
  },
  {
    "id": "lazy-167",
    "tier": 2,
    "num": 302,
    "name": "南瓜葡萄乾饅頭（電鍋懶人版）",
    "isLazy": true,
    "analysis": "先將生南瓜蒸熟，與麵粉、牛奶、酵母及糖一次拌勻成團後直接整形包入葡萄乾發酵 40 分鐘，再以電鍋外鍋一杯水蒸熟並待冷卻開蓋防塌。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "南瓜饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25327617"
  },
  {
    "id": "d2-266",
    "tier": 2,
    "num": 303,
    "name": "彩椒燒豆腐",
    "analysis": "豆腐切塊均勻裹上太白粉煎至表面金黃上色後撥至鍋邊，以小火炒軟洋蔥絲並下三色甜椒，加入素蠔油與清水燒煮收味起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "彩椒燒豆腐（家常菜）（簡單料理）（便當菜）（清冰箱料理）（方便素）（一鍋到底快速料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16518867"
  },
  {
    "id": "d2-267",
    "tier": 2,
    "num": 304,
    "name": "三菇竹笙煲雞湯",
    "analysis": "將姬松茸、茶樹菇、猴頭菇與竹笙分別泡發洗淨並留菌水，豬腱汆燙、雞肉去雜質後，依序分段投入菌菇、無花果、豬腱與雞肉調控火候慢煲約兩小時，末段下竹笙煲出醇鮮菌湯。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "湯水篇｜三菇煲雞湯 姬松茸, 茶樹菇, 猴頭菇 三大保健食用菌 (附影片)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14802728"
  },
  {
    "id": "d2-268",
    "tier": 2,
    "num": 305,
    "name": "蛤蜊燜雞",
    "analysis": "雞肉塊先以鹽、胡椒、薑與太白粉抓醃十分鐘，爆香薑蒜後翻炒雞肉上色並嗆米酒，再放入蛤蜊與醬油、蠔油調勻的醬汁加蓋燜煮至蛤蜊開口融合鮮味。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蛤蜊燜雞 by Mabel",
    "recipeUrl": "https://icook.tw/recipes/491993"
  },
  {
    "id": "d2-269",
    "tier": 2,
    "num": 306,
    "name": "照燒雞腿飯",
    "analysis": "雞腿去骨並在厚肉處劃刀以米酒、鹽和白胡椒抓醃，皮面朝下煎至金黃後翻面淋入醬油、味醂、米酒與蜂蜜調成的照燒醬加蓋燜熟，開蓋收濃醬汁撒白芝麻佐飯。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "照燒雞腿飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17292252"
  },
  {
    "id": "d2-270",
    "tier": 2,
    "num": 307,
    "name": "蔥爆豆芽菜",
    "analysis": "將洋蔥切細絲、蔥白切段並預調壺底油與味醂碗汁，中大火爆香蔥白、洋蔥與蒜片後，轉大火不加蓋快炒瀝乾豆芽蒸發水氣，鍋邊熗醬與黑胡椒保脆，關火淋芝麻油拌勻。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥爆豆芽菜 by Bosh",
    "recipeUrl": "https://icook.tw/recipes/497363"
  },
  {
    "id": "d2-271",
    "tier": 2,
    "num": 308,
    "name": "泰式綠咖哩雞",
    "analysis": "先取少許椰奶中火煮沸炒香綠咖哩醬、椰糖與魚露，再下雞腿塊與熟鷹嘴豆拌炒並分次添入椰奶與清水，加櫛瓜、茭白筍燉煮 20 分鐘，起鍋前入辣椒絲、萊姆葉絲、九層塔與剩餘椰奶煮滾。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泰式綠咖喱雞…不會很辣 濃郁順口好配飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17093043"
  },
  {
    "id": "lazy-177",
    "tier": 2,
    "num": 309,
    "name": "豆皮醬油雞湯麵（半成品懶人版）",
    "isLazy": true,
    "analysis": "以現成滴雞精搭醬油、糖與新鮮香菇煮沸成免熬湯底並下寬麵煮 6 分鐘；同步將蛋液煎皮切絲、豆皮煎至兩面金黃與小黃瓜去籽切條，盛碗鋪料淋湯並撒香菜完成。",
    "reqs": {
      "刀工": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "湯汁": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "豆皮醬油雞湯麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25705861"
  },
  {
    "id": "d2-272",
    "tier": 2,
    "num": 310,
    "name": "台式家常炒麵",
    "analysis": "乾香菇泡發切絲、紅蘿蔔與洋蔥高麗菜切絲，豬肉絲以太白粉與醃料抓醃上漿；雙鍋同步汆燙油麵瀝乾，另鍋爆香蝦米蒜末並依序炒熟肉絲與蔬菜，嗆出醬香加水煮滾後轉小火拌入油麵與蔥段。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式家常炒麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17281720"
  },
  {
    "id": "d2-273",
    "tier": 2,
    "num": 311,
    "name": "臘肉炒豆干",
    "analysis": "蒸熟臘肉與豆干切片，蒜苗切段、蒜頭切末及辣椒輪切；中小火依序將臘肉與豆干煸出油脂與香氣，再倒入辛香料與米酒合炒入味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "臘肉炒豆干★okane",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17210727"
  },
  {
    "id": "d2-274",
    "tier": 2,
    "num": 312,
    "name": "蒜香洋蔥炒梅花肉",
    "analysis": "梅花豬肉修除多餘肥油切條並以太白粉、水及五香醬油膏抓醃上漿，洋蔥順紋切絲；小火爆香蒜瓣後將肉條兩面煎至變色，續下洋蔥炒至透明並加黑胡椒與醬油膏加蓋煨至收濃。",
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
    "recipeTitle": "蒜香洋蔥炒肉 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/496084"
  },
  {
    "id": "d2-275",
    "tier": 2,
    "num": 313,
    "name": "蔥燒虱目魚柳",
    "analysis": "虱目魚柳瀝乾以太白粉與醬油抓醃冷藏，老薑切絲、青蔥切段與辣椒去籽斜片；小火爆香蔥白薑蒜後鋪入魚柳加蓋燒 3 分鐘，輕翻面淋酒與醬油續燒 2 分鐘，起鍋前拌入蔥綠與辣椒。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥燒魚柳 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/494965"
  },
  {
    "id": "d2-276",
    "tier": 2,
    "num": 314,
    "name": "奶油酒蒸蛤蜊",
    "analysis": "蛤蜊預先吐沙洗淨，冷鍋小火慢煸蒜片與辣椒至邊緣微黃出香；轉大火倒入蛤蜊與米酒或白酒後加蓋轉中火悶蒸約 2 分鐘至全數開殼，起鍋前拌入無鹽奶油搖勻並撒蔥花。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "酒蒸蛤蜊 by Zeta",
    "recipeUrl": "https://icook.tw/recipes/492852"
  },
  {
    "id": "d2-277",
    "tier": 2,
    "num": 315,
    "name": "古早味麻油炒酸菜",
    "analysis": "厚片醃漬酸菜片薄切細絲後反覆換水泡洗 4 至 5 次並擠乾水分，薑切細絲、蒜切末；小火溫熱麻油防焦苦並爆香辛香料，下酸菜絲拌炒，加砂糖提脆並試味微調鹹度。",
    "reqs": {
      "刀工": 2,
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
    "recipeTitle": "古早味-麻油炒酸菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25393465"
  },
  {
    "id": "d2-278",
    "tier": 2,
    "num": 316,
    "name": "黃金豬五花丼飯",
    "analysis": "白米加少許橄欖油與鹽煮飯，洋蔥切條泡水、豬五花以蒜蓉抓醃並調勻柴魚糖醬；先將五花肉炒五分熟盛出，再爆香洋蔥入醬汁煮出甜味並回鍋煮熟撈料，最後關火藉餘溫將蛋液悶熟淋於飯上。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "黃金豬丼飯 by Jonathan Chiu",
    "recipeUrl": "https://icook.tw/recipes/486457"
  },
  {
    "id": "d2-279",
    "tier": 2,
    "num": 317,
    "name": "麻油鴨肉油飯",
    "analysis": "長糯米浸泡瀝乾、乾香菇泡發與老薑同切絲、鴨胸切片；冷鍋小火以麻油煸老薑至微縮捲曲，依序炒香香菇、鴨胸、油蔥酥與生糯米並試味，再按 1 比 0.7 酒水比入電鍋蒸熟並兩段燜鬆。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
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
    "recipeTitle": "麻香鴨肉油飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15835830"
  },
  {
    "id": "d2-280",
    "tier": 2,
    "num": 318,
    "name": "泰式打拋豬拌麵",
    "analysis": "帶油豬絞肉中火煸出油脂至全熟，下紅蔥頭、蒜與辣椒爆香，加素蠔油、魚露、糖與少許水炒上色，再拌入小番茄、九層塔與檸檬汁；另鍋將麵條煮至無白芯撈起拌勻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泰式打拋豬拌麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25886371"
  },
  {
    "id": "d2-281",
    "tier": 2,
    "num": 319,
    "name": "照燒金針菇牛肉捲便當",
    "analysis": "煮熟白飯並以火鍋牛肉片緊捲金針菇，平底鍋中火煎至兩面微焦後淋入醬油與味醂收濃裹汁盛起；原鍋續以殘餘醬汁炒熟高麗菜，待飯菜降溫後組裝成便當並撒芝麻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 1,
      "統籌": 2
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "照燒金菇牛肉卷便當",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22543490"
  },
  {
    "id": "lazy-181",
    "tier": 2,
    "num": 320,
    "name": "黑胡椒培根麵包（免揉懶人版）",
    "isLazy": true,
    "analysis": "培根先炒至邊緣微焦並拌入黑胡椒粒放涼，高筋與全麥麵粉、水、酵母及鹽採免揉成糰法拌勻後裹入培根冷藏低溫發酵；隔日取出整型二次發酵，以 230°C 搭配噴水或蒸汽烘烤 15 分鐘。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "黑胡椒培根麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26343865"
  },
  {
    "id": "lazy-182",
    "tier": 2,
    "num": 321,
    "name": "抹茶巴斯克乳酪蛋糕（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "室溫軟化奶油乳酪分次拌入砂糖、全蛋、鮮奶油與過篩抹茶麵粉，全糊再過篩倒入鋪烘焙紙的 6 吋模；改以氣炸鍋先 160°C 烤 18 分鐘、再 170°C 續烤 5 分鐘上色，放涼冷藏 3 小時定型。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "抹茶巴斯克 by 阿比",
    "recipeUrl": "https://icook.tw/recipes/495681"
  },
  {
    "id": "d2-282",
    "tier": 2,
    "num": 322,
    "name": "胡麻味噌肉燥濃湯麵",
    "analysis": "水煮寬麵並於起鍋前同燙蔬菜，同步另鍋將絞肉炒上色後加蒜末、米酒、醬油、糖與味噌炒成肉燥盛出；原鍋倒入牛奶與預先拌開的胡麻味噌醬加熱煮滾成濃湯底，組合麵條、肉燥與各式配料。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "胡麻味噌肉燥濃湯麵 by 做便當給迪爾桑吃",
    "recipeUrl": "https://icook.tw/recipes/490530"
  },
  {
    "id": "d2-283",
    "tier": 2,
    "num": 323,
    "name": "奶油香蒜胡椒煎鮭魚排",
    "analysis": "鮭魚排洗淨拭乾，於鋪烘焙紙的平底鍋以奶油中小火乾煎，正反面分次撒上香蒜胡椒海鹽煎至雙面金黃；盛盤後鋪上現切蒜末與辣椒末，再撒少許胡椒海鹽提香。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "10分鐘上菜-香煎香蒜胡椒海鹽鮭魚排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25046472"
  },
  {
    "id": "lazy-185",
    "tier": 2,
    "num": 324,
    "name": "小松鼠造型蛋糕捲（半成品懶人版）",
    "isLazy": true,
    "analysis": "省去烤蛋糕工序直接採用市售巧克力蛋糕捲，另將奶油、糖粉、蛋液、低粉與可可粉以調理機打成餅乾麵糰並冷藏擀平；壓出雙色松鼠造型搭杏仁果以 160°C 烤 15 分鐘，以融化巧克力畫五官後裝飾於蛋糕捲上。",
    "reqs": {
      "炸烤": 1,
      "塑形": 2,
      "統籌": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "好可愛「小松鼠蛋糕捲」有個大大尾巴！！ by Popo小日子",
    "recipeUrl": "https://icook.tw/recipes/490640"
  },
  {
    "id": "lazy-186",
    "tier": 2,
    "num": 325,
    "name": "香菇雞翅湯（燜燒鍋懶人版）",
    "isLazy": true,
    "analysis": "雞翅沿關節分切三段、乾菇泡發並切薑片，除枸杞外全數加水煮滾後續以中火煮 10 分鐘；起鍋前放入枸杞並移入燜燒外鍋免顧火燜 2 小時，開鍋試味補鹽。",
    "reqs": {
      "刀工": 2,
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
    "recipeTitle": "菇菇雞湯（燜燒鍋） by 芝芝廚房",
    "recipeUrl": "https://icook.tw/recipes/494150"
  },
  {
    "id": "d2-284",
    "tier": 2,
    "num": 326,
    "name": "台式番茄牛腱湯",
    "analysis": "起油鍋先煸香老薑與牛腱肉，再下紅蘿蔔塊與番茄糊罐頭續炒出香氣；加入醬油、米酒與清水燉煮 40 分鐘，靜置冷卻冷藏浸泡一晚使其入味，享用前撒蔥花。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "台式番茄牛肉湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17160310"
  },
  {
    "id": "d2-285",
    "tier": 2,
    "num": 327,
    "name": "炒櫛瓜醬油拌麵",
    "analysis": "櫛瓜切細絲加鹽殺青靜置並擠乾水分，爆香蔥、蒜末與辣椒後以醬油和香油快炒盛出；原鍋小火將醬油、味醂、糖與蒜末煮溶並拌入蜂蜜香油成醬，同時煮熟麵條過冷水瀝乾拌勻鋪料。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "炒櫛瓜醬油拌麵 -五辛素簡易料理",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26278739"
  },
  {
    "id": "d2-286",
    "tier": 2,
    "num": 328,
    "name": "蒜頭蛤蜊雞湯",
    "analysis": "土雞肉以鹽水汆燙沖淨，將半數蒜頭中火煸至微黃增香；先將蒜頭與薑片入熱水熬煮 10 分鐘，再下雞肉中小火續燉 25 分鐘，最後放入蛤蜊加蓋熄火燜 5 分鐘並以白胡椒與雞粉調味。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蒜頭蛤蠣雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25301131"
  },
  {
    "id": "d2-287",
    "tier": 2,
    "num": 329,
    "name": "麻油扇貝蛤蜊炊飯",
    "analysis": "扇貝乾泡熱水留湯，冷鍋小火以麻油煸香薑片後倒入含扇貝水共 1.5 杯水煮開蛤蜊，隨即撈起取肉防過老；過濾鮮湯連同扇貝乾、醬油入電鍋煮飯，跳起後趁熱拌入蛤蜊肉。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "麻油扇貝蛤蜊炊飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26889538"
  },
  {
    "id": "d2-288",
    "tier": 2,
    "num": 330,
    "name": "清蒸生蠔佐檸檬豉油",
    "analysis": "生蠔外殼刷洗乾淨後平殼朝上擺入蒸籠，蒸鍋加薑片大火水開精準蒸 3 分鐘保鮮嫩；將蔥花、薑蒜辣椒末、檸檬汁、蒸魚豉油與糖拌勻，食用時淋於生蠔上。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸乳山生蠔",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25083557"
  },
  {
    "id": "d2-289",
    "tier": 2,
    "num": 331,
    "name": "照燒秋葵豬肉捲",
    "analysis": "秋葵以鹽搓除細毛洗淨去蒂，外層以豬梅花肉片捲緊；入鍋將兩面煎至上色，淋入米酒、味醂、蠔油、醬油與水燒煮入味，最後開大火微收汁並撒白芝麻。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "塑形": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "照燒秋葵肉捲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22561814"
  },
  {
    "id": "d2-290",
    "tier": 2,
    "num": 332,
    "name": "鮮蝦時蔬越南米紙捲",
    "analysis": "青瓜削皮切條以鹽殺青出水洗淨，紅蘿蔔切條入油鹽滾水汆燙 5 分鐘瀝乾，蝦仁以鹽與胡椒略醃；米紙浸溫水軟化後包入蝦仁、生菜、蟹柳與時蔬捲緊切半，佐甜酸醬食用。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "多重口感「越南米紙卷」",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16076194"
  },
  {
    "id": "d2-291",
    "tier": 2,
    "num": 333,
    "name": "川味麻醬雞絲涼麵",
    "analysis": "白芝麻醬、花生醬與醬油膏以煮雞高湯調勻泄開，再拌入細砂糖、白醋、香油、辣油與花椒油成川味麻醬；將煮熟冰鎮的麵條鋪於冰鎮小黃瓜片上，擺上手撕雞絲與花生碎並淋醬享用。",
    "reqs": {
      "備料": 2,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "川菜",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "川味麻醬雞絲涼麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24616073"
  },
  {
    "id": "lazy-193",
    "tier": 2,
    "num": 334,
    "name": "叻沙鮮蝦拌麵（調理醬簡化版）",
    "isLazy": true,
    "analysis": "草蝦去殼開背去腸泥並將小黃瓜、紫洋蔥切絲；鮮蝦先煎至兩面金黃盛出，原鍋炒香蒜末與市售叻沙醬加水煮滾後關火，拌入燙熟泡麵、香菜、鮮蝦與檸檬汁，最後搭配時蔬與水煮蛋盛盤。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "叻沙鮮蝦拌麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25888614"
  },
  {
    "id": "d2-292",
    "tier": 2,
    "num": 335,
    "name": "家常紅燒土雞腿",
    "analysis": "土雞腿切塊後雞皮朝下入小火平底鍋加蓋乾煎 6 分鐘逼出雞油，翻面並於底部墊入老薑、蒜瓣與蔥白續煎 6 分鐘煸香；最後淋入蠔油、米酒與黑白胡椒加蓋續煨 6 分鐘入味，起鍋前拌入辣椒片。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅燒雞腿 / 家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24888358"
  },
  {
    "id": "d2-293",
    "tier": 2,
    "num": 336,
    "name": "蒜泥白肉",
    "analysis": "去皮豬五花冷水下鍋，加蔥、花椒粒與米酒煮滾轉小火煮十五至二十分鐘，熄火加蓋燜十分鐘鎖住嫩度；熟肉均勻切片擺盤，淋上以蒜泥、醬油膏、醬油與辣椒醬拌勻的蒜蓉醬。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蒜泥白肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26404913"
  },
  {
    "id": "lazy-196",
    "tier": 2,
    "num": 337,
    "name": "白菜清湯牛肉絲麵（電鍋懶人版）",
    "isLazy": true,
    "analysis": "牛肉逆紋切絲並以蛋白、酒、糖鹽與樹薯粉抓醃上漿封油；包心白菜、牛番茄與鴻喜菇加柚子清酒以電鍋蒸煮成清湯，另鍋煮麵並以寬油大火快滑牛肉絲至變色，盛碗搭配即食鮪魚番茄醬組合。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白菜清湯牛肉絲麵のhida鮪魚🍅番茄醬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17023920"
  },
  {
    "id": "d2-294",
    "tier": 2,
    "num": 338,
    "name": "純素日式炒拉麵",
    "analysis": "日式拉麵煮至七分熟撈起過冷水洗去表面澱粉；將紅蘿蔔與素火腿切菱形片、西洋芹切斜片、高麗菜切方片，依序入鍋炒香並下少量日式醬油與滾水，再拌入預煮麵條大火收汁、加鹽與七味粉調味。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "純素 日式炒拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15764051"
  },
  {
    "id": "d2-295",
    "tier": 2,
    "num": 339,
    "name": "照燒海苔黑豆豆腐",
    "analysis": "黑豆豆腐切塊後以長條海苔包裹壓緊並薄拍太白粉，入鍋煎至兩面金黃定型；再倒入醬油、味醂與二砂輕翻裹汁並收濃照燒醬，起鍋撒白芝麻。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "日式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "照燒海苔黑豆豆腐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25664923"
  },
  {
    "id": "lazy-197",
    "tier": 2,
    "num": 340,
    "name": "十三香翅小腿家常便當（半成品懶人版）",
    "isLazy": true,
    "analysis": "以市售醃漬十三香翅小腿小火加蓋兩面煎熟；另以蒜頭爆香鮮香菇快炒高麗菜與紅蘿蔔絲，並將雞蛋豆腐煎金黃切小塊後淋入醬醋蔥花蛋液煎至兩面金黃，搭白飯裝盒。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "十三香翅小腿家常菜便當",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26658118"
  },
  {
    "id": "d2-296",
    "tier": 2,
    "num": 341,
    "name": "糖醋台灣鯛魚片",
    "analysis": "台灣鯛魚片均勻拍裹木薯粉後下鍋半煎炸至兩面金黃盛出；同鍋炒香紅黃甜椒後將魚片回鍋，淋入番茄醬、砂糖與醋調勻的糖醋汁拌炒裹勻。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "炸烤": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "糖醋台灣鯛魚片",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25947718"
  },
  {
    "id": "d2-297",
    "tier": 2,
    "num": 342,
    "name": "麻油雞湯鍋",
    "analysis": "先以少許橄欖油將嫩薑片與剁塊雞腿炒至表面微金黃，再加黑麻油翻炒避免高溫焦苦；倒入米酒與清水煮滾後轉小火不加蓋慢煮二十分鐘揮發酒精轉甘，最後加鹽調味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "麻油雞湯鍋 by 靖潔的日常烹調😋",
    "recipeUrl": "https://icook.tw/recipes/495213"
  },
  {
    "id": "d2-298",
    "tier": 2,
    "num": 343,
    "name": "紅燒咪咪卷",
    "analysis": "爆香蔥白、薑片與蒜末後拌入蔥綠，下咪咪卷與醬油、素蠔油、味醂、米酒、辣椒醬及清水拌炒，加蓋以中小火燜煮三至五分鐘中途翻拌，熟透後開蓋轉大火收濃醬汁。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅燒咪咪卷",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26704850"
  },
  {
    "id": "d2-299",
    "tier": 2,
    "num": 344,
    "name": "雞湯燴紅蘿蔔絲",
    "analysis": "紅蘿蔔削皮洗淨切成均勻細絲，熱油炒香蒜蓉與紅蘿蔔絲後倒入雞湯，蓋鍋煮滾轉小火慢燴，中途翻炒並加鹽煮至微收湯汁。",
    "reqs": {
      "刀工": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雞湯燴蘿蔔絲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24254187"
  },
  {
    "id": "d2-300",
    "tier": 2,
    "num": 345,
    "name": "涼拌豆皮小黃瓜",
    "analysis": "將小黃瓜、紅蘿蔔與洋蔥切細絲，洋蔥冰鎮去辛辣；玉米筍、紅蘿蔔絲與豆皮條依序沸水快燙並過冰開水降溫瀝乾，最後加香菜、辣椒圈、香油、芝麻醬與白芝麻拌勻冷藏入味。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌豆皮小黃瓜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26374173"
  },
  {
    "id": "d2-301",
    "tier": 2,
    "num": 346,
    "name": "金沙美人腿",
    "analysis": "茭白筍切滾刀塊入油鍋炸至表皮微皺微黃撈起；另起油鍋壓炒鹹蛋黃至融化起細密泡泡，下炸好的茭白筍拌炒裹沙，再加入鹹蛋白末、少許水與蔥蒜辣椒快炒起鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "川菜台菜飯館《金沙美人腿》下飯料理 by Ion的家常料理",
    "recipeUrl": "https://icook.tw/recipes/334339"
  },
  {
    "id": "d2-302",
    "tier": 2,
    "num": 347,
    "name": "可可熊熊爆漿湯圓鬆餅",
    "analysis": "將過篩低筋麵粉、可可粉與泡打粉拌入蛋奶液成滑順麵糊，小火於平底鍋煎出圓形餅身與小熊耳朵；另煮熟包餡湯圓過冷水瀝乾，趁鬆餅溫熱對折包入並以隔水融化的黑白巧克力擠花繪製表情。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "可可熊熊・爆漿湯圓鬆餅 by 匙生活甜｜雪如兒SnowLike",
    "recipeUrl": "https://icook.tw/recipes/497267"
  },
  {
    "id": "d2-303",
    "tier": 2,
    "num": 348,
    "name": "三色椒炒鴨絲",
    "analysis": "將燒鴨腿去骨拆絲，三色椒切塊、韭菜花切段；先以蒜碎與辣椒乾爆香燒鴨絲盛出，原鍋再炒軟三色椒與韭菜花，灒入花雕酒並下 XO 醬兜勻，最後回鍋鴨絲快炒試味上碟。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "三色椒炒鴨絲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24950453"
  },
  {
    "id": "d2-304",
    "tier": 2,
    "num": 349,
    "name": "生菜豆腐牛肉丸湯",
    "analysis": "瘦牛絞肉拌入香料後分六次打水順同方向攪拌至上筋，拌入紅薯澱粉與酪梨油冷藏定型；另以烤火雞胸骨、蔥薑與米酒熬煮高湯，手工挖塑牛肉丸入湯煮熟撇沫，再依序下嫩豆腐與生菜調味。",
    "reqs": {
      "備料": 1,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "牛肉丸子 生菜 豆腐汤（简单料理 /利用剩余食材）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17101163"
  },
  {
    "id": "d2-305",
    "tier": 2,
    "num": 350,
    "name": "酪梨豬排蓋飯",
    "analysis": "豬二層肉修剪肥油剪條並以醬油、胡椒與五香粉冷藏醃漬，小火展開兩面煎至金黃並於鍋邊煸香蒜片；原鍋倒入白飯炒散沾附肉油，淋蛋液炒出蛋香後拌入酪梨塊輕推沾香起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "酪梨豬排蓋飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26353965"
  },
  {
    "id": "d2-306",
    "tier": 2,
    "num": 351,
    "name": "雞肉鮮蝦水餃",
    "analysis": "高麗菜切碎加鹽殺青靜置並擠乾水分；雞胸肉切塊與蝦仁及醬油、醬油膏、白胡椒粉以料理機攪打至具黏性，拌入高麗菜與瀝乾玉米粒成餡，以市售水餃皮包成元寶形冷凍。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "雞肉鮮蝦水餃",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24518874"
  },
  {
    "id": "d2-307",
    "tier": 2,
    "num": 352,
    "name": "紅燒鱸魚排",
    "analysis": "金目鱸魚片冷藏低溫解凍拭乾並於魚皮面灑鹽去腥，小火加蓋煎熟後小心翻面傾鍋集油將魚皮煎至金黃盛盤；原鍋原油爆香蒜末與薑絲，加入醬油、水與糖煮滾成紅燒醬淋上。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅燒魚排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26157426"
  },
  {
    "id": "lazy-203",
    "tier": 2,
    "num": 353,
    "name": "薑母鴨（調理包簡化版）",
    "isLazy": true,
    "analysis": "熱鍋以麻油爆香老薑片，下鴨肉拌炒至表面變色後注水淹過，加入市售薑母鴨調味包與米酒煮滾轉小火加蓋燉煮半小時，最後放入高麗菜續煮五分鐘並關火燜二十分鐘。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "冷天來一碗薑母鴨吧～",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24320888"
  },
  {
    "id": "d2-308",
    "tier": 2,
    "num": 354,
    "name": "菇菇牛丼飯",
    "analysis": "電鍋同步煮熟米飯；炒香洋蔥絲、薑末與美白菇，倒入醬油、味醂、酒與水煮滾後，先將醃漬牛肉片涮至七分熟撈出防老，待湯汁滾煮入味後回鍋並淋蛋液加蓋悶熟鋪於熱飯上。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "菇菇牛丼飯（美國加州玫瑰米） by 小紅帽",
    "recipeUrl": "https://icook.tw/recipes/484282"
  },
  {
    "id": "d2-309",
    "tier": 2,
    "num": 355,
    "name": "奶油玉米冷湯",
    "analysis": "玉米切粒留梗，先以玉米梗加鹽煮出清甜底湯再煮熟玉米粒；原鍋以無鹽奶油小火炒香洋蔥末與玉米粒，連同適量玉米水以調理機打成濃湯，回鍋煮沸調味放涼，食用前撒配料並淋橄欖油。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西式湯品｜奶油玉米冷湯 by Pepe／林睿琦",
    "recipeUrl": "https://icook.tw/recipes/479642"
  },
  {
    "id": "lazy-204",
    "tier": 2,
    "num": 356,
    "name": "馬鈴薯唐揚雞咖哩飯（半成品懶人版）",
    "isLazy": true,
    "analysis": "熱鍋以奶油小火炒香咖哩粉，續炒洋蔥丁、蒜頭與切塊紅蘿蔔及馬鈴薯，倒入雞高湯與月桂葉慢燉四十分鐘至熟軟成醬；盛盤搭配白飯與市售現成炸好的唐揚雞塊淋醬享用。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "馬鈴薯唐揚雞咖哩飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16166636"
  },
  {
    "id": "d2-310",
    "tier": 2,
    "num": 357,
    "name": "南洋蔬食沙嗲串",
    "analysis": "以小火炒香咖哩粉，加入水、素沙茶、花生粉、白芝麻、糖、鹽與薑末煮滾製成全素沙嗲醬；杏鮑菇切塊裹酥炸麵糊油炸至金黃酥脆，三色彩椒切塊過油瀝乾，以竹籤串起淋醬。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 2,
      "統籌": 1
    },
    "tags": [
      "韓式／南洋",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "南洋蔬食沙嗲串🧀奶素",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16284747"
  },
  {
    "id": "lazy-205",
    "tier": 2,
    "num": 358,
    "name": "新加坡肉骨茶（湯包簡化版）",
    "isLazy": true,
    "analysis": "豬肋排先川燙去血水，白胡椒粒以刀背拍裂裝入棉袋；將肋排、白胡椒袋與市售新加坡肉骨茶包加水半掩蓋中大火煮三十分鐘，再下拍扁蒜頭與白蘿蔔塊續煮十五分鐘至軟嫩入味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "新加坡肉骨茶 by Helen（海倫小姐）",
    "recipeUrl": "https://icook.tw/recipes/496752"
  },
  {
    "id": "d2-311",
    "tier": 2,
    "num": 359,
    "name": "百合甜椒炒牛肉",
    "analysis": "乾百合泡水一小時回軟，菲力牛肉切片後以鹽、醬油與麵粉抓醃鎖水；熱油爆香蒜末，先下牛肉炒至六分熟，再依序加入甜椒塊與百合拌炒並補少許水收汁盛盤。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "百合甜椒炒牛肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25358195"
  },
  {
    "id": "d2-312",
    "tier": 2,
    "num": 360,
    "name": "全素花椰菜米豆奶粥",
    "analysis": "乾香菇泡發擠乾切末、菜脯泡水脫鹽瀝乾，芋頭與紅蘿蔔分別切均勻小丁，中芹切末備用。先炒香菜脯盛出，再爆香香菇並依序拌炒紅蘿蔔、芋頭與花椰菜米，倒入水與無糖豆漿小火煮軟調味後撒菜脯與芹菜末。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "花椰菜米料理🌿花椰菜米豆奶粥(全素)｜觀音山薈供品捐贈｜愛心公益廣結善緣",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16421201"
  },
  {
    "id": "d2-313",
    "tier": 2,
    "num": 361,
    "name": "泰式咖哩滑蛋蝦",
    "analysis": "鮮蝦去腸泥洗淨先過油炒至半紅盛出防過老，另炒軟洋蔥絲、蒜片、辣椒絲與蔥段，加入水、咖哩、醬油、蠔油、白胡椒與糖煮滾後倒回蝦仁拌炒。淋入蛋液攪拌至凝滑，再拌入牛奶、香菜與九層塔，搭配烤脆長棍麵包享用。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泰式咖哩蝦",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/11169887"
  },
  {
    "id": "d2-314",
    "tier": 2,
    "num": 362,
    "name": "蒜香白酒煎干貝",
    "analysis": "平底鍋以橄欖油煸香蒜末，放入干貝撒上少許鹽並掌控火候煎至兩面微焦金黃。淋入白酒熗香收乾去腥提甜，維持干貝內部鮮嫩不老。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白酒煎干貝",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17264677"
  },
  {
    "id": "d2-315",
    "tier": 2,
    "num": 363,
    "name": "香酥烤蔥油餅",
    "analysis": "中筋麵粉依序以滾水與冷水製成半燙麵糰，揉至出筋光滑並經兩段鬆弛，擀成薄透長方形鋪滿蔥花折疊捲成蝸牛狀壓扁。先以平底鍋煎至雙面上色，再移入 180°C 烤箱續烤 20 至 30 分鐘至表皮香酥。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "≧ω≦ 香酥蔥油餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25410322"
  },
  {
    "id": "d2-316",
    "tier": 2,
    "num": 364,
    "name": "土耳其水波蛋佐香煎干貝",
    "analysis": "以白醋微沸水滑入雞蛋小火煮燜成水波蛋，同步調和蒜泥蜂蜜希臘優格底與小火煉製奶油紅椒辣油。酪梨切薄片捲成玫瑰花、奶油煎熟干貝，最後將各項組件淋辣油搭配酸種麵包擺盤。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "土耳其蛋 by Amber Chen",
    "recipeUrl": "https://icook.tw/recipes/496883"
  },
  {
    "id": "lazy-216",
    "tier": 2,
    "num": 365,
    "name": "七味乾煸杏鮑菇（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "杏鮑菇以刨刀削成薄片後，先用氣炸鍋約 150°C 低溫預烘 10 分鐘收乾水分以大幅縮短乾煸時間。再移入鍋中加少許麻油乾煸至微酥，最後以黑白胡椒、七味唐辛子與蔥花拌炒提香。",
    "reqs": {
      "刀工": 1,
      "火候": 1,
      "煎炒": 2,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "快手熱炒",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "乾煸杏鮑菇(七味唐幸子) by 安綺小姐",
    "recipeUrl": "https://icook.tw/recipes/433329"
  },
  {
    "id": "d2-317",
    "tier": 2,
    "num": 366,
    "name": "檸檬照燒雞腿排",
    "analysis": "去骨雞腿擦乾後以洋蔥、薑片、醬油、味醂、米酒、糖抓醃並封油靜置 10 分鐘，先炒香洋蔥鋪底再中小火慢煎雞腿，倒入醃醬與水翻煎收濃並加檸檬汁解膩。雞腿斜切厚片刷醬撒芝麻，搭配修剪成形的青江菜與胡蘿蔔薄片盤飾。",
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
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式照燒雞腿排套餐（創意料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/22612093"
  },
  {
    "id": "d2-318",
    "tier": 2,
    "num": 367,
    "name": "橙酒水果磅蛋糕",
    "analysis": "果乾汆燙吸乾切塊後以君度橙酒提前浸漬兩天，室溫軟化奶油加糖打發泛白，再將室溫蛋液分 4 至 5 次充分乳化拌勻防油水分離。切拌入過篩低筋麵粉、泡打粉、杏仁粉與酒漬果乾，以 170°C 烘烤 40 分鐘至竹籤不沾黏。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "炸烤": 2,
      "調味": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "聖誕水果磅蛋糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26972499"
  },
  {
    "id": "d2-319",
    "tier": 2,
    "num": 368,
    "name": "法式焦糖洋蔥濃湯",
    "analysis": "四顆洋蔥切均勻細絲，先中火逼水再轉小火耐心慢炒至焦糖化呈淺咖啡色。加入麵粉拌炒均勻，倒入牛高湯與清水邊煮邊攪至濃稠並以鹽胡椒調味，最後放上法國麵包與起司絲加蓋燜融。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西式湯品｜法式洋蔥濃湯 by Pepe／林睿琦",
    "recipeUrl": "https://icook.tw/recipes/477085"
  },
  {
    "id": "d2-320",
    "tier": 2,
    "num": 369,
    "name": "番茄羅勒濃湯",
    "analysis": "無鹽奶油小火炒香大蒜末與洋蔥末至上色，加入番茄罐頭與蔬菜高湯煮沸後，以調理棒攪打成細緻濃湯。倒回鍋中加羅勒葉小火熬香 10 分鐘後撈除，以鹽、黑胡椒與鮮奶油收尾搭配麵包。",
    "reqs": {
      "刀工": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西式湯品｜番茄羅勒濃湯 by Pepe／林睿琦",
    "recipeUrl": "https://icook.tw/recipes/488156"
  },
  {
    "id": "lazy-217",
    "tier": 2,
    "num": 370,
    "name": "蜜香拔絲地瓜（免油炸懶人版）",
    "isLazy": true,
    "analysis": "地瓜切塊改以電鍋蒸熟放涼，裹薄層玉米粉少油煎至金黃微酥取代高溫油炸。原鍋小火將糖水熬至大泡轉小泡後拌入蜂蜜熄火，以餘溫均勻裹覆地瓜並過冰水定型防黏牙。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蜜香地瓜 (簡易版拔絲地瓜)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24739166"
  },
  {
    "id": "lazy-218",
    "tier": 2,
    "num": 371,
    "name": "焦糖肉桂蛋白霜餅（半成品懶人版）",
    "isLazy": true,
    "analysis": "以市售蛋白霜粉加水攪打 7 分鐘至光澤挺立，分拌焦糖醬與肉桂粉後裝入擠花袋擠出造型。烤箱維持 90 至 100°C 低溫長烤約 120 分鐘至乾硬酥脆，出爐靜置片刻隨即密封防潮。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "💗風味糖霜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25414227"
  },
  {
    "id": "d2-321",
    "tier": 2,
    "num": 372,
    "name": "韓式芝麻葉雞腿排",
    "analysis": "去骨雞腿排帶皮面朝下乾煎至兩面金黃焦脆且內部熟透後取出切塊。原鍋倒入醬油、米酒、味醂與黑胡椒煮滾並拌入半份芝麻葉絲，淋於雞腿排上再綴剩餘芝麻葉絲。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式芝麻葉雞腿排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25169265"
  },
  {
    "id": "lazy-225",
    "tier": 2,
    "num": 373,
    "name": "拿破崙千層酥（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "以市售冷凍起酥皮取代手工開酥，刷蛋液戳洞 180°C 分段烘烤並翻面輕壓防過度膨脹，修邊捏碎成派皮屑。另將溫香草牛奶沖入蛋黃砂糖玉米粉糊，回鍋小火持續攪拌煮成滑順卡士達餡，放涼夾層組裝撒糖粉與派皮屑。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "湯汁": 2,
      "塑形": 1
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "拿破崙千層酥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2057328"
  },
  {
    "id": "d2-322",
    "tier": 2,
    "num": 374,
    "name": "蛤蜊炒芥藍",
    "analysis": "蛤蜊刷洗乾淨、芥藍粗梗刨去老皮並分開梗葉，小火煸香薑蒜後先後蒸炒菜梗與菜葉保翠綠盛盤。原鍋再煸香薑蒜平鋪蛤蜊，淋蠔油與米酒加蓋燜至全開即熄火靜置 1 分鐘以餘溫鎖鮮，盛於青菜上。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蛤蜊炒菜 / 家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24249284"
  },
  {
    "id": "d2-323",
    "tier": 2,
    "num": 375,
    "name": "乾炒麻油雞",
    "analysis": "採清爽至重口順序於同鍋依序煎蛋、煎四面金黃豆腐、炒菠菜盛盤後，再擦淨鍋面以雞皮朝下小火乾煸土雞腿塊逼油。分三段各 6 分鐘先後下薑蒜爆香、後淋黑麻油防焦苦，並以米酒、蠔油、鹽與黑白胡椒開蓋收汁，最後將豆腐回鍋裹醬。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "一鍋到底家常飯菜-乾炒麻油雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24482823"
  },
  {
    "id": "d2-324",
    "tier": 2,
    "num": 376,
    "name": "豆腐乳燒雞",
    "analysis": "雞肉切塊乾鍋中火無油乾炒，下薑末續炒至微黃逼出水分，推至鍋邊以少許油碾炒化開辣豆腐乳與砂糖再與雞肉合炒裹醬。加入蒜仁與少量水不蓋鍋蓋反覆翻炒至熟透收汁，起鍋前拌入蔥段炒香。",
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
    "recipeTitle": "最受歡迎的便當菜料理-豆腐乳燒雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25840701"
  },
  {
    "id": "d2-325",
    "tier": 2,
    "num": 377,
    "name": "松露油乾煸杏鮑菇",
    "analysis": "杏鮑菇切薄片入鍋，淋松露橄欖油並撒鹽與黑胡椒，以中火耐心攤平慢煸至出水再收乾水分，間歇翻面煸至邊緣微酥焦香。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "懶人菜譜-松露油乾煸杏鮑菇 by 凱倫下班後",
    "recipeUrl": "https://icook.tw/recipes/495528"
  },
  {
    "id": "d2-326",
    "tier": 2,
    "num": 378,
    "name": "含殼草鴨肉油飯",
    "analysis": "糯米按比例浸泡後先蒸熟，另以麻油煸乾薑片，依序爆香泡發香菇、去骨鴨肉片並以鹽與米酒炒勻後加入含殼草。將蒸好的糯米飯拌入料汁調好鹹度，再回鍋蒸透使米粒彈牙入味。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "含殼草鴨肉油飯 by 鴨母❤️料理臺",
    "recipeUrl": "https://icook.tw/recipes/492615"
  },
  {
    "id": "lazy-228",
    "tier": 2,
    "num": 379,
    "name": "味噌優格燕麥雞胸肉（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將優格與味噌拌勻後抓醃雞胸肉冷藏三十分鐘助嫩化，切均勻塊狀依序沾裹蛋液與燕麥片。表面噴油後入氣炸鍋以 180°C 氣炸並翻面續烤至中心熟透。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "味噌優格燕麥雞胸肉（氣炸鍋版）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26894333"
  },
  {
    "id": "d2-327",
    "tier": 2,
    "num": 380,
    "name": "皮蛋白蘿蔔絲煲湯",
    "analysis": "豬梅花肉絲先抓醃薄層上漿，白蘿蔔與薑切絲，另將蛋液煎成金黃蛋餅切條備用。利用餘油爆香蔥薑蒜與蘑菇後沖水，分批下蛋條、皮蛋、肉絲與白蘿蔔絲加蓋燜煮入味，起鍋前撒油蔥酥與蒜苗提香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "皮蛋白蘿蔔絲煲湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24355495"
  },
  {
    "id": "d2-328",
    "tier": 2,
    "num": 381,
    "name": "古早味高麗菜雞肉飯",
    "analysis": "乾香菇泡發切塊、雞腿切丁抓醃，先以油蔥酥油煸香香菇與蝦米，再炒半熟雞肉並下生米拌炒後移入電子鍋。另將高麗菜略炒軟鋪於米面加水炊煮，起鍋燜五分鐘拌勻並調整鹹淡。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "古早味高麗菜雞肉飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25467126"
  },
  {
    "id": "lazy-230",
    "tier": 2,
    "num": 382,
    "name": "台式豬排（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "豬中里肌切厚片後以刀背縱橫剁打斷筋，以五香粉、蠔油、米酒、蒜頭與胡椒冷藏醃一小時，裹上地瓜粉靜置反潮防脫粉。鋪於刷油鋁箔紙上，先以氣炸鍋 175°C 烤熟取出靜置鎖汁，再以 200°C 短時搶酥。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "炸烤": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "氣炸台式豬排",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24809108"
  },
  {
    "id": "d2-329",
    "tier": 2,
    "num": 383,
    "name": "薑絲小卷",
    "analysis": "小卷與九層塔洗淨確實瀝乾，起油鍋先將薑絲煸至微脆出香。加入小卷快炒後沿鍋邊嗆入米酒與醬油激香，最後下九層塔迅速翻勻起鍋。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "薑絲小卷（低醣生酮餐）（家常菜）（下酒菜）（便當菜）（一鍋到底快速料理）（10分鐘快速料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16459788"
  },
  {
    "id": "d2-330",
    "tier": 2,
    "num": 384,
    "name": "魷魚螺肉蒜",
    "analysis": "乾魷魚、香菇與蝦米分別泡發切配，排骨先以螺肉罐頭汁抓醃；於鍋中依序炒香香菇、蝦米、排骨與魷魚。加入蒜白、螺肉、高湯、螺肉原汁與蠔油胡椒煮滾撈沫後小火燉煮三十分鐘，起鍋前熗入老酒並撒上蒜苗綠提香。",
    "reqs": {
      "刀工": 2,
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "魷魚螺肉蒜：傳說中的經典酒家菜，甘甜鹹香的美味記憶",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26402379"
  },
  {
    "id": "d2-331",
    "tier": 2,
    "num": 385,
    "name": "花椰菜米時蔬餐盒",
    "analysis": "先將蛋液炒至半熟盛出，再以橄欖油爆香香菇粒，依序拌炒秋葵、小黃瓜丁、花椰菜米與蔥辣調味。另起鍋以香菇絲與薑絲清炒芥蘭花與辣椒，最後與炒花椰菜米一同盛裝成餐盒。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 1,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "減脂便當料理-01-輕油脂纖纖盒餐",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25013952"
  },
  {
    "id": "d2-332",
    "tier": 2,
    "num": 386,
    "name": "韭黃炒牛肉",
    "analysis": "牛肉絲以醬油、米酒、紅薯澱粉與油封抓醃上漿十分鐘，韭黃切段、紅辣椒切斜片備用。熱油鍋快速滑炒牛肉絲至散開變色，隨即下韭黃與辣椒片快炒至斷生並微調鮮味起鍋。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韭黃炒牛肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25083633"
  },
  {
    "id": "lazy-232",
    "tier": 2,
    "num": 387,
    "name": "蜂糖杏仁千層酥（市售酥皮簡化版）",
    "isLazy": true,
    "analysis": "冷凍起酥皮趁未退冰切出約三公分寬條，將蛋白與糖粉打發成糖霜後均勻塗抹表面，撒上杏仁角並刷蜂蜜或楓糖漿。保持酥皮低溫入預熱 150°C 烤箱烘烤十分鐘至膨脹，關火後續燜五分鐘至上色酥脆。",
    "reqs": {
      "刀工": 1,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "♡宛の烘培好”食“光 ✿ 蜂糖杏仁千層酥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/2079998"
  },
  {
    "id": "d2-333",
    "tier": 2,
    "num": 388,
    "name": "餛飩湯麵",
    "analysis": "豬絞肉拌入蔥花、油蔥酥、米酒與鹽胡椒後，分次打入高湯攪拌至黏稠起膠，包入餛飩皮並沾水封緊邊角。熱鍋炒香油蔥酥沖入高湯與醬油煮成湯底，另鍋煮熟麵條與餛飩後盛碗組裝並搭青菜上桌。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "餛飩湯麵 by 美漂煮婦日記",
    "recipeUrl": "https://icook.tw/recipes/493874"
  },
  {
    "id": "d2-334",
    "tier": 2,
    "num": 389,
    "name": "金香地瓜巴斯克乳酪蛋糕",
    "analysis": "奶油乳酪室溫軟化後依序拌入二砂糖、分次加入全蛋與蛋黃、鮮奶油及玉米粉、鹽與肉桂粉並過篩兩次，再拌入帶細微顆粒的熟地瓜泥。倒入鋪高烘焙紙的模具，以 220°C 高溫短烤二十二至二十八分鐘後放涼冷藏至少六小時定型。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "金香地瓜巴斯克 by Fran Yang",
    "recipeUrl": "https://icook.tw/recipes/490907"
  },
  {
    "id": "d2-335",
    "tier": 2,
    "num": 390,
    "name": "午餐肉炒苦瓜",
    "analysis": "苦瓜刮除白囊切條並沸水汆燙冰鎮去苦，先炒熟大塊雞蛋盛起備用。原鍋依序爆香蔥白、紅蘿蔔、洋蔥、薑蒜後煎香午餐肉至微焦，再放入苦瓜、雞蛋與蔥綠快炒並以白胡椒與少量鹽微調鹹淡。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "午餐肉炒苦瓜，輕鬆美味的家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26564698"
  },
  {
    "id": "d2-336",
    "tier": 2,
    "num": 391,
    "name": "清爽雞肉湯麵",
    "analysis": "雞骨、雞腿肉與雞胗冷水下鍋加蔥薑焯去血沫並沖淨，先以雞骨搭紅蘿蔔、玉米、蔥薑與米酒小火微滾熬湯一小時半至兩小時並細篩過濾。續入雞腿與雞胗煮熟調味，另起大鍋水煮熟關廟麵並燙青菜，最後沖入滾燙雞高湯組裝上桌。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "零廚藝系列：清爽雞肉湯麵 by Mom of 4 daily",
    "recipeUrl": "https://icook.tw/recipes/494115"
  },
  {
    "id": "d2-337",
    "tier": 2,
    "num": 392,
    "name": "椰漿咖哩雞",
    "analysis": "雞腿切丁抓醃上漿，洋蔥、根莖蔬菜與蘋果切丁；中小火炒香洋蔥薑蒜、紅蘿蔔與馬鈴薯後，下咖哩粉炒出香氣並加蘋果拌勻。沖水煮滾後逐塊下雞肉燉至馬鈴薯鬆軟，最後拌入椰漿煮滾調味並以九層塔提香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "椰漿咖哩雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16475475"
  },
  {
    "id": "d2-338",
    "tier": 2,
    "num": 393,
    "name": "冬菜筍乾鴨肉湯",
    "analysis": "鴨肉先汆燙去血水，冬菜、筍乾洗淨並切好薑絲、牛蒡片與山藥片；起鍋將薑蒜與鴨肉配料炒香後加水，加入山藥與枸杞慢熬成湯，起鍋前以鹽、白胡椒粉與香油調味。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "冬菜筍乾鴨肉湯 by 悶莎",
    "recipeUrl": "https://icook.tw/recipes/469182"
  },
  {
    "id": "d2-339",
    "tier": 2,
    "num": 394,
    "name": "古早味薑母鴨",
    "analysis": "老薑切片以麻油中小火煸香，加入瀝乾鴨肉翻炒鎖住鮮甜並視需求舀出多餘浮油。倒入薑汁、米酒、當歸黃耆紅棗等中藥材與適量清水煮沸，轉中小火慢燉十分鐘後熄火燜煮，並以豆腐乳、蒜辣、醬油與糖拌勻沾醬搭配。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "道地古早味薑母鴨",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24230582"
  },
  {
    "id": "d2-340",
    "tier": 2,
    "num": 395,
    "name": "清蒸白帶魚捲",
    "analysis": "豆腐瀝乾切塊鋪盤並撒鹽與白胡椒，水滾後先入鍋蒸三分鐘。開蓋放上白帶魚捲，撒上薑絲、蔥花、辣椒並淋米酒、魚露、醬油與少許油，續蒸九分鐘至魚肉剛熟即可上桌。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "清蒸白帶魚捲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26390936"
  },
  {
    "id": "d2-341",
    "tier": 2,
    "num": 396,
    "name": "糖炒湯圓",
    "analysis": "糯米粉分次加水、糖與油揉成糰並搓圓，入滾水煮熟後過冷水瀝乾，綜合堅果另行敲碎備用。中小火熱油加黑糖與少許鹽炒成糖漿狀，倒入湯圓炒至均勻裹上糖衣，最後撒上堅果碎、芝麻與乾燥桂花。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "糖炒湯圓",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26857625"
  },
  {
    "id": "lazy-233",
    "tier": 2,
    "num": 397,
    "name": "茄汁蛤蜊義大利麵（調理醬簡化版）",
    "isLazy": true,
    "analysis": "蛤蜊先泡水吐沙、洋蔥切絲，另鍋滾水加鹽煮義大利麵七分鐘瀝乾。熱鍋炒香洋蔥後下蛤蜊、市售茄汁羅勒醬與水煮至開殼，先撈起蛤蜊避免過老，拌入麵條與義式香料炒勻後再倒回蛤蜊合拌。",
    "reqs": {
      "備料": 1,
      "煎炒": 1,
      "蒸燉": 1,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "超好吃ㄉ茄汁蛤蜊義大利麵🍝",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25650917"
  },
  {
    "id": "d2-342",
    "tier": 2,
    "num": 398,
    "name": "照燒鮭魚",
    "analysis": "鮭魚擦乾水分後皮面朝下以中小火煎四至五分鐘，翻面續煎至七八分熟。倒入醬油、味醂、米酒、糖與薑泥調成的照燒醬，轉小火邊煨邊反覆淋醬收稠至兩面呈焦糖光澤。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "照燒鮭魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25478681"
  },
  {
    "id": "d2-343",
    "tier": 2,
    "num": 399,
    "name": "韓式牛肉泡菜湯",
    "analysis": "先以中火將牛肉片煎至表面變色盛起覆錫箔保溫，擦乾鍋面再下油炒軟洋蔥絲、紅蔥頭與蔥白。沖入熱水煮滾化開韓式辣椒膏，依序下牛肉連肉汁及韓式泡菜煮滾熄火，撒蔥花與胡蘿蔔花點綴。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式牛肉泡菜湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16002854"
  },
  {
    "id": "d2-344",
    "tier": 2,
    "num": 400,
    "name": "秋葵燒肉",
    "analysis": "秋葵以鹽搓去茸毛並刨除硬蒂，豬二層肉修油剪條後以蠔油、五香粉與白胡椒醃十五分鐘。小火爆香蒜末並加蓋蒸炒秋葵一分鐘推至鍋邊，再將肉條平鋪分面各煎三分鐘，先盛出秋葵並將肉熄火靜置五分鐘鎖汁，最後復火煎出焦香。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "秋葵燒肉 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/492904"
  },
  {
    "id": "d2-345",
    "tier": 2,
    "num": 401,
    "name": "緞帶蘿蔔燉雞",
    "analysis": "雞腿排抹鹽與白胡椒冷藏醃漬，白蘿蔔厚削去苦皮後刨成長薄片；雞皮朝下中小火煎至金黃再略翻面剪塊。下蘿蔔片裹勻雞油鋪底、雞塊置上，加清水與米酒小火加蓋慢燉十五至二十分鐘，試味微調並撒蔥花。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "緞帶蘿蔔燉雞 by 水瓶貓 ü",
    "recipeUrl": "https://icook.tw/recipes/496881"
  },
  {
    "id": "lazy-235",
    "tier": 2,
    "num": 402,
    "name": "香料烤雞腿（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "將香菜根、大蒜與白胡椒粒搗碎後拌入醬油與糖，醃漬雞腿與雞胸至少一至兩小時，再與切塊馬鈴薯、番茄及玉米筍一同鋪入氣炸鍋。每十分鐘翻面並使蔬菜沾附肉汁，烤二十分鐘先取出熟透的雞胸，雞腿續烤至全熟後於番茄撒上義式香料盛盤。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "炸烤": 1,
      "調味": 2
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香料烤雞腿（氣炸鍋料理） by 珍妮花",
    "recipeUrl": "https://icook.tw/recipes/446228"
  },
  {
    "id": "d2-346",
    "tier": 2,
    "num": 403,
    "name": "香菇芋頭瘦肉粥",
    "analysis": "乾香菇泡發切絲並保留香菇水，豬肉絲先以米酒與胡椒鹽抓醃；熱鍋依序爆香香菇、蝦米、肉絲並煸香芋頭。另鍋加水將隔夜飯邊攪防沾煮軟，再倒入炒香的配料同煮至均勻入味。",
    "reqs": {
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香菇芋頭瘦肉粥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24112150"
  },
  {
    "id": "d2-347",
    "tier": 2,
    "num": 404,
    "name": "香蕉堅果磅蛋糕",
    "analysis": "軟化無鹽奶油加砂糖打發泛白，分三次加入室溫全蛋打勻防油水分離，再切拌入低筋麵粉、泡打粉、香蕉泥、蜂蜜與堅果；入模震出氣泡後以預熱烤箱 180°C 烘烤約 42～45 分鐘，以竹籤刺入確認中心熟透。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "香蕉堅果磅蛋糕 by VivienCheng",
    "recipeUrl": "https://icook.tw/recipes/493555"
  },
  {
    "id": "d2-348",
    "tier": 2,
    "num": 405,
    "name": "洋蔥牛肉湯",
    "analysis": "牛肋條切塊煎香取出，原鍋小火慢炒洋蔥絲至金黃並拌炒麵粉增稠，再回鍋牛肉與蒜末、紅酒煮沸揮發酒精，加月桂葉、義式香料與水小火慢燉 30～40 分鐘至軟熟；盛碗鋪吐司與起司絲，入 200°C 烤箱焗烤至融化金黃。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "炸烤": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "西式湯品｜洋蔥牛肉湯 by Pepe／林睿琦",
    "recipeUrl": "https://icook.tw/recipes/479645"
  },
  {
    "id": "d2-349",
    "tier": 2,
    "num": 406,
    "name": "芋頭炆臘鴨腿",
    "analysis": "芋頭去皮切塊半煎炸至金黃定型，臘鴨腿冷水下鍋汆燙去鹹切塊；熱鍋煸香薑片與臘鴨腿，下蒜頭、蔥白與紅蔥頭爆香，合炒臘腸與芋頭後加花雕酒、胡椒粉與水炆煮 10 分鐘，起鍋前拌入蔥綠與朝天椒提香。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "芋頭炆臘鴨腿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16679695"
  },
  {
    "id": "d2-350",
    "tier": 2,
    "num": 407,
    "name": "老母雞燉松茸",
    "analysis": "老母雞斬塊汆燙 3 分鐘後以溫熱水洗淨浮沫雜質，入砂鍋加薑片、米酒與沸水加蓋小火慢燉 2 小時；新鮮松茸輕洗泥土削根切約 3 毫米厚片，於最後 15 分鐘同紅棗與鹽入鍋煮熟保留清香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "老母雞燉松茸",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25072998"
  },
  {
    "id": "d2-351",
    "tier": 2,
    "num": 408,
    "name": "香菇土雞湯",
    "analysis": "土雞斬塊剔出雞脂肪，乾香菇溫水泡發保留香菇水；乾鍋小火將雞脂煉成金黃雞油後爆香薑片，中火煸炒雞塊至微黃，再轉砂鍋加熱水、香菇與過濾香菇水撈沫小火慢燉 90～120 分鐘，起鍋前下枸杞與鹽提鮮。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香菇土雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26404568"
  },
  {
    "id": "lazy-238",
    "tier": 2,
    "num": 409,
    "name": "蘋果南瓜可樂餅（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "蘋果切碎丁加糖與檸檬醃漬後小火煮成蘋果醬，南瓜蒸熟壓泥與蘋果醬、乳酪絲拌勻捏球並依序裹麵粉、蛋液與麵包粉；表面抹少許油以氣炸鍋 200°C 分兩面各氣炸 6 分鐘與 5 分鐘取代傳統油炸。",
    "reqs": {
      "刀工": 1,
      "蒸燉": 1,
      "炸烤": 1,
      "塑形": 2
    },
    "tags": [
      "日式",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蘋果南瓜可樂餅×氣炸鍋料理 by 傻里傻氣的蝸牛",
    "recipeUrl": "https://icook.tw/recipes/452389"
  },
  {
    "id": "d2-352",
    "tier": 2,
    "num": 410,
    "name": "台式白蘿蔔糕",
    "analysis": "白蘿蔔分別刨細絲及打汁過濾取蘿蔔水，先乾炒蘿蔔絲加鹽冰糖至透明放涼，再與在來米粉、太白粉調成的蘿蔔粉漿小火拌煮 10～12 分鐘糊化至立鏟不倒；入模排氣蒸 45 分鐘並冷藏一晚定型，切塊以豬油煎至雙面金黃。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "塑形": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蘿蔔糕/素/台灣小吃/電子鍋 by Helen（海倫小姐）",
    "recipeUrl": "https://icook.tw/recipes/495583"
  },
  {
    "id": "d2-353",
    "tier": 2,
    "num": 411,
    "name": "臘腸上海菜飯",
    "analysis": "臘腸蒸熟切丁、青江菜切碎抓鹽殺青去生味；油鍋先煸臘腸出油再爆香薑蒜末，下生米翻炒嗆米酒並注雞高湯調味後入電鍋煮熟，開鍋趁熱拌入殺青青江菜碎。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "中式上海菜飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14771647"
  },
  {
    "id": "d2-354",
    "tier": 2,
    "num": 412,
    "name": "蛤蜊鯛魚片蒸蛋",
    "analysis": "鯛魚斜切 1 公分厚片以鹽、米酒、白胡椒抓醃去味，先以薑水煮開蛤蜊與微燜魚片並過濾冷卻海味高湯；依蛋液與高湯黃金比例調勻過篩，瓦斯爐鍋蓋留縫中小火蒸 12～15 分鐘至滑嫩無氣孔，最後擺回海鮮再燜 2 分鐘撒蔥花。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "湯汁": 2,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蛤蠣鯛魚片蒸蛋(用瓦斯爐蒸)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25576379"
  },
  {
    "id": "d2-355",
    "tier": 2,
    "num": 413,
    "name": "古早味黑糖粉粿",
    "analysis": "將樹薯粉以冷水調開，另煮梔子取天然金黃沸水沖入粉漿並持續攪拌糊化，再以電鍋外鍋 1 杯水蒸熟放涼；黑糖先以中小火乾炒出香再加水熬成黑糖膏，淋於切塊粉粿上享用。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 1,
      "湯汁": 2,
      "塑形": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "古早味黑糖粉粿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24882459"
  },
  {
    "id": "d2-356",
    "tier": 2,
    "num": 414,
    "name": "古早味紫山藥葡萄乾煎餅",
    "analysis": "紫山藥以鐵湯匙刮皮保留花青素並磨泥秤重，依比例拌入樹薯粉、玉米粉、砂糖與葡萄乾成濃稠粉糊；平底鍋中小火少油下小團粉糊待定型再翻面壓實壓薄，煎至雙面金黃熟透。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "塑形": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "年菜募集-古早味紫山藥葡萄乾煎餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25367982"
  },
  {
    "id": "d2-357",
    "tier": 2,
    "num": 415,
    "name": "零卡可樂雞翅",
    "analysis": "雞翅劃刀助入味，熱油與薑蒜片一同煎至雙面微黃，再下米酒與鰹魚醬油翻面上色；倒入零卡可樂燉煮翻面至醬汁收乾包覆雞翅，起鍋撒白芝麻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "簡單版甜甜零卡可樂雞翅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25243926"
  },
  {
    "id": "lazy-241",
    "tier": 2,
    "num": 416,
    "name": "荷葉芋頭排骨（電鍋懶人版）",
    "isLazy": true,
    "analysis": "排骨以麵粉搓洗淨血污，與蒜末、薑末、沙茶醬、酒釀、香油及市售蒸肉粉拌勻冷藏隔夜入味，省去自炒磨米工序；鋪於泡軟乾荷葉上並改以電鍋外鍋 6 杯水免顧火蒸熟，開葉撒蔥花與辣椒末。",
    "reqs": {
      "備料": 2,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "蒸烤油炸",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "荷葉芋頭排骨",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/12828690"
  },
  {
    "id": "lazy-242",
    "tier": 2,
    "num": 417,
    "name": "鹹蛋芋頭粥（電鍋懶人版）",
    "isLazy": true,
    "analysis": "乾香菇泡發切絲留原汁、肉絲以米酒抓醃，熱鍋爆香蔥酥與香菇絲後拌炒芋頭塊與肉絲並以醬油上色；連洗淨生米、香菇水與 11 米杯水移入電鍋以外鍋 2 杯水免顧火煮熟，起鍋拌入鹹蛋碎、白胡椒、鹽、香油與芹菜珠。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "(半電鍋)鹹蛋芋頭粥",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26434500"
  },
  {
    "id": "d2-358",
    "tier": 2,
    "num": 418,
    "name": "干貝蛤蜊燴豆腐",
    "analysis": "冷凍小干貝瀝乾以粉與胡椒抓拌上漿，爆香部分蔥花蒜末略煎干貝後加水、蛤蜊肉、蟹肉絲與豆腐煮滾；以素蠔油、黑白胡椒、鹽、糖與餘下蒜末試味調整，再轉小火分次淋太白粉水推勻勾芡煮熟粉漿，撒蔥花起鍋。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "蒸燉": 1,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "干貝蛤蜊燴豆腐 by j",
    "recipeUrl": "https://icook.tw/recipes/497393"
  },
  {
    "id": "d2-359",
    "tier": 2,
    "num": 419,
    "name": "日式拉麵叉燒",
    "analysis": "五花肉捲緊以保鮮膜包覆冷凍定型後改以棉線綑綁牢固，浸入醬油、米酒、糖、薑蒜滷汁冷藏醃漬隔夜；先煎焦肉捲表面封汁，再連滷汁與蔥結蓋留縫小火慢燉 1 小時，放涼切薄片後微煎焦香。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "塑形": 2
    },
    "tags": [
      "日式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式叉燒｜拉麵不可或缺的主角",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25382411"
  },
  {
    "id": "d2-360",
    "tier": 2,
    "num": 420,
    "name": "培根鮮菇上海菜飯",
    "analysis": "乾香菇泡開留香菇水並混合滴雞精將白米煮成風味飯；原鍋免油乾煸培根出油，爆香櫻花蝦、蒜末、香菇條與鴻禧菇後拌入熟飯鋪平，鋪上細切青江菜與紅蘿蔔絲分兩段加蓋小火燜熟並試味調整。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【透食】上海菜飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14711958"
  },
  {
    "id": "d2-361",
    "tier": 2,
    "num": 421,
    "name": "蔥燒虱目魚柳（風味變奏）",
    "analysis": "虱目魚柳洗淨瀝乾以醬油、白胡椒粉與太白粉抓醃冷藏 15 分鐘上漿，小火爆香薑絲、蔥白與蒜瓣後均勻鋪入魚柳加蓋燒煮 3 分鐘；輕手翻面並淋入醬油與米酒再蓋鍋醬燒 2 分鐘，起鍋前拌入蔥綠與去籽辣椒片。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蔥燒魚柳 / 簡單便當菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26658099"
  },
  {
    "id": "d2-362",
    "tier": 2,
    "num": 422,
    "name": "韭菜鮮肉水餃",
    "analysis": "前腿絞肉以肉錘槌打成細泥，加入薑泥、雞蛋、鹽、白胡椒粉與麻油打勻起膠，拌入韭菜末冷藏 1 小時後以水餃皮虎口擠捏包緊；滾水推散加蓋煮沸，點冷水轉中火續煮 5 分鐘熟透。",
    "reqs": {
      "備料": 2,
      "火候": 1,
      "蒸燉": 1,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "自己包水餃（肉多多版）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26928904"
  },
  {
    "id": "d2-363",
    "tier": 2,
    "num": 423,
    "name": "香菇芋頭絲炒豆皮",
    "analysis": "芋頭切粗絲先行蒸熟，豆皮與香菇切片；熱鍋爆香香菇後下豆皮加鹽炒勻，再倒入熟芋頭絲、醬油水與香料粉拌炒至收乾。",
    "reqs": {
      "刀工": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "香菇芋頭絲炒豆皮（純素）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23979334"
  },
  {
    "id": "lazy-249",
    "tier": 2,
    "num": 424,
    "name": "菠菜盒子（水餃皮簡化版）",
    "isLazy": true,
    "analysis": "豆干片薄切絲、菠菜分梗葉切段，依序炒香蛋碎、炒熟菠菜瀝水，再小火煸香豆干絲、蒜末與蝦皮調味合餡；將三張市售水餃皮疊合擀薄包入內餡捏緊壓平，小火少油乾烙雙面與側邊至金黃。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 1
    },
    "tags": [
      "中式家常",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "中式早餐 / 菠菜盒子",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25350390"
  },
  {
    "id": "d2-364",
    "tier": 2,
    "num": 425,
    "name": "法式焦糖烤布蕾",
    "analysis": "牛奶、鮮奶油與香草粉煮至微滾並加蓋靜置降溫，過濾後沖入拌勻的蛋黃砂糖中，入模撈泡以 100°C 低溫烤 45～50 分鐘冷藏定型，食用前表面分兩次撒糖以噴槍炙燒出焦糖脆殼。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "法式焦糖烤布蕾Crème brûlée",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17071454"
  },
  {
    "id": "d2-365",
    "tier": 2,
    "num": 426,
    "name": "蛤蜊蒸蛋",
    "analysis": "蛤蜊汆燙至剛開殼即撈出排盤，取 530ml 放涼的蛤蜊湯與 4 顆蛋液、少許鹽拌勻過篩並撈除氣泡，以 100°C 蒸氣蒸 20 分鐘至滑嫩凝固，淋醬油香油撒蔥花。",
    "reqs": {
      "備料": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蛤蠣蒸蛋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25656138"
  },
  {
    "id": "d2-366",
    "tier": 2,
    "num": 427,
    "name": "爐烤蘋果南瓜濃湯",
    "analysis": "南瓜、洋蔥與蘋果切塊拌橄欖油鹽胡椒，以 180°C 烘烤 40 分鐘至熟透焦香，移入湯鍋加水以攪拌棒打成細泥，小火煮滾溶入起司絲與牛奶後熄火，以餘溫融化奶油調味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "炸烤": 1,
      "調味": 1,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "爐烤好純南瓜濃湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26922234"
  },
  {
    "id": "d2-367",
    "tier": 2,
    "num": 428,
    "name": "紅燒滷棒腿",
    "analysis": "棒棒腿擦乾煎至雙面金黃取出，爆香薑蒜蔥白並炒融冰糖，加入醬油、米酒與素蠔油煮滾放回雞腿上色，加水最小火加蓋慢燉 10 分鐘後轉中大火持續澆淋收濃醬汁。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅燒滷棒腿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26771586"
  },
  {
    "id": "d2-368",
    "tier": 2,
    "num": 429,
    "name": "地中海風味蝦串",
    "analysis": "鮮蝦去頭去殼留尾，以切碎的紅蔥頭、蒜仁、香菜、檸檬皮汁、海鹽、白胡椒與橄欖油醃漬入味，平底鍋兩面煎熟上色後串起，佐小黃瓜片、聖女番茄與百里香裝飾。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "煎炒": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "地中海風味蝦串",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15587647"
  },
  {
    "id": "d2-369",
    "tier": 2,
    "num": 430,
    "name": "咖哩歐姆蛋包飯",
    "analysis": "蛋液過篩去筋加牛奶，以刷油平底鍋與固定鋼圈小火傾斜鍋身快速翻摺成橄欖型歐姆蛋；另炒蒜片、洋蔥、高麗菜、雞胸肉與番茄醬白飯，扣碗塑形並淋上咖哩組裝。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "塑形": 2,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "歐姆蛋 by 瑜瑜",
    "recipeUrl": "https://icook.tw/recipes/496415"
  },
  {
    "id": "d2-370",
    "tier": 2,
    "num": 431,
    "name": "瓜仔雞湯",
    "analysis": "乾香菇泡軟切塊並留香菇水，雞肉冷水焯水洗淨；鑄鐵鍋略炒雞肉、薑片、蒜頭與香菇後，倒入脆瓜罐頭、香菇水與清水煮滾撈浮沫，加蓋小火燉 20～30 分鐘以鹽微調。",
    "reqs": {
      "備料": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鑄鐵鍋「瓜仔雞湯」簡單調味就很好喝！！",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26536562"
  },
  {
    "id": "d2-371",
    "tier": 2,
    "num": 432,
    "name": "蔥油雞腿湯",
    "analysis": "少油煸香薑片後將雞腿皮朝下中小火煎至金黃，加蔥段煸香沿鍋邊熗米酒並沖熱水，移入湯鍋加水煮滾撈沫，以鹽與白胡椒調味加蓋小火燉 15～20 分鐘，起鍋撒大量蔥末。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔥油雞腿湯｜20分鐘湯品 by 角落媽媽的家常餐桌",
    "recipeUrl": "https://icook.tw/recipes/497014"
  },
  {
    "id": "d2-372",
    "tier": 2,
    "num": 433,
    "name": "素炒三杯時蔬",
    "analysis": "杏鮑菇、茄子、青椒切塊與薑片、辣椒斜片；冷油以香油和黑麻油小火慢煸薑片出香，下蔬菜加蓋燜軟 2～4 分鐘，再以黑醋、醬油、味醂與香菇風味粉拌炒均勻。",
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
    "recipeTitle": "(烹大師香菇風味) 素炒三杯時蔬-杏鮑菇,茄子,青椒",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24552577"
  },
  {
    "id": "lazy-252",
    "tier": 2,
    "num": 434,
    "name": "炸雞柳丼飯（氣炸鍋懶人版）",
    "isLazy": true,
    "analysis": "雞里肌以五香、肉桂、孜然、白胡椒與醬油米酒醃漬數小時，依序裹地瓜粉、蛋液與麵包粉冷藏回潮，抹橄欖油以氣炸鍋 160°C 氣炸 8 分鐘；搭配冰鎮去辣的洋蔥絲，擠蜂蜜芥末醬與七味粉擺盤。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "炸烤": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "炸雞柳丼飯 by 連翊廷",
    "recipeUrl": "https://icook.tw/recipes/485293"
  },
  {
    "id": "d2-373",
    "tier": 2,
    "num": 435,
    "name": "涼拌海帶干絲",
    "analysis": "紅蘿蔔切絲、芹菜切段、蒜拍末與去籽辣椒切末；滾水加鹽依耐煮度分段汆燙海帶絲、干絲與紅蘿蔔芹菜，撈起瀝乾拌入胡麻油、十三香胡椒鹽與辛香料。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "涼拌海帶干絲 / 家常小菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24025167"
  },
  {
    "id": "d2-374",
    "tier": 2,
    "num": 436,
    "name": "石蟹上海菜飯",
    "analysis": "石蟹刷洗開殼去除肺葉心胃並敲裂蟹螯，鋪薑片蒸 10 分鐘吹涼手拆蟹肉並保留蒸蟹高湯；另蒸熟藜麥白飯，熱鍋炒軟青江菜與培根後，倒入蒸蟹原汁、米飯與蟹肉拌炒均勻。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "統籌": 2
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "喜氣洋洋石蟹上海菜飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/13857839"
  },
  {
    "id": "d2-375",
    "tier": 2,
    "num": 437,
    "name": "菜脯烘蛋",
    "analysis": "菜脯切碎換水洗三次擰乾去鹹，乾鍋小火煸香放涼後拌入加油打散的蔥花蛋液；小火熱油下鍋以筷子畫圈助蓬鬆，加蓋烘 3 分鐘至八分熟，扣盤整片翻面回鍋不蓋鍋續烘 1.5 分鐘至表面酥香。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "菜脯烘蛋 / 家常菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24264043"
  },
  {
    "id": "d2-376",
    "tier": 2,
    "num": 438,
    "name": "奶油蛤蜊鮮菇燉飯",
    "analysis": "長秈米洗淨泡水半小時；炒香洋蔥丁與綜合菇至收水，加入泡好的生米與奶油拌炒，倒入高湯與鮮奶煮開後轉最小火加蓋燜 10 分鐘，待米心略硬下蛤蜊續煮 5 分鐘並熄火餘溫燜 10 分鐘，加鹽與起司粉拌勻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶油蛤蜊菇菇燉飯 by 做便當給迪爾桑吃",
    "recipeUrl": "https://icook.tw/recipes/481692"
  },
  {
    "id": "d2-377",
    "tier": 2,
    "num": 439,
    "name": "三杯松阪豬",
    "analysis": "杏鮑菇切滾刀乾煎至金黃備用；香油煸香薑片與蒜片，下松阪豬兩面煎微焦後回鍋杏鮑菇，加入米酒、醬油、麻油與辣椒收汁至半乾，起鍋前下九層塔翻炒提香。",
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
    "recipeTitle": "三杯松阪豬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24697869"
  },
  {
    "id": "d2-378",
    "tier": 2,
    "num": 440,
    "name": "香煎蘆筍佐希臘優格",
    "analysis": "小火乾炒白芝麻、乾辣椒末與黑胡椒粒逼香，淋橄欖油與蒜末拌炒整段蘆筍至爽脆加鹽調味；平盤鋪原味希臘優格淋橄欖油、檸檬汁與蜂蜜，擺上熱蘆筍沾食。",
    "reqs": {
      "火候": 2,
      "煎炒": 1,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "煎蘆筍佐希臘式優格",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26280561"
  },
  {
    "id": "d2-379",
    "tier": 2,
    "num": 441,
    "name": "三杯白帶魚",
    "analysis": "白帶魚塊先以烤箱烤熟定型；另鍋小火以香油煸香薑絲，離火熗入酒、味醂、醬油與胡椒粉，沖入昆布柴魚高湯煮滾後下魚塊小火煨煮，收汁至八成乾下九層塔搖鍋裹汁防碎。",
    "reqs": {
      "火候": 2,
      "蒸燉": 2,
      "炸烤": 1,
      "調味": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "三杯白帶魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24866421"
  },
  {
    "id": "d2-380",
    "tier": 2,
    "num": 442,
    "name": "黑麥啤酒雞肉飯",
    "analysis": "雞翅下鍋煎至表皮金黃，加入紅蘿蔔、洋蔥與香辛料粉拌炒後再炒洗淨生米，倒入黑啤酒與適量清水煮滾，下青豆仁轉小火加蓋燜 20 分鐘至米心熟透不黏鍋。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "黑麥啤酒雞肉飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26832760"
  },
  {
    "id": "d2-381",
    "tier": 2,
    "num": 443,
    "name": "泡菜午餐肉沙拉脆杯",
    "analysis": "馬鈴薯、紅蘿蔔切片與雞蛋同蒸熟搗碎，小黃瓜切片鹽漬殺青擠水，午餐肉切丁煎微焦；墨西哥薄餅皮壓入馬芬模刷油氣炸或烤成脆杯放涼，填入拌合泡菜、小黃瓜、午餐肉與美乃滋的馬鈴薯沙拉並點綴。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "炸烤": 1,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "韓香金酥・泡菜午餐肉脆脆杯 by 匙生活甜｜雪如兒SnowLike",
    "recipeUrl": "https://icook.tw/recipes/497255"
  },
  {
    "id": "d2-382",
    "tier": 2,
    "num": 444,
    "name": "雙豆蓮藕雞腳煲湯",
    "analysis": "雞腳加薑片冷水焯水洗淨，花豆赤小豆浸泡 1 小時，陳皮泡軟刮去白瓤，蓮藕紅蘿蔔切塊；全料配蜜棗無花果入鍋大火滾 15 分鐘後轉小火煲 1.75 小時，起鍋加鹽調味。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "煲湯：雙豆蓮藕雞腳湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14685233"
  },
  {
    "id": "d2-383",
    "tier": 2,
    "num": 445,
    "name": "蔥油拌麵",
    "analysis": "豬油加蔥段全程小火慢煸至金黃焦香後撈出蔥段，原鍋蔥油加入蠔油、醬油與糖小火煮勻成醬，熄火拌入熟麵條並鋪回焦香蔥段。",
    "reqs": {
      "火候": 2,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 1
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "蔥油拌麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25016025"
  },
  {
    "id": "d2-384",
    "tier": 2,
    "num": 446,
    "name": "全素香料南瓜蛋糕",
    "analysis": "栗子南瓜蒸熟壓泥並以棉布濾壓去水取 200 克，拌勻糖、油、肉桂荳蔻薑丁香粉、柳橙皮屑與天然酵種棄種，再切拌麵粉與小蘇打粉；以 180～190°C 烤 55～70 分鐘至不沾黏，放涼淋柳橙糖霜。",
    "reqs": {
      "備料": 2,
      "炸烤": 2,
      "調味": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "南瓜蛋糕 - 全素點心",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26788871"
  },
  {
    "id": "d2-385",
    "tier": 2,
    "num": 447,
    "name": "免揉手作麵包",
    "analysis": "將水、酵母、麵粉、鹽與橄欖油混勻成高含水麵糰靜置 30 分鐘，分兩次沾油與沾水折疊四邊並置於保溫電鍋發酵 30 分鐘，刮入烤盤以 230°C 高溫烘烤 25 分鐘出爐切片。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "炸烤": 2,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "🥯 手作麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24598039"
  },
  {
    "id": "d2-386",
    "tier": 2,
    "num": 448,
    "name": "蛤蠣巧達濃湯",
    "analysis": "洋蔥、西洋芹、馬鈴薯與厚培根切丁，先以小火慢炒奶油與麵粉成濃稠油麵糊備用；另鍋煎香培根、分序炒軟蔬菜後沖入沸水煮軟馬鈴薯，下培根、蛤蠣、鮮奶油、鮮奶與奶油麵粉糊中小火攪拌濃稠並以鹽與黑胡椒調味。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蛤蠣巧達濃湯/聖誕節湯品 by 熊主婦料理手帳",
    "recipeUrl": "https://icook.tw/recipes/469965"
  },
  {
    "id": "d2-387",
    "tier": 2,
    "num": 449,
    "name": "醬㸆秋刀魚",
    "analysis": "秋刀魚洗淨擦乾剪半，不沾鍋中火兩面煎至金黃並小心翻面防破皮，取出魚後拭淨鍋中餘油焦渣；放回秋刀魚淋入醬油、二砂糖與水，蓋上自製烘焙紙落蓋小火慢㸆約 17 分鐘至醬汁收濃剩三分之一。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "嘉釀“㸆”秋刀魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24071042"
  },
  {
    "id": "d2-388",
    "tier": 2,
    "num": 450,
    "name": "老菜脯冬瓜蛤蠣湯",
    "analysis": "冬瓜削皮去囊籽切塊、薑切片、老菜脯略沖洗，一同冷水入鍋煮滾後轉小火慢燉 40 分鐘至冬瓜軟爛；起鍋前放入蛤蠣與米酒煮至全數開殼，依天然鹹度微調即成。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【老菜脯冬瓜蛤蠣湯】養胃生津、去心火",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15082794"
  },
  {
    "id": "d2-389",
    "tier": 2,
    "num": 451,
    "name": "鮭魚咖哩飯",
    "analysis": "青花菜滾水燙熟，甜椒切塊、鴻禧菇掰散，鮭魚切塊加鹽抓醃後以平底鍋煎至雙面上色盛起；利用原鍋魚油炒香菇類與甜椒，加水煮滾溶化咖哩塊並補咖哩粉，最後放回鮭魚與青花菜煮勻。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 1
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鮭魚咖哩飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25380927"
  },
  {
    "id": "d2-390",
    "tier": 2,
    "num": 452,
    "name": "泰式蜂蜜香煎豬肉",
    "analysis": "豬梅花肉片以香菜根末、蒜末、蜂蜜、棕櫚糖、蠔油、醬油與白胡椒抓醃至少 30 分鐘，另以魚露、檸檬汁、蜂蜜、蒜末、辣椒與香菜葉調成泰式沾醬；中火熱不沾鍋將肉片連少許醃汁快速翻煎約 3 分鐘防焦熟透，佐生菜番茄與沾醬享用。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "(宏基蜂蜜)蜂蜜烤豬肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23978191"
  },
  {
    "id": "d2-391",
    "tier": 2,
    "num": 453,
    "name": "香蒜乾煸五花肉",
    "analysis": "熱鍋少油潤鍋後開小火慢煸五花肉片，聽水氣聲逼出油脂至無冒泡聲且鍋油清澈；倒出多餘豬油後轉大火下胡椒鹽與十三香炒勻，最後放蒜苗段與辣椒快炒起鍋。",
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
    "recipeTitle": "香蒜乾煸五花肉 by 湊伙搭實驗廚房",
    "recipeUrl": "https://icook.tw/recipes/447082"
  },
  {
    "id": "d2-392",
    "tier": 2,
    "num": 454,
    "name": "腐乳烤雞翅",
    "analysis": "二節雞翅兩面劃刀，與搗勻的豆腐乳、腐乳汁、醬油、米酒、蜂蜜、麻油及水抓拌冷藏醃漬過夜；旋風烤箱預熱 180°C 烘烤約 30 分鐘，於第 15 分鐘翻面確保上色均勻。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "炸烤": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "腐乳烤雞翅-家的日常",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24027941"
  },
  {
    "id": "d2-393",
    "tier": 2,
    "num": 455,
    "name": "南洋花生醬沙嗲雞肉串",
    "analysis": "去骨雞腿切塊以薑黃粉、辣椒粉、蒜泥、檸檬汁與料理酒按摩醃漬 30 分鐘，另將花生醬、椰奶、咖哩粉、醬油、蜂蜜與檸檬汁小鍋煮沸成沙嗲醬；雞肉串籤後以 170°C 烤箱烤 12 至 15 分鐘，出爐淋上沙嗲醬。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "炸烤": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "韓式／南洋",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "南洋風味～花生醬沙嗲雞肉串",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17151124"
  },
  {
    "id": "d2-394",
    "tier": 2,
    "num": 456,
    "name": "馬鈴薯蔬菜蛋餅",
    "analysis": "馬鈴薯切薄片鋪入熱油鍋中火煎 4 至 5 分鐘至定型上色後翻面，倒入調味蛋液並鋪上生菜碎、番茄片與乳酪絲；待蛋熟且乳酪融化後淋入韓式辣醬、醬油、味醂與醋糖香油調成的醬汁對折盛盤。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "馬鈴薯蔬菜蛋餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26860826"
  },
  {
    "id": "d2-395",
    "tier": 2,
    "num": 457,
    "name": "家常蔬菜肉絲湯麵",
    "analysis": "高麗菜切塊、豬肉與紅蘿蔔切絲、黃豆芽去根、海帶芽泡開，另鍋煮熟寬麵；熱油鍋炒豬肉絲與時蔬至半熟，沖入高湯與淡醬油、鹽、糖煮熟後下熟麵略煮，盛盤撒玉米粒與海帶芽。",
    "reqs": {
      "刀工": 2,
      "煎炒": 1,
      "蒸燉": 1,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "蔬菜湯麵 by patty",
    "recipeUrl": "https://icook.tw/recipes/489838"
  },
  {
    "id": "d2-396",
    "tier": 2,
    "num": 458,
    "name": "奶香肉末蒸蛋",
    "analysis": "豬絞肉以醬油、砂糖、白胡椒與米酒醃漬 20 分鐘，雞蛋打散並過篩兩次後與牛奶、鹽及醃絞肉拌勻；外鍋加水蒸至蛋液細嫩凝固且肉末熟透，起鍋撒青蔥點綴。",
    "reqs": {
      "備料": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "奶香肉末蛋 by 雅娟Amy",
    "recipeUrl": "https://icook.tw/recipes/495894"
  },
  {
    "id": "d2-397",
    "tier": 2,
    "num": 459,
    "name": "台式滷米血",
    "analysis": "豬血糕切小塊，鑄鐵鍋小火炒香蒜末、辣椒與薑泥，加入水、香菇素蠔油、五香粉與冰糖煮勻；放入米血加蓋小火滷 5 分鐘後翻面均勻沾醬，再小火開蓋續煮約 5 分鐘至軟糯入味並撒蔥花與九層塔。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "滷米血/下酒菜",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26327697"
  },
  {
    "id": "d2-398",
    "tier": 2,
    "num": 460,
    "name": "泰式黃咖哩炸雞飯",
    "analysis": "雞腿肉丁以醬油、米酒、糖、胡椒與全蛋抓醃後拌地瓜粉，於 180°C 油鍋炸至金黃酥脆；另鍋炒香洋蔥、紅蘿蔔與黃咖哩醬，加椰奶與水以魚露糖鹽調味燉至紅蘿蔔軟爛濃稠，澆飯擺上炸雞上桌。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "蒸燉": 2,
      "炸烤": 2,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "韓式／南洋",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泰式黃咖哩炸雞飯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16052353"
  },
  {
    "id": "d2-399",
    "tier": 2,
    "num": 461,
    "name": "客家炆三層肉",
    "analysis": "熱鍋爆香白胡椒粒、薑片與蔥段，下帶皮五花肉塊兩面煎至微焦後灒花雕酒，加冰糖、生抽、老抽與水煮沸轉小火燜 30 分鐘；熄火不開蓋續焗 15 分鐘，最後大火收汁 10 分鐘至油亮濃稠。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "粵菜／閩菜",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "客家炆三層肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16946713"
  },
  {
    "id": "d2-400",
    "tier": 2,
    "num": 462,
    "name": "泰式涼拌海鮮",
    "analysis": "鮮蝦開背、透抽抽去軟骨洗淨切圈、鮭魚切塊，分兩批以滾水熄火餘溫浸熟海鮮保持嫩度；空檔切洋蔥絲、紅蔥頭片、蒜末、辣椒圈與薄荷，調勻魚露、椰糖、檸檬汁與薑泥拌入海鮮即成。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "泰式涼拌海鮮，簡單好做又好吃",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24994829"
  },
  {
    "id": "lazy-260",
    "tier": 2,
    "num": 463,
    "name": "炙燒紅豆芝麻湯圓披薩（免烤箱簡化版）",
    "isLazy": true,
    "analysis": "紅豆浸泡煮軟後小火收乾成濃稠紅豆泥，另煮熟市售黑芝麻湯圓瀝乾，平底鍋無油小火將現成薄片披薩餅皮兩面乾烙酥脆；依序抹紅豆泥、排入湯圓並撒細砂糖以噴槍炙燒出焦糖脆殼，淋鮮奶油或煉乳享用。",
    "reqs": {
      "煎炒": 1,
      "蒸燉": 2,
      "炸烤": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "法式布蕾炙燒・紅豆奶香爆漿芝麻湯圓披薩 by 匙生活甜｜雪如兒SnowLike",
    "recipeUrl": "https://icook.tw/recipes/497308"
  },
  {
    "id": "d2-401",
    "tier": 2,
    "num": 464,
    "name": "台式榨菜肉絲麵",
    "analysis": "豬骨或雞骨汆燙洗淨後加米酒與紅蘿蔔熬煮 30 分鐘成基礎高湯，榨菜泡水 15 分鐘去鹹後與蒜辣及肉絲炒香加水收味；另鍋依序煮熟麵條與小白菜，與熱湯、榨菜肉絲及蔥花組碗。",
    "reqs": {
      "備料": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【台式】榨菜肉絲麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24038577"
  },
  {
    "id": "d2-402",
    "tier": 2,
    "num": 465,
    "name": "肉末杏鮑菇燒豆腐",
    "analysis": "杏鮑菇與板豆腐切方塊，先以小火無油乾煎杏鮑菇至微金黃盛出，原鍋小火鋪平豬絞肉加蓋煸 5 分鐘逼香；拌入豆瓣醬、蠔油與白胡椒炒香後下豆腐、杏鮑菇與水，由鍋緣輕推並小火蓋鍋煨 5 分鐘再略收汁。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "肉末杏鮑菇 / 家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/492113"
  },
  {
    "id": "d2-403",
    "tier": 2,
    "num": 466,
    "name": "豆乾炒五花肉",
    "analysis": "五花肉切絲下鍋慢煸逼出油脂與香氣，加入豆乾、蒜片、糖、黑豆醬油與黑豆油膏炒勻上色；最後沖入熱水加蓋燜煮，使五花肉軟嫩且豆乾充分入味。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "豆乾炒五花肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24359708"
  },
  {
    "id": "d2-404",
    "tier": 2,
    "num": 467,
    "name": "酥脆茼蒿蚵仔煎餅",
    "analysis": "以中筋麵粉、太白粉、冰水與白胡椒調勻粉漿，平底鍋小火多油鋪入底漿並分層擺上鮮蚵、茼蒿與辣椒再薄淋粉漿護蚵；煎至邊緣金黃後以盤子倒扣翻面煎至雙面酥脆，佐柚子醋香油芝麻醬享用。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 1,
      "塑形": 2
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "酥脆版茼蒿蚵仔煎餅 by 做便當給迪爾桑吃",
    "recipeUrl": "https://icook.tw/recipes/497093"
  },
  {
    "id": "d2-405",
    "tier": 2,
    "num": 468,
    "name": "櫛瓜炒肉末",
    "analysis": "櫛瓜切 1 公分方丁，深平底鍋中小火無油鋪平豬絞肉加蓋煸 6 分鐘逼油，開蓋戳散後下蒜末炒香；加入醬油、醬油膏、辣豆瓣醬、水與胡椒蓋鍋煨 3 分鐘融合，最後下櫛瓜丁翻炒至微透保脆起鍋。",
    "reqs": {
      "刀工": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "櫛瓜肉末 /家常菜 by Amy's Kitchen",
    "recipeUrl": "https://icook.tw/recipes/497076"
  },
  {
    "id": "d2-406",
    "tier": 2,
    "num": 469,
    "name": "韓式涼拌文蛤",
    "analysis": "將韓式大醬、辣醬、辣椒粉、魚露、醋、糖、鹽、芝麻、香油與蔥花蒜末拌勻成涼拌醬；文蛤以滾水短時汆燙後立刻過冷水冰鎮保爽脆，與醬汁拌勻盛盤。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "蒸燉": 1,
      "調味": 2
    },
    "tags": [
      "韓式／南洋",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "韓式涼拌文蛤",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25170278"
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
    "id": "d3-44",
    "tier": 3,
    "num": 46,
    "name": "芝麻香椿燒餅",
    "analysis": "高筋麵粉與酵母加水揉糰並低溫冷藏發酵，取出整圓撒白芝麻擀成長片，抹上香椿醬折三折切塊進行二次發酵，最後以 170°C 烘烤 20 分鐘出爐。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "炸烤": 2,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "芝麻香椿燒餅（發麵） by Yi Chen 辰移",
    "recipeUrl": "https://icook.tw/recipes/456431"
  },
  {
    "id": "d3-45",
    "tier": 3,
    "num": 47,
    "name": "客家粿粽",
    "analysis": "香菇與蝦米泡軟切絲末，與白蘿蔔條加高湯及調味料小火收汁放涼成餡；取部分糯米與在來米粉糰煮熟作粿粹後揉合成糰，包餡抹油以粽葉綑綁並隔水蒸熟。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "蒸燉": 2,
      "調味": 2,
      "塑形": 3
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "客家粿粽",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16911027"
  },
  {
    "id": "d3-46",
    "tier": 3,
    "num": 48,
    "name": "客家古早味梅乾滷肉",
    "analysis": "梅乾菜洗淨泡水擰乾切段，五花肉切塊後以油鍋煸融冰糖炒出糖色並煎至焦香上色，轉入深鍋加醬油、蠔油、米酒、清水與蒜苗，再於原鍋煸香蒜頭與梅乾菜入鍋同燉至軟嫩並試味微調。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 3
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "客家古早味梅乾滷肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25339674"
  },
  {
    "id": "d3-47",
    "tier": 3,
    "num": 49,
    "name": "無肉類版水煮魚",
    "analysis": "土魠魚切片抓醃上漿後靜置，生菜汆燙鋪底；小火爆香郫縣豆瓣醬與蒜碎後加高湯煮滾並滑煮魚片盛盤，最後燒熱花椒油至冒煙熗淋在辣椒粉與蔥末上激出麻辣香氣。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 3
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "無肉類版水煮魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24562862"
  },
  {
    "id": "d3-48",
    "tier": 3,
    "num": 50,
    "name": "無水滷黑豆乾",
    "analysis": "大黑豆乾先以鹽水汆燙去豆腥後切丁，另以油與冰糖中小火炒出微琥珀色糖色，爆香蒜瓣與八角後淋醬油與醬油膏；拌入豆乾丁極小火加蓋無水燜煮 20 分鐘，最後開蓋轉中火收汁緊裹。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 2,
      "湯汁": 3
    },
    "tags": [
      "中式家常",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "經典常備｜焦香入味無水滷黑豆乾",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26602888"
  },
  {
    "id": "d3-49",
    "tier": 3,
    "num": 51,
    "name": "荸薺火雞肉包子",
    "analysis": "中筋麵粉先加水揉勻冷藏水合，再混入老麵與酵母糊揉至光滑；火雞與五花絞肉分次打水攪勻起膠並拌入荸薺碎，擀製中厚邊薄麵皮包餡捏褶發酵 50 分鐘後，足汽蒸熟再關火燜定型。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "蒸燉": 3,
      "調味": 2,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "荸荠. 火鸡肉包子（先水合➕后酵母法）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26347511"
  },
  {
    "id": "d3-50",
    "tier": 3,
    "num": 52,
    "name": "香煎魚排佐檸檬奶油醬",
    "analysis": "魚排擦乾劃格紋後以橄欖油與奶油煎至皮脆熟透；原鍋炒香洋蔥、蒜與迷迭香碎，融化奶油後分次加入檸檬汁，並以蛋黃隔水低溫攪打至濃稠乳化過篩淋醬。",
    "reqs": {
      "刀工": 2,
      "火候": 3,
      "煎炒": 2,
      "調味": 3,
      "湯汁": 3
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "檸檬奶油醬汁魚排，有兩種做法",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25126524"
  },
  {
    "id": "d3-51",
    "tier": 3,
    "num": 53,
    "name": "翼板牛排佐奶油蒜香野菇義大利麵",
    "analysis": "翼板牛排以高溫鑄鐵鍋煎至上色後靜置回溫，再以奶油回鍋微煎切片；另鍋煮熟義大利麵，小火炒香奶油蒜末後加水與調味料煨煮麵條並拌炒雙菇收汁，搭配牛排盛盤。",
    "reqs": {
      "刀工": 1,
      "火候": 3,
      "煎炒": 2,
      "蒸燉": 1,
      "調味": 2,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "翼板霜降牛排&奶油蒜香野菇義大利麵（創意料理）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16308626"
  },
  {
    "id": "d3-52",
    "tier": 3,
    "num": 54,
    "name": "素食山竹牛肉球",
    "analysis": "猴頭菇與豆片反覆泡水擠乾去味並同冬菇蒂手撕成絲，分階段加入麵粉、麵筋粉、豌豆蛋白粉與油攪打起膠後拌入馬蹄粒與五香等調味；搓圓冷藏定型，墊上調味腐皮大火蒸 40 分鐘即成。",
    "reqs": {
      "刀工": 1,
      "備料": 2,
      "蒸燉": 2,
      "調味": 2,
      "塑形": 3
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "自家製-素食山竹牛肉！經典港式點心！ by Vian Lau",
    "recipeUrl": "https://icook.tw/recipes/379391"
  },
  {
    "id": "d3-53",
    "tier": 3,
    "num": 55,
    "name": "四川香辣乾鍋雞",
    "analysis": "先將白背木耳與腐竹泡發、馬鈴薯與玉米等配菜分批汆燙，雞腿與五花肉斬塊醃漬後以滾油半煎炸至八分熟備用；再小火炒香花椒、八角、乾辣椒與麻辣底料，先煸炒蔬菜再回鍋底料、肉類與紅油合炒收味。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 2,
      "煎炒": 2,
      "調味": 3,
      "統籌": 3
    },
    "tags": [
      "川菜",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "四川香辣乾鍋雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26890543"
  },
  {
    "id": "d3-54",
    "tier": 3,
    "num": 56,
    "name": "辣炒干貝海鮮醬",
    "analysis": "乾干貝淋米酒蒸軟撕絲、蝦米泡發，紅辣椒與朝天椒分別打碎；以麻油小火乾煸洋蔥、八角與花椒煉出香料油後撈渣，依序煸酥蝦米、小火慢炸雙辣椒泥與薑蒜防焦，最後回鍋干貝絲與蝦米翻炒並以糖鹽收味。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "煎炒": 2,
      "調味": 3,
      "統籌": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "辣炒干貝海鮮醬",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24536603"
  },
  {
    "id": "d3-55",
    "tier": 3,
    "num": 57,
    "name": "起司厚燒餅",
    "analysis": "將中筋麵粉、酵母、泡打粉、糖與水揉勻發酵至兩倍大，另以熱油沖拌麵粉製成稀油酥；麵糰分割後經兩次擀開抹油酥、捲摺與鬆弛起層，包入起司片沾白芝麻，以 190°C 烘烤 17 至 20 分鐘。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "起司厚燒餅 by 雙胞胎留學去!",
    "recipeUrl": "https://icook.tw/recipes/459103"
  },
  {
    "id": "d3-56",
    "tier": 3,
    "num": 58,
    "name": "海鹽焦糖奶酪布丁燒",
    "analysis": "先不攪拌大火熬煮海鹽焦糖液並加熱水稀釋入模，接著將熱牛奶奶油分次沖入蛋液過篩製成布丁層；再隔水融化奶油乳酪並與濕性蛋白霜切拌成輕乳酪糊擠於上層，以 70°C 水浴法 145°C 烘烤 30 分鐘後熄火燜降溫冷藏定型。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "調味": 2,
      "湯汁": 3,
      "塑形": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "海鹽焦糖奶酪布丁燒 by 三原小嵐_.",
    "recipeUrl": "https://icook.tw/recipes/363347"
  },
  {
    "id": "d3-57",
    "tier": 3,
    "num": 59,
    "name": "爆炒雞心肝",
    "analysis": "將雞心對切徹底沖洗血塊、雞肝切塊後，冷水加薑片與米酒煮滾熄火浸泡 5 分鐘去腥保嫩。中火爆香蔥白、洋蔥與薑片，下雞心肝轉大火快炒 30 秒，再淋沙茶辣醬快翻 10 至 20 秒收味，熄火拌入蒜碎與蔥綠起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "煎炒": 3,
      "調味": 2,
      "統籌": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "爆炒雞心肝：在家做出熱炒店口感的祕訣 by immigo",
    "recipeUrl": "https://icook.tw/recipes/480242"
  },
  {
    "id": "d3-58",
    "tier": 3,
    "num": 60,
    "name": "奶香紅棗饅頭",
    "analysis": "將紅棗去核切細，把牛奶、煉乳、油、糖與酵母活化後加入中筋麵粉與鹽揉成麵糰，進行 60 分鐘首次發酵。排氣揉入紅棗碎並搓長分切塑形，移入電鍋以溫水二次發酵 40 分鐘，鍋蓋架筷透氣蒸熟並燜 5 分鐘防塌皮。",
    "reqs": {
      "備料": 1,
      "火候": 1,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "奶香紅棗饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26399051"
  },
  {
    "id": "d3-59",
    "tier": 3,
    "num": 61,
    "name": "焦糖乳酪布丁",
    "analysis": "將砂糖加水熬煮至琥珀焦糖色後沖入熱水，迅速倒入模具鋪底。將奶油乳酪與糖打發鬆軟，分次拌入蛋液、牛奶與香草精並過篩入模，採 150°C 水浴法烘烤 50 至 60 分鐘，冷藏過夜後脫模享用。",
    "reqs": {
      "火候": 3,
      "炸烤": 2,
      "調味": 1,
      "湯汁": 3,
      "塑形": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "【COOKING BUBU】香濃綿密口感 硬身奶酪布丁 ♡",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14056934"
  },
  {
    "id": "d3-60",
    "tier": 3,
    "num": 62,
    "name": "苦茶油椒鹽捲餅",
    "analysis": "以溫水加糖活化速發酵母，混合高筋麵粉、鹽與苦茶油揉成麵糰並進行 90 分鐘首次發酵。排氣分切後二次發酵並搓長打結塑成蝴蝶捲餅，正反浸泡小蘇打水各半分鐘、表面劃刀撒粗鹽，以 210°C 烘烤 15 分鐘。",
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
    "recipeTitle": "苦茶油蓬鬆椒鹽捲餅🥨",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16832347"
  },
  {
    "id": "d3-61",
    "tier": 3,
    "num": 63,
    "name": "開心果古早味蛋糕",
    "analysis": "先將牛奶加熱至 60°C 燙麵並拌入蛋黃與開心果醬製成蛋黃糊，再與加玉米澱粉及檸檬汁打發至挺立的冰蛋白霜輕柔切拌防消泡，最後採水浴法以 130°C 與 140°C 分段烘烤熟成。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "開心果古早味蛋糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24845221"
  },
  {
    "id": "d3-62",
    "tier": 3,
    "num": 64,
    "name": "甘納許戚風蛋糕捲",
    "analysis": "將煮融巧克力與可可膏降溫至 25–30°C 再與打發鮮奶油混拌成甘納許餡，另以燙麵法製成巧克力戚風蛋糕片分段烘烤，刷熱可可液捲入內餡冷藏後再點綴烤可可杏仁角。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "湯汁": 3,
      "塑形": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "甘納許戚風蛋糕捲（困難） by 慕寶",
    "recipeUrl": "https://icook.tw/recipes/497271"
  },
  {
    "id": "d3-63",
    "tier": 3,
    "num": 65,
    "name": "隔夜液種羅宋麵包",
    "analysis": "前一日預製隔夜液種冷藏熟成，隔日與主麵糰分階段攪打並經基礎發酵、分割滾圓、搓長錐擀成薄倒三角捲起後發，中央割深痕夾有鹽奶油以 180°C 烘烤，出爐趁熱刷甜奶油。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "炸烤": 3,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "羅宋麵包(隔夜液種)",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26349742"
  },
  {
    "id": "d3-64",
    "tier": 3,
    "num": 66,
    "name": "巧克力芋頭烈日鬆餅",
    "analysis": "將中筋麵粉、可可粉、雞蛋、奶油與酵母攪打至光滑並進行室溫或低溫發酵，期間將蒸熟芋頭拌糖、奶油與奶粉壓泥成餡，分割包餡沾珍珠糖後以鬆餅機壓烤至金黃。",
    "reqs": {
      "備料": 1,
      "蒸燉": 1,
      "炸烤": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "巧克力芋頭烈日鬆餅",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24100794"
  },
  {
    "id": "d3-65",
    "tier": 3,
    "num": 67,
    "name": "墨西哥香料蛤蜊飯佐烤雞",
    "analysis": "先炒香蝦頭加水煮滾並燙開蛤蜊製成海鮮高湯，另炒軟番茄、洋蔥、青椒與孜然、墨西哥辣粉，入生米裹油加高湯小火煮燜熟；同步將香料檸檬醃雞腿排 200°C 烤熟靜置切片，最後拌入蛤蜊香菜鋪排盛盤。",
    "reqs": {
      "火候": 3,
      "蒸燉": 2,
      "炸烤": 2,
      "調味": 3,
      "湯汁": 2,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "墨西哥香料蛤蜊飯x烤雞",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26629446"
  },
  {
    "id": "d3-66",
    "tier": 3,
    "num": 68,
    "name": "紅棗紅糖牛奶饅頭",
    "analysis": "將去籽紅棗與微溫紅糖牛奶拌成紅棗蓉並加酵母，與中筋麵粉揉成團後發酵至兩倍大，擀壓排氣分割滾圓再經 35°C 二次發酵，最後入蒸鍋蒸約 15 分鐘熟透。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 2,
      "調味": 1,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅棗紅糖牛奶饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25397622"
  },
  {
    "id": "d3-67",
    "tier": 3,
    "num": 69,
    "name": "糖醋吳郭魚",
    "analysis": "整尾吳郭魚洗淨徹底拭乾後下油鍋煎至雙面金黃酥脆不破皮，洋蔥與番茄切細碎；另起油鍋煸香洋蔥與番茄碎，倒入番茄醬、雙醋、砂糖與醬油調成的糖醋醬煮滾，再輕放煎魚均勻裹汁。",
    "reqs": {
      "刀工": 1,
      "備料": 1,
      "火候": 2,
      "煎炒": 3,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "糖醋吳郭魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23955467"
  },
  {
    "id": "d3-68",
    "tier": 3,
    "num": 70,
    "name": "古早味破布子",
    "analysis": "新鮮破布子反覆洗淨後於水中剝除蒂頭防氧化，大火煮沸轉中小火熬煮 2 小時並持續撈沫防焦以去澀，再加醬油、砂糖、薑末與甘草粉熬入味放涼；最後澆淋高濃度鹽水利用天然黏液凝結，畫圓塑形成團。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "蒸燉": 3,
      "調味": 2,
      "塑形": 3
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "古早味破布子",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/24865219"
  },
  {
    "id": "d3-69",
    "tier": 3,
    "num": 71,
    "name": "溫泉蛋牛肉丼飯",
    "analysis": "白米滴少許油煮飯，另將 1000 毫升滾水離火兌入 200 毫升常溫水，投入雞蛋計時燜泡 12 分鐘製成溫泉蛋；洋蔥縱切炒至焦黃後加鰹魚醬油、醬油、味醂與水小火熬軟，再下牛肉煮至變色起鍋，盛於飯上並點綴蔥花與溫泉蛋。",
    "reqs": {
      "刀工": 1,
      "火候": 3,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 1,
      "統籌": 2
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "溫泉蛋牛肉丼飯 by 容容",
    "recipeUrl": "https://icook.tw/recipes/482027"
  },
  {
    "id": "lazy-195",
    "tier": 3,
    "num": 72,
    "name": "日式叉燒拉麵（壓力鍋簡化版）",
    "isLazy": true,
    "analysis": "將豬腩肉抹鹽並以棉繩捆綁成卷，乾煎豬皮與各面微焦後，加入清酒、味醂、醬油、桂皮與冰糖入壓力鍋兩段壓煮，再與精準計時煮出的溏心蛋同浸滷汁抽氣冷藏隔夜；出餐前煮麵過冷水，搭配兩面煎香的切片叉燒與加熱預製湯底組合。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "煎炒": 2,
      "蒸燉": 2,
      "調味": 2,
      "統籌": 3
    },
    "tags": [
      "日式",
      "麵點主食",
      "懶人簡化"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "日式义燒拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26180769"
  },
  {
    "id": "d3-70",
    "tier": 3,
    "num": 73,
    "name": "柳橙卡士達蛋糕捲",
    "analysis": "現榨柳橙汁分兩份，先將果汁與蛋、粉類中火不停攪煮至濃稠，離火拌入奶油冷藏成卡士達餡；另採分蛋法打發蛋白霜至立挺小彎鉤並切拌入模，上下火分段控溫烘烤放涼，抹餡排入熟栗子並以桿麵棍捲起冷藏定型。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "湯汁": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "柳橙卡士達蛋糕捲",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26125544"
  },
  {
    "id": "d3-71",
    "tier": 3,
    "num": 74,
    "name": "哈密瓜優格無糖香蕉蛋糕",
    "analysis": "採分蛋戚風手法，將蛋黃、麵粉與香蕉拌勻成麵糊，蛋白滴檸檬汁打發至有彎鉤後分次切拌均勻；以兩百度烤二十分鐘再轉一百度續烤十分鐘，放涼倒扣脫模並以希臘優格與哈密瓜丁裝飾。",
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
    "recipeTitle": "哈密瓜希臘優格寶寶無加糖香蕉蛋糕",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26782740"
  },
  {
    "id": "d3-72",
    "tier": 3,
    "num": 75,
    "name": "草莓桂花戚風蛋糕",
    "analysis": "採燙麵戚風法，分別精準加熱牛奶與玉米油並與凍乾草莓粉充分乳化，以 Z 字手法拌入低粉、蛋黃與乾桂花；冷凍起冰霜的蛋白分次加糖打發至挺立尖角輕柔翻拌入模，以一百三十五度低溫慢烤五十五分鐘後倒扣冷卻脫模。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "湯汁": 2,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "草莓🍓· 桂花·戚风蛋糕（记录草莓冻干粉的用法 ·用量）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16905048"
  },
  {
    "id": "d3-73",
    "tier": 3,
    "num": 76,
    "name": "紅燒紅目鰱",
    "analysis": "整尾紅目鰱洗淨並以紙巾徹底擦乾內外水分，熱鍋中火將魚身兩面煎至定型微上色不破皮；再下蒜蓉、辣椒、蠔油、米酒、糖、烏醋與水加蓋中小火燜煮入味，起鍋前放蔥段略收湯汁。",
    "reqs": {
      "備料": 2,
      "火候": 2,
      "煎炒": 3,
      "蒸燉": 2,
      "調味": 2
    },
    "tags": [
      "台式",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅燒紅目鰱",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26944653"
  },
  {
    "id": "d3-74",
    "tier": 3,
    "num": 77,
    "name": "糖醋素鱔魚",
    "analysis": "鮮香菇煮熟過涼後沿外圍剪成長條狀並擠乾水分拍裹玉米粉，先半煎炸至金黃酥脆撈起，再拉高油溫複炸搶酥；另鍋將醬油、醬油膏、米酒、糖與烏醋煮至起大泡，下炸香菇裹勻並點香油起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "炸烤": 3,
      "調味": 2
    },
    "tags": [
      "台式",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "糖醋素鱔魚",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26577325"
  },
  {
    "id": "d3-75",
    "tier": 3,
    "num": 78,
    "name": "提拉米蘇巴斯克乳酪蛋糕",
    "analysis": "先拌製奶油乳酪、過篩玉米澱粉、分次全蛋與鮮奶油糊，以 210°C 烘烤 25 分鐘放涼成巴斯克底層。另將蛋黃加糖打發泛白並輕拌馬斯卡彭起司過篩，結合打發煉奶鮮奶油、奶酒與吉利丁液，覆於蛋糕頂層冷藏定型。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "調味": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "Tiramisu巴斯克蛋糕（六吋）",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26115956"
  },
  {
    "id": "d3-76",
    "tier": 3,
    "num": 79,
    "name": "和風雞白湯洋蔥牛肉拉麵",
    "analysis": "雞骨架搭配洋蔥塊與蔥段大火滾煮乳化成雞白高湯，另以醬油、味醂、清酒、素蠔油與洋蔥末小火煮沸浸泡成拉麵醬汁。同步烤熟七味環切洋蔥並以醬汁快炒洋蔥牛肉，最後兌湯下麵並鋪上多款配料組裝出餐。",
    "reqs": {
      "煎炒": 2,
      "蒸燉": 2,
      "炸烤": 1,
      "調味": 2,
      "湯汁": 3,
      "統籌": 3
    },
    "tags": [
      "日式",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "和風洋蔥拉麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/15967730"
  },
  {
    "id": "d3-77",
    "tier": 3,
    "num": 80,
    "name": "蔓越莓免揉小歐包",
    "analysis": "高含水麵糰拌勻後經三次間隔 30 分鐘的拉疊與抱疊建立筋性，再冷藏低溫發酵 4 至 8 小時。回溫排氣分割滾圓並整型為橄欖狀後發至兩倍大，表面撒粉割線並以蒸氣或滾水輔助 200°C 調頭烘烤出脆殼。",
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
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "免揉蔓越莓小歐包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25178810"
  },
  {
    "id": "d3-78",
    "tier": 3,
    "num": 81,
    "name": "手作香蒜餐包",
    "analysis": "麵糰先攪拌成糰再以奶油後油法打至可拉出薄膜狀態，依序完成 60 分鐘基發、分割滾圓中發與劃十字後發。入爐前擠上蒜末、無鹽奶油與香料拌製的香蒜醬，以上火 200°C、下火 170°C 烘烤約 10 分鐘。",
    "reqs": {
      "刀工": 1,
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
    "recipeTitle": "香蒜麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26459621"
  },
  {
    "id": "d3-79",
    "tier": 3,
    "num": 82,
    "name": "希臘馬鈴薯茄子千層",
    "analysis": "茄子厚片抹鹽殺青洗淨擠乾與馬鈴薯片分批煎金黃；另炒洋蔥蒜末、絞肉、紅酒、番茄、月桂葉與肉桂慢燉收濃肉醬，並以奶油炒麵糊沖牛奶、離火拌入蛋黃、肉豆蔻與帕馬森起司熬滑順白醬。烤盤依序疊鋪薯片、茄子、肉醬與白醬撒起司，180°C 烘烤 1 小時至表面酥脆金黃。",
    "reqs": {
      "備料": 2,
      "煎炒": 2,
      "炸烤": 2,
      "調味": 3,
      "湯汁": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "Moussaka 馬鈴薯茄子千層",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25359202"
  },
  {
    "id": "d3-80",
    "tier": 3,
    "num": 83,
    "name": "肉鬆熱狗編花麵包",
    "analysis": "先提前發酵液種，再與主麵糰採後油法揉打至薄膜，經基發、分割滾圓與鬆弛後擀開包捲熱狗，切成 10 段底部不斷並左右交錯翻排整型。最後發酵 50 分鐘後刷蛋液，鋪肉鬆、沙拉醬、番茄醬與起司絲以 175°C 烤約 15 分鐘。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "肉鬆熱狗麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23899971"
  },
  {
    "id": "d3-81",
    "tier": 3,
    "num": 84,
    "name": "鬆軟甜甜圈",
    "analysis": "高筋麵粉混合酵母、糖、蛋黃與牛奶揉成糰，再分階段揉入奶油至光滑不沾，分割滾圓鬆弛後壓扁挖孔並控溫發酵至兩倍大。以約 150°C 低油溫小火慢炸至金黃蓬鬆，瀝油後趁熱裹上細砂糖。",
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
    "recipeTitle": "邪惡宵夜 ～鬆軟甜甜圈",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14762922"
  },
  {
    "id": "d3-82",
    "tier": 3,
    "num": 85,
    "name": "紅麴饅頭",
    "analysis": "將中筋麵粉、糯米粉、紅麴粉、酵母與糖油拌勻，分次加溫水揉成光滑麵糰並進行首次發酵。取出排氣揉勻後整形為圓胚二次發酵，蒸鍋留縫蒸熟再燜數分鐘避免表皮回縮。",
    "reqs": {
      "火候": 2,
      "蒸燉": 2,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "紅麴饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26807175"
  },
  {
    "id": "d3-83",
    "tier": 3,
    "num": 86,
    "name": "油封鴨腿",
    "analysis": "鴨腿以鹽與義式綜合香料抓醃後浸入橄欖油中，以烤箱 110°C 低溫油封慢烤二至二點五小時至骨肉微離。取出後轉以氣炸鍋 185°C 短時加熱五分鐘將鴨皮逼酥，若浸油靜置隔日回烤更易入味。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "炸烤": 2,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "油封鴨腿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16734605"
  },
  {
    "id": "d3-84",
    "tier": 3,
    "num": 87,
    "name": "綜合莓果奶香饅頭",
    "analysis": "中筋麵粉、糖、酵母與鮮奶攪打至光滑後滾圓鬆弛，擀開鋪上泡軟瀝乾的綜合莓果捲緊切段。置於微溫蒸鍋上發酵三十分鐘後，待水滾足汽蒸十五分鐘並關火燜三分鐘再斜開鍋蓋防滴水。",
    "reqs": {
      "火候": 2,
      "蒸燉": 2,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "綜合莓果奶香饅頭",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/27017503"
  },
  {
    "id": "d3-85",
    "tier": 3,
    "num": 88,
    "name": "生炒鴨肉羹",
    "analysis": "鴨胸去骨切片後以小蘇打與太白粉抓醃嫩化，鴨骨另加水不加蓋熬出清高湯；先大火快炒鴨肉盛出，原鍋將洋蔥絲與薑絲炒至焦化再下蔥段。沖入鴨骨高湯、鴨肉與冰糖、米酒、烏醋等料煮滾，淋太白粉水勾芡後熄火淋蛋液靜置十秒，復火拌勻即成。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "煎炒": 2,
      "調味": 2,
      "湯汁": 2
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "生炒鴨肉羹 by 詩詩愛料理",
    "recipeUrl": "https://icook.tw/recipes/468705"
  },
  {
    "id": "d3-86",
    "tier": 3,
    "num": 89,
    "name": "義式潘納托尼聖誕麵包",
    "analysis": "前一日先將中種麵糰室溫發酵再冷藏隔夜，隔日與高筋麵粉、蛋液、柳橙汁、大量奶油及果乾堅果攪打成濕潤主麵糰並完成一發。分割鬆弛後裝入紙模後發兩小時，淋上杏仁醬並以上下火分溫烘烤，中途視上色覆紙防焦並視狀態回烤定型。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "塑形": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "義式聖誕麵包-潘納托尼Panettone 2025",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25280181"
  },
  {
    "id": "d3-87",
    "tier": 3,
    "num": 90,
    "name": "巴斯克炆鴨腿",
    "analysis": "先將帶皮帶骨鴨腿以中小火逼出鴨油後取出，原鍋慢炒切細丁的洋蔥、青紅椒與大蒜至軟；將鴨腿去皮拆骨切丁並連同鴨骨回鍋同炒。續炒出番茄膏與埃斯佩萊特辣椒紅油，熗入白酒收半後加水與月桂葉燜煮逾一小時，開蓋試味小火收汁。",
    "reqs": {
      "刀工": 3,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 3,
      "調味": 3,
      "湯汁": 2
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "巴斯克炆鴨腿肉 Axoa de Canard",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/16695085"
  },
  {
    "id": "d3-88",
    "tier": 3,
    "num": 91,
    "name": "原味台式馬卡龍",
    "analysis": "蛋白加糖與少許檸檬汁打發至硬性發泡，拌入蛋黃後以刮刀輕柔翻拌低筋麵粉至無乾粉，裝袋擠出均勻圓胚並撒上糖粉。以 170°C 烘烤十分鐘放涼脫紙，再夾入打發奶油、糖粉與煉乳調成的滑順內餡。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "｜烘焙｜台式馬卡龍 x 牛粒 x 原味",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23916294"
  },
  {
    "id": "d3-89",
    "tier": 3,
    "num": 92,
    "name": "全麥豆漿葡萄乾麵包",
    "analysis": "前一日先分別製作隔夜冷藏液種與沸水糊化燙麵，隔日與高筋粉、全麥粉、豆漿、酵母及奶油攪打至擴展階段並控制終溫 27°C 後拌入葡萄乾。歷經基本發酵、分割滾圓、鬆弛整形與最後發酵後劃紋，以上下火分溫烘烤並搭配兩次噴水蒸氣與中途轉盤至上色熟透。",
    "reqs": {
      "火候": 3,
      "炸烤": 3,
      "塑形": 3,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "全麥豆漿葡萄乾麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25323831"
  },
  {
    "id": "d3-90",
    "tier": 3,
    "num": 93,
    "name": "牛肉蔬菜燉鍋",
    "analysis": "牛肋條切約三公分厚塊，先以橄欖油煎至表面焦香，依序炒香蒜頭、洋蔥、紅蘿蔔與普羅旺斯香料。加水略淹食材煮滾後加蓋轉小火慢燉兩小時，再下馬鈴薯與白蘿蔔續燉三十分鐘，最後以鹽與白胡椒粉調味。",
    "reqs": {
      "刀工": 1,
      "火候": 2,
      "煎炒": 2,
      "蒸燉": 3,
      "調味": 1
    },
    "tags": [
      "西式／法餐",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "牛肉蔬菜燉鍋",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25404548"
  },
  {
    "id": "d3-91",
    "tier": 3,
    "num": 94,
    "name": "全蛋海綿蛋糕佐蘋果乾",
    "analysis": "全蛋加糖隔溫水打發至膨脹泛白且滴落留紋，過篩低筋麵粉輕柔翻拌防消泡，再採油脂預拌法將融化奶油與牛奶先與少量麵糊乳化後拌回大盆；入模震氣以 170°C 烘烤 25～30 分鐘至熟透脫模，以蘋果乾點綴。",
    "reqs": {
      "火候": 2,
      "炸烤": 2,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "海綿蛋糕佐蘋果片｜不用分蛋的親子烘焙食譜 by 兒醫四寶媽魚丸的懶人廚房",
    "recipeUrl": "https://icook.tw/recipes/497425"
  },
  {
    "id": "d3-92",
    "tier": 3,
    "num": 95,
    "name": "奶香提子麵包",
    "analysis": "高筋麵粉搭配湯種、全蛋、牛奶、鮮奶油、酵母與奶油揉至光滑有彈性，揉入提子乾進行第一次發酵至兩倍大；排氣分割滾圓鬆弛後切口編辮整型並二次發酵，刷蛋液撒杏仁片以 180°C 烘烤約 20～25 分鐘至金黃。",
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
    "recipeTitle": "奶香提子麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25900694"
  },
  {
    "id": "d3-93",
    "tier": 3,
    "num": 96,
    "name": "筍乾豬腳",
    "analysis": "豬腳冷水加蔥薑米酒汆燙刮淨雜毛再過冷水緊實，筍乾泡洗並兩次煮滾去酸；乾煸蝦米、八角與辛香料後原鍋小火炒出冰糖糖色，回鍋翻炒豬腳與香料嗆醬油激香，以大量米酒小火慢燉 1～2 小時並於起鍋前加入筍乾與栗子中大火收汁。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "煎炒": 2,
      "蒸燉": 3,
      "調味": 2,
      "湯汁": 3
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "🐷筍乾豬腳🐷",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17226904"
  },
  {
    "id": "d3-94",
    "tier": 3,
    "num": 97,
    "name": "白吐司",
    "analysis": "高、低筋麵粉等乾濕料分階攪打，加奶油續打至油亮並拉出鋸齒薄膜，於 27°C、濕度 75% 完成基本發酵並指戳測試；經三折整型入模後於 38°C、濕度 85% 後發至定位，以上火 160°C、下火 190°C 烘烤並中途轉向與噴水檢溫，出爐重敲震氣防縮腰。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "炸烤": 3,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "白吐司 #烤箱烤麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23879386"
  },
  {
    "id": "d3-95",
    "tier": 3,
    "num": 98,
    "name": "白斬雞佐香菇雞湯",
    "analysis": "半雞徹底清淨骨邊血水，以薑、月桂葉、陳皮與米酒煮滾高湯後關火兩次悶泡浸熟，戳最厚處流清汁後趁熱抹鹽靜置，並依關節部位精準拆剁分切；同時以浸雞原湯與雞油炒香香菇、洋蔥、蔥白同豆腐紅棗枸杞煮成熱湯，一雞兩吃同步上桌。",
    "reqs": {
      "刀工": 3,
      "備料": 2,
      "火候": 3,
      "蒸燉": 3,
      "調味": 2,
      "統籌": 3
    },
    "tags": [
      "台式",
      "燉滷煲湯"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "在家做不柴又Q的白斬雞，搭配香菇雞湯",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26524927"
  },
  {
    "id": "d3-96",
    "tier": 3,
    "num": 99,
    "name": "德式聖誕史多倫麵包",
    "analysis": "以奶油蛋糕法打發發酵奶油麵糊，於下粉前結合退溫中種麵糰並拌入肉桂粉、橙皮屑、酒漬果乾與核桃；經基本發酵、分割鬆弛、傳統對折整型與二次發酵後，以上火 190°C、下火 145°C 烘烤 22 分鐘，出爐趁熱裹糖粉。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "炸烤": 3,
      "調味": 2,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "德式聖誕麵包-史多倫 2025",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25314766"
  },
  {
    "id": "d3-97",
    "tier": 3,
    "num": 100,
    "name": "嫩煎鴨胸佐鴨油時蔬",
    "analysis": "鴨胸低溫解凍後於皮面劃格紋不傷瘦肉，冷鍋無油中小火加蓋逼出鴨油煎 10 分鐘，確認皮脂融化後翻面同蒸熟地瓜續煎 3 分鐘，取出皮面朝上靜置回溫 10 分鐘鎖汁保脆；空檔拭淨焦渣並善用原鍋鴨油接力煎蛋與蒸炒青江菜、玉米筍，搭配黑櫻桃果醋飲完整出餐。",
    "reqs": {
      "刀工": 2,
      "備料": 1,
      "火候": 3,
      "煎炒": 2,
      "統籌": 3
    },
    "tags": [
      "西式／法餐",
      "快手熱炒"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "嫩煎鴨胸 / 櫻桃果醋飲 /在家開餐廳",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17138052"
  },
  {
    "id": "d3-98",
    "tier": 3,
    "num": 101,
    "name": "鹽蔥小酥肉",
    "analysis": "梅花肉切粗條以醬油、紹興酒、蠔油與花椒粉醃漬，裹馬鈴薯粉以 160～170°C 初炸定型再拉高油溫複炸搶酥；另鍋倒入酥肉鋪上蔥蒜紅蔥頭烏醋鹽蔥醬，加蓋燜 2～3 分鐘後拌勻起鍋。",
    "reqs": {
      "刀工": 2,
      "備料": 2,
      "火候": 3,
      "煎炒": 2,
      "炸烤": 3,
      "調味": 2
    },
    "tags": [
      "中式家常",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "超下酒之鹽蔥小酥肉",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/26790425"
  },
  {
    "id": "d3-99",
    "tier": 3,
    "num": 102,
    "name": "免揉櫻桃乳酪歐包",
    "analysis": "高筋麵粉與牛奶、水、糖、鹽及酵母拌勻，分三次間隔 30 分鐘濕手拉折建立筋性並冷藏低溫發酵過夜；回溫後分割滾圓包入蜂蜜奶油乳酪櫻桃餡，二發 45～60 分鐘撒粉割線，200°C 噴水製造蒸氣烤焙並調頭烤熟。",
    "reqs": {
      "備料": 1,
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
    "recipeTitle": "免揉櫻桃奶酪小歐包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25184232"
  },
  {
    "id": "d3-100",
    "tier": 3,
    "num": 103,
    "name": "芋泥香酥鴨腿",
    "analysis": "炒香花椒鹽配五香辛料與紹興酒醃漬去骨鴨腿半天後蒸 15 分鐘；芋頭蒸 30 分鐘拌燙熟澄粉、豬油與調味料壓泥，撒太白粉將芋泥密實貼合於鴨肉外層並裹粉，先 160°C 炸定型上色再 180°C 搶酥切塊。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "蒸燉": 2,
      "炸烤": 3,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "粵菜／閩菜",
      "蒸烤油炸"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "芋泥香酥鴨腿",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/17262156"
  },
  {
    "id": "lazy-256",
    "tier": 3,
    "num": 104,
    "name": "戚風蛋糕（免烤箱簡化版）",
    "isLazy": true,
    "analysis": "分蛋後將蛋白加糖與少許泡打粉打發至硬性不滴落，蛋黃拌勻過篩低粉、油與水，分三次將蛋白霜切拌入蛋黃糊；煎鍋抹奶油倒入麵糊震出氣泡，墊隔熱板開小火慢烘 15～20 分鐘至插筷不沾黏。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "煎炒": 2,
      "塑形": 3
    },
    "tags": [
      "西式／法餐",
      "烘焙甜點",
      "懶人簡化"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "戚風蛋糕（鍋子） by Chen Sa Sa",
    "recipeUrl": "https://icook.tw/recipes/495098"
  },
  {
    "id": "d3-101",
    "tier": 3,
    "num": 105,
    "name": "中式白饅頭",
    "analysis": "酵母溶水後與中筋麵粉、泡打粉、糖及白油攪打至表面光滑，以壓麵機壓延長片捲成圓柱鬆弛 10 分鐘並分割成 55 克麵糰，發酵 20 分鐘至兩倍大後足汽蒸 12～15 分鐘熟透。",
    "reqs": {
      "備料": 1,
      "火候": 2,
      "蒸燉": 3,
      "塑形": 3
    },
    "tags": [
      "中式家常",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "饅頭夾蛋🍳",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/25409771"
  },
  {
    "id": "d3-102",
    "tier": 3,
    "num": 106,
    "name": "鵝油香蔥麵包",
    "analysis": "結合高筋與全麥麵粉、魯邦液種、煉乳及鵝油揉至光滑，經基礎發酵與 12 小時以上冷藏隔夜發酵至兩倍大，再分割滾圓拼組並完成最後發酵；表面刷蛋液剪口填入鵝油香蔥蛋液，以上下火 220/180°C 烘烤 15 分鐘。",
    "reqs": {
      "刀工": 1,
      "炸烤": 2,
      "調味": 2,
      "塑形": 3,
      "統籌": 2
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "鵝油香蔥麵包",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/23845035"
  },
  {
    "id": "d3-103",
    "tier": 3,
    "num": 107,
    "name": "鴨肉油飯",
    "analysis": "醃漬鴨胸大火蒸熟 45 分鐘後去骨片薄，長糯米加水小火炒收成糰再鋪平戳洞大火蒸 15 分鐘；另以冷油小火慢炸 0.2 公分紅蔥頭薄片濾出紅蔥酥與蔥油，爆香香菇絲與蝦米拌炒蒸糯米調味，並大火快炒韭菜花與鴨肉組盤。",
    "reqs": {
      "刀工": 3,
      "火候": 3,
      "煎炒": 2,
      "蒸燉": 3,
      "調味": 2,
      "統籌": 3
    },
    "tags": [
      "台式",
      "麵點主食"
    ],
    "recipeSource": "愛料理 iCook",
    "recipeTitle": "鴨肉油飯 by 詩詩愛料理",
    "recipeUrl": "https://icook.tw/recipes/465222"
  },
  {
    "id": "d3-104",
    "tier": 3,
    "num": 108,
    "name": "酥脆海鮮上海炒麵",
    "analysis": "爆香辛香料後煮熟草蝦並拌炒魷魚、蛤蠣，加入蠔油醬油糖料酒醬汁煮滾過濾出海鮮底汁；煮熟瀝乾的麵條以熱油滑鍋兩面煎成金黃酥脆麵餅鋪於蘿蔓葉上，擺上海鮮並將底汁勾濃芡趁熱淋面。",
    "reqs": {
      "刀工": 1,
      "火候": 3,
      "煎炒": 3,
      "調味": 2,
      "湯汁": 2,
      "統籌": 3
    },
    "tags": [
      "江浙／魯豫",
      "麵點主食"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "酥式上海炒麵",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/14764213"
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
    "id": "d4-11",
    "tier": 4,
    "num": 11,
    "name": "彩虹蛋黃千層酥",
    "analysis": "生鹹鴨蛋去蛋白噴米酒烤熟後以烏豆沙包覆成餡，另揉製油皮與四色油酥經二次斜捲擀開、切段拼合螺旋紋理並包餡收口，最後以上下火 160/180°C 分段烘烤並覆鋁箔紙防焦。",
    "reqs": {
      "備料": 2,
      "火候": 3,
      "炸烤": 3,
      "塑形": 4,
      "統籌": 3
    },
    "tags": [
      "台式",
      "烘焙甜點"
    ],
    "recipeSource": "Cookpad 台灣",
    "recipeTitle": "🌈彩虹蛋黃千層酥🌈",
    "recipeUrl": "https://cookpad.com/tw/%E9%A3%9F%E8%AD%9C/10695981"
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
