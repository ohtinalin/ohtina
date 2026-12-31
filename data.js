
/* ==================== 平常只需要改這個檔案 ==================== */
const NAME_IMG = "ohtina.png";
const SORT_BG = "";
const NAME = {zh:"林昱辰", en:"Tina Lin"};
const SLOGAN = {zh:"一個勇於嘗試的樂觀女孩", en:"A Girl of Wonder."};
const SPEED = 8;
const MAGNET = 0.35;

/* ==================== 分類 ==================== */
const CATS = {
  me:    {zh:"自傳", en:"About me", color:"#8b5cf6"},
  cloth: {zh:"布與線", en:"Sew, Sew & Sew", color:"#e5372a"},
  bio:   {zh:"生物藝術", en:"Bio Art", color:"#2bb673"},
  paint: {zh:"一桶漆", en:"WOW Paint", color:"#f28c28"},
  desk:  {zh:"電腦，筆和紙", en:"Ink in Sight", color:"#3b6cf6"},
};

/* ==================== 作品資料 ==================== */
const WORKS = [

  /* 作品一：童窗 */
  {
    id:"Window-of-Childhood",
    cat:"cloth",
    icon:"sIMG_1394.jpeg",

    title:{
      zh:"童窗",
      en:"Window of Childhood"
    },

      partners:[
      {
        zh:"臺東縣射馬干青年文化發展協會",
        en:"Taitung County Kasavakan Youth Cultural Development Association",
        logo:"建和鹿寮logo 2.png"
      },
      {
        zh:"",
        en:"",
        logo:"instructables-logo.png"
      }
    ],

    photos:[
      "sIMG_1394.jpeg",
      "sIMG_1376.jpeg",
      "sIMG_1153.jpeg",
      "sIMG_1362.jpeg",
      "sIMG_1245.jpeg",
      "sIMG_1247.jpeg",
    ],

    process:[
      "sIMG_8737.jpeg",
      "sIMG_0989.jpeg",
      "sIMG_0918.jpeg",
      "sIMG_0921.jpeg",
      "sIMG_9047 copy .jpeg",
      "sIMG_1237.jpeg",
      "sIMG_1234.jpeg",
      "sIMG_1227.jpeg",
    ],

    info:[
      ["類型","Type",
       "卑南族部落 藝術駐村",
       "Art residency in a Pinuyumayan community"],

      ["作品尺寸","Size",
       "48×61 cm、51×108 cm",
       "48×61 cm, 51×108 cm"],

      ["使用媒材","Media",
       "古木窗、環保打包帶、緞帶、銅釘",
       "Old wooden window, recycled strapping, ribbon, copper nails"],

      ["創作年代","Date",
       "08, 2026",
       "08, 2026"],

      ["作品數量","Quantity",
       "7 件",
       "7 pieces"],

      ["設計理念","Concept",

`此系列作品以建和部落的哈古木雕、藤編及卑南族的十字繡作為發想；並以紅、綠、黃，搭配黑色作為主色調。<br><br>

紅、綠、黃，如同初次拿起畫筆的童年，用最簡單的顏色，找出最真誠的畫面！以一去一回的編織方式，不斷增加和變化的方塊，隨機的大色塊圖樣搭配木雕原有的造型，再現新世代對文化與傳統工藝的嘗試。<br><br>

希望藉由此編織作品能修補因時間而消失的牆面裝飾。相信藉由小小的創作，能帶給部落一點新的活力。`,

`This series of works draws inspiration from the Hagu wood carvings and rattan weaving of Jianhe Tribe, as well as the cross-stitch embroidery of the Puyuma people. Red, green, and yellow, complemented by black, serve as the main color palette.<br><br>

Red, green, and yellow evoke the childhood experience of picking up a paintbrush for the first time, using the simplest colors to create the most sincere expressions. Through a repetitive over-and-under weaving technique, squares are continuously added and transformed. Randomly arranged blocks of color are combined with the original forms of the wood carvings, presenting a new generation's exploration of culture and traditional craftsmanship.<br><br>

Through this woven artwork, I hope to restore the wall decorations that have gradually disappeared over time. I believe that even a small creative contribution can bring a little new energy and vitality to the tribe.`]
    ],

    links:[
      {
        zh:`投稿 Instructables 網站
Backyard Contest
Weaving New Life Into an Indigenous Village`,
        en:`Instructables Competition page
Backyard Contest
Weaving New Life Into an Indigenous Village`,
        url:"https://www.instructables.com/Weaving-New-Life-Into-an-Indigenous-Village/"
      },
      {
        zh:"作品成果影片",
        en:"Project Video",
        url:"https://www.youtube.com/watch?v=yvD9Uz37Uhs"
      }
    ]
  },

  /* 作品二：自畫像 */
  {
    id:"self-portrait",
    cat:"cloth",
    icon:"sIMG_7527.jpeg",

    title:{
      zh:"自畫像 : 我，叛逆未了",
      en:"Self-Portrait: Still Rebellious"
    },

    partners:[],

    photos:[
      "sIMG_7527.jpeg",
    ],

    process:[
      "IMG_7533 2.jpeg",
      "IMG_7533 2 2.jpeg",
      "IMG_7533 2 2 2.jpeg",
    ],

    info:[
      ["作品尺寸","Size",
       "35* 27 cm",
       "35* 27 cm"],

      ["使用媒材","Media",
       "線、碎布",
       "Thread and Fabric Scraps"],

      ["創作年代","Date",
       "03, 2026",
       "03, 2026"],

      ["設計理念","Concept",

`人的一生究竟有多長呢？我不禁看著鏡子中的自己問：我是誰？每塊布都代表一位重要的人，而每一段線又代表著一則或長或短的故事。<br><br>

使用毛線作為背景，呈現光影的照射，拼縫數片圓形碎布而成。越縫才越發現自己將永遠摸不著自我，以可接續創作的線頭表現十九歲叛逆的我。`,

`How long is a person's life, really? Looking at my reflection in the mirror, I cannot help but ask myself: Who am I? Each piece of fabric represents someone important to me, while every strand of thread tells a story, whether long or short.<br><br>

Using yarn as the background, the work explores the interplay of light and shadow. Several circular pieces of fabric scraps are stitched together. The more I sew, the more I realize that I may never fully grasp who I am. The loose, unfinished ends of thread, ready to be continued, embody my rebellious nineteen-year-old self.`]
    ],

    links:[]
  },
/* 作品三：大樹穿梭0 */

{
  id:"Threads-Climbing-Trees",
  cat:"cloth",
  icon:"sIMG_2249.jpeg",

  title:{zh:"大樹穿梭", en:"Threads Climbing Trees"},

  partners:[],

  photos:[
    "sIMG_8763.jpeg",
    "sIMG_2248.jpeg",
    "sIMG_8864.jpeg",
  ],

  process:[
    "sIMG_2250.jpeg",
    "sIMG_2253.jpeg",
    "sIMG_2249.jpeg",
  ],

  info:[
    ["作品尺寸","Size","28* 17 cm、43* 38 cm、16* 16 cm","28* 17 cm, 43* 38 cm, 16* 16 cm"],
    ["使用媒材","Media","線材、樹枝、珠子","Thread, branches, beads"],
    ["創作年代","Date","05, 2026","05, 2026"],
    ["作品數量","Quantity","3 件","3 pieces"],
    ["設計理念","Concept",
`  此系列作品以活潑的纖維色彩搭配樹枝、果實等天然乾燥材料編織而成。希望藉由不規則的色塊、隨機的珠子、辮子與大自然所造之物相結合。<br><br>
此三件作品是在編織過程中不斷實驗相異的組合而成。<br><br>`,
`This series of works combines vibrant fiber colors with natural dried materials, such as branches and fruits, through weaving. By bringing together irregular blocks of color, randomly arranged beads, braids, and elements shaped by nature, the works explore the interaction between handmade textures and the natural world.<br><br>
These three pieces were created through an ongoing process of experimentation, exploring different combinations of materials and weaving techniques.`]
  ],

  links:[]
},
  /* 作品四：暖心連連 桌巾拼布 */

{
  id:"Warm-Patchwork",
  cat:"cloth",
  icon:"IMG_4176.JPG",

  title:{zh:"暖心連連 桌巾拼布", en:"Warm, Warm Patchwork"},

  partners:[],

  photos:[
    "IMG_4176.JPG",
    "sIMG_4156.jpeg",
    "IMG_4240.JPG",
  ],

  process:[
    "IMG_3065 2.JPG",
    "IMG_3464 2.JPG",
     "IMG_3099 2.JPG",
     "sIMG_4167.jpeg",
  ],

  info:[
    ["作品尺寸","Size","150* 30 cm","150* 30 cm"],
    ["使用媒材","Media","布料、縫線","Fabric and sewing thread"],
    ["創作年代","Date","12, 2025","12, 2025"],
    ["設計理念","Concept",
`此為持續完成的桌巾創作，以縫紉機車縫製作，運用不同材質的布料進行拼布。從參考書籍、繪製草圖、量測尺寸到打版、選擇布料，希望藉由此創作能帶給使用者溫暖、鄉村風的氣氛。<br><br>`,
`This ongoing table runner project is made using a sewing machine and patchwork techniques, combining fabrics of different textures and materials. From researching reference books and sketching initial ideas to measuring, pattern drafting, and selecting fabrics, each step contributes to the making process. Through this work, I hope to bring warmth and a cozy, rustic atmosphere to the user's everyday space.
`]
  ],

  links:[]
},

/* 作品五：If you want something, Go get it! */

{
  id:"If-you-want-something",
  cat:"cloth",
  icon:"IMG_3227 2 2.jpg",

  title:{zh:"If you want something, Go get it!", en:"If you want something, Go get it!"},

  partners:[],

  photos:[
    "IMG_3227 2 2.jpg",
    "IMG_2830 2.JPG",
     "IMG_3230 2.jpg",
  ],

  process:[
    "IMG_1388 2.JPG",
    "IMG_1369 2.JPG",
  ],

  info:[
    ["作品尺寸","Size","50* 50 cm","50* 50 cm"],
    ["使用媒材","Media","布料、珠子、繡線","Fabric, beads, and embroidery thread"],
    ["創作年代","Date","10, 2025","10, 2025"],
    ["設計理念","Concept",
`此作品以手縫與機縫方式製作，將充滿動力的元素呈現在九宮格之中。以「貼布繡」縫製圖樣，再透過「輪廓繡」及色彩鮮豔的珠子裝飾，表現突破既有框架、重新出發的意象。`,
`This work is created through a combination of hand and machine sewing, filling a nine-square grid with energetic and motivating elements. The patterns are made using appliqué embroidery, then embellished with outline stitching and brightly colored beads. Through these techniques, the work expresses the idea of breaking through existing boundaries and setting off on a new journey.`]
  ],

  links:[]
},

/* 作品六：Banana Handicraft 香蕉手作 */

{
  id:"Banana-Handicraft",
  cat:"cloth",
  icon:"IMG_1891 2.JPG",

  title:{zh:"香蕉手作", en:"Banana Handicraft"},

  partners:[
    {zh:"",
        en:"",
      logo:"外框標準字_大_工作區域 1.png"
    }
  ],

  photos:[
    "ssIMG_1660 2.JPG",
    "IMG_1899 2.JPG",
     "ssIMG_1647 2.JPG",
     "IMG_1891 2.JPG",
     "IMG_1913 2.JPG",
  ],

  process:[
    "fIMG_4868.jpg",
    "ssIMG_1918 2.JPG",
  ],

  info:[
    ["類型","Type","創意市集","Artisan Market"],
    ["使用媒材","Media","布料、繡線、塑膠珠、彩沙、金絲","Fabric, embroidery thread, plastic beads, colored sand, and metallic thread"],
    ["創作年代","Date","07, 2024","07, 2024"],
    ["設計理念","Concept",
`以富有想像力的動物作為主題，運用鮮豔的色彩，讓立體畫布呈現童趣。再加入立體、閃亮的珠子，吸引觀者目光。整體以手工刺繡技法完成，並於 2024 年 8 月在天母創意市集售出。`,
`Featuring imaginative animals as its central theme, this work uses vibrant colors to create a playful, childlike atmosphere on a dimensional canvas. Three-dimensional, shimmering beads are added to attract the viewer's attention. The entire piece is handcrafted using embroidery techniques and was sold at a creative market in Tianmu in August 2024.`]
  ],
  
  links:[
      {
        zh:`Instagram_ 香蕉手作`,
        en:`Instagram_ Banana Handicraft`,
        url:"https://www.instagram.com/banana_handicraft/"
      },
      {
        zh:"Facebook_ 香蕉手作",
        en:"Facebook_ Banana Handicraft",
      url:"https://www.facebook.com/p/BananaHandicraft-61560350430184/"
      }
    ]
  },

  /* 作品七：2026 春之清華藝術節 奇形藝售 市集 */

{
  id:"Quirky-Art-Bazaar",
  cat:"cloth",
  icon:"sIMG_3364 2.jpeg",

  title:{zh:"2026 春之清華藝術節 奇形藝售市集", en:"2026 Quirky Art Bazaar"},

  partners:[
    {
      zh:"國立清華大學",
      en:"NTHU",
      logo:"IMG_2217.jpeg"
    }
  ],

  photos:[
    "sIMG_3364 2.jpeg",
    "sIMG_2101 2.jpeg",
      "sIMG_9186.jpeg",
     "sIMG_9212.jpeg",
  ],

  process:[
    "sIMG_1171 2.jpeg",
    "sIMG_3328 2.jpeg",
    "sIMG_3374 2.jpeg",
    "sIMG_9190.jpeg",

  ],

  info:[
    ["使用媒材","Media","布料、線材、珠子、香草植物","Fabric, threads, beads, and herbs"],
    ["創作年代","Date","05, 2026","05, 2026"],
    ["設計理念","Concept",
`以鮮豔的布塊拼接製作束口袋、杯墊、袖珍面紙套等實用拼布小物，並結合艾草、芳香萬壽菊等天然香草植物，製作具有防蚊用途的香草球。希望在春天的開始，透過色彩與天然植物帶來煥然一新的感受。<br><br>
2026 年 5 月於清華大學「奇形藝售」藝術市集展售。`,
`This collection features practical patchwork items, including drawstring bags, coasters, and miniature tissue holders, made by combining brightly colored fabric pieces. It also incorporates natural herbs, such as mugwort and aromatic marigolds, to create herbal sachets designed to help repel mosquitoes. Through the combination of vibrant colors and natural plants, I hope to bring a refreshing sense of renewal at the beginning of spring.<br><br>
The collection was exhibited and sold at the "Quirky Art Bazaar" of the 2026 Spring NTHU Arts Festival in May 2026.`]
  ],

  links:[]
},
/* 作品八：Eco-friendly Red Bean Foot Warmer */

{
  id:"Eco-friendly-Red-Bean",
  cat:"cloth",
  icon:"ss主視覺-01 2 2.jpg",

  title:{zh:"Eco-friendly Red Bean Foot Warmer", en:"Eco-friendly Red Bean Foot Warmer"},

  partners:[
    {
      zh:"美國AutoDesk Instructables/ Stay Warm Contest/ 2nd Prise",
      en:"Instructables Stay Warm Contest/ 2nd Prise",
      logo:"instructables-logo.png"
    }
  ],

  photos:[
    "ss主視覺-01 2 2.jpg",
    "sssIMG_5889.jpg",
     "sss9.5.jpg",
     "sss9.1.jpg",
  ],

  process:[
    "sss6.1.jpg",
    "sss7.7.jpg",
      "sss5.12.jpg",
  ],

  info:[
    ["作品尺寸","Size","30* 39 cm","30* 39 cm"],
    ["使用媒材","Media","廢棄布料、緞帶、棉花、紅豆","Recycled fabric, ribbons, cotton, and red beans"],
    ["創作年代","Date","03, 2025","03, 2025"],
    ["設計理念","Concept",
`此作品以不再穿著的 T-shirt 與襪子作為創作媒材，搭配可重複加熱使用的紅豆，縫製成可微波加熱的暖腳工具。<br><br>
創作靈感來自生活中的煩惱：冬天時雙腳容易冰冷，而市面上常見的一次性暖暖包，使用後便會被丟棄，也可能對環境造成負擔。因此，我嘗試利用天然豆類蓄熱，結合棉花增加保暖效果，讓作品能夠重複使用，延長材料的生命。<br><br>
只需將紅豆裝入襪子中，經適當加熱後即可使用。溫熱的紅豆也散發自然的豆香，讓日常保暖多了一份溫暖與環保的可能。`,
`This work transforms unwanted T-shirts and socks into a reusable foot warmer, incorporating red beans that can be reheated and used repeatedly.

The idea came from an everyday problem: cold feet during winter. Many disposable heat packs are designed for single use, creating unnecessary waste and placing an additional burden on the environment. As an alternative, I experimented with natural beans as a heat-retaining material, combined with cotton for insulation. This approach gives discarded fabrics a new purpose while encouraging reuse and extending the life of everyday materials.<br><br>

By filling a sock with red beans and heating it appropriately, it can be used as a reusable foot warmer. The natural aroma of warm red beans adds a comforting sensory experience to this practical, sustainable creation.`]
  ],

  links:[
    {
      zh:`投稿 Instructables 網站/ Stay Warm Contest`,
        en:`Instructables Competition page/ Stay Warm Contest`,
        url:"https://www.instructables.com/Eco-friendly-Red-Bean-Foot-Warmer/"
    },
  ]
},
/* 作品一：活生生的布 */

{
  id:"living-texture",
  cat:"bio",
  icon:"sIMG_9754.jpeg",

  title:{zh:"活生生的布", en:"Living Biotextile"},

  partners:[
      {
        zh:"2026春之清華第七屆 科技藝術校園展覽《悄悄醒》/ 評審特別獎",
        en:"Special Jury Award",
        logo:"ipta logo.png"
      },
      {
        zh:"",
        en:"",
        logo:"活生生的布_ 複審獎狀.jpeg"
      }
    ],

  photos:[
    "c-0683.jpg",
    "c-0657.jpg",
     "all.png",
     "sIMG_8603.jpeg",
     "sIMG_9677.jpeg",
    "sIMG_8878.jpeg",
        "sIMG_9706.jpeg",

  ],

  process:[
    "c-0634.jpg",
    "c-0666.jpg",
     "c-1207.jpg",
     "sIMG_8592.jpeg",
     "sIMG_8482.jpeg",
  ],

  info:[
    ["主辦單位","organizer","國立清華大學 藝術學院 學士班","NTHU IPTA"],
    ["展覽地點","Exhibition Venue","國立清華大學南大校區 竹師藝術空間二館","Second Gallery, Zhushi Art Space, National Tsing Hua University (Nanda Campus)"],
    ["展覽期間","Exhibition Dates","10,12- 10, 21/ 2026","10,12- 10, 21/ 2026"],
    ["作品尺寸","Size","30* 30、10* 10 cm","30* 30, 10* 10 cm"],
    ["使用媒材","Media","海藻酸鈉、蔬菜甘油、乳酸鈣、植物、碎布、線頭、咖啡渣、木棉花","Sodium alginate, vegetable glycerin, calcium lactate, plants, fabric scraps, yarn ends, coffee grounds, and kapok flowers."],
    ["創作年代","Date","05, 2026","05, 2026"],
    ["作品數量","Quantity","10 件","10 pieces"],
    ["設計理念","Concept",
`  我非常熱愛編織及拼布，而在只需手指一點就可以下單的現代，毛線、布料的取得相當容易。回頭看看不斷囤積材料的家，我開始意識到材料並非能無限量的供給，毛線取之於羊毛、布料提取自棉花，都是從大自然萃取而來的。<br><br>
  一場生物藝術實驗，因此而展開。從不再使用的咖啡渣、校園掉落的木棉花、到編織剪下的線頭、拼布時剪下的碎布邊，藉由一次又一次的實驗而創作出此系列作品。在實驗過程中，因生物媒材特性，有的發霉、破碎或者沾黏，看似失敗的生物面料，卻充分的展現了 「還活著」 的樣貌，縫製及自由型態乾燥的測試在持續進行中。希望藉由生物面料實驗，能養出有生命形態且不斷循環的布料。<br><br>`,
`I have always had a deep passion for weaving and patchwork. In today's world, where materials can be ordered with just a tap of a finger, obtaining yarn and fabrics has become incredibly easy. However, looking back at the materials constantly accumulating in my home, I began to realize that these resources are not infinitely available. Yarn comes from wool, while fabric is made from cotton, both of which originate from nature.<br><br>
This realization inspired a series of bio-art experiments. Using discarded coffee grounds, kapok flowers fallen on campus, leftover yarn ends from weaving, and fabric scraps trimmed during patchwork, I developed this series of works through repeated experimentation.<br><br>
Throughout the process, the unique properties of biological materials led to unexpected results. Some materials developed mold, broke apart, or became sticky. What initially appeared to be failed experiments revealed the distinctive appearance of materials that are still alive. Experiments with sewing techniques and free-form drying methods are still ongoing.<br><br>
Through these experiments with bio-based textiles, I hope to cultivate a new kind of fabric that possesses living forms and can continuously regenerate through natural cycles.`]
  ],

 links:[
      {
        zh:`作品製作影片`,
        en:`Artwork Creation Process Video`,
        url:"https://youtu.be/GjldMG_CiIA?si=95dgaWvi79OQiimT"
      },
      {
        zh:"作品展覽影片",
        en:"Artwork Exhibition Video",
        url:"https://youtu.be/P2HcdlWxbuE?si=2aKGawTdNgbNdZJf"
      }
    ]
  },
/* 作品一：Flying Bird */

{
  id:"flying-bird",
  cat:"paint",
  icon:"ss主視覺-01 2.jpg",

  title:{zh:"Flying Bird", en:"Flying Bird"},

  partners:[
    {
      zh:"Make it Move_ Engineering Student Contest/ Runner Up",
      en:"Make it Move_ Engineering Student Contest/ Runner Up",
      logo:"instructables-logo.png"
    }
  ],

  photos:[
    "ss主視覺-01 2.jpg",
    "截圖 2025-06-22 下午9.16.01.png",
     "IMG_9771.jpg",
     "sIMG_1638.jpeg",
  ],

  process:[
    "IMG_9428.jpg",
    "IMG_9948.jpg",
    "IMG_6998.jpeg",
    "IMG_4800.jpeg",
  ],

  info:[
    ["主辦單位","organizer","Instructables","Instructables"],
    ["使用媒材","Media","木材、壓克力顏料、毛線、鐵絲、密集板、壓克力顏料、線材、馬達、齒輪、竹筷子、電池","Wood, acrylic paint, yarn, wire, medium-density fiberboard (MDF), electrical wires, motor, gears, bamboo chopsticks, and batteries"],
    ["創作年代","Date","01, 2025","01, 2025"],
    ["設計理念","Concept",
`此作品為一隻藉由重量平衡，來上下飛動的大嘴鳥，塗上鮮豔的顏色和特大號的眼睛，讓牠看起來很笨、很好笑，希望每天看到的人都能開懷大笑！<br><br>
藉由雷射切割工具製作，再加工，製作一個好笑的玩具，不只可以互動，還讓人每次看到都感覺回到了童年，開始歡笑。`,
`FThis artwork features a toucan that moves up and down through a weight-balancing mechanism. Painted in bright colors and given oversized eyes, the bird looks clumsy and hilariously silly. I hope that everyone who sees it can enjoy a good laugh every day!<br><br>
The piece was made using laser-cutting technology, followed by additional handcrafting and assembly to create a playful, humorous toy. Not only does it invite interaction, but it also brings back childhood memories, reminding people of the simple joy of playing and laughing.`]
  ],

     links:[
      {
        zh:`投稿 Instructables 網站_Make it Move Engineering Student Contest`,
        en:`Instructables Competition page_Make it Move Engineering Student Contest`,
        url:"https://www.instructables.com/Flying-Bird-1/"
      },
      {
        zh:"機械自動化影片",
        en:"Mechanical Automation Video",
        url:"https://youtu.be/Y8Nv1-RGPLM"
      }
    ]
  },

/* 作品二：From Bare to Beautiful */

{
  id:"From-Bare-to-Beautiful",
  cat:"paint",
  icon:"IMG_9911 2 2.jpg",

  title:{zh:"From Bare to Beautiful: My Balcony Painting Project", en:"From Bare to Beautiful: My Balcony Painting Project"},

  partners:[
    {
      zh:"Instructables/ Home Repairs Contest",
      en:"Instructables/ Home Repairs Contest",
      logo:"instructables-logo.png"
    }
  ],

  photos:[
    "IMG_9911 2 2.jpg",
    "IMG_9961 2.JPG",
     "IMG_9959 2.JPG",
  ],

  process:[
    "IMG_9721 2.JPG",
    "IMG_9873 2.JPG",
     "IMG_9899 2 2.JPG",
  ],

  info:[
    ["使用媒材","Media","油漆、色料","Paint, pigments"],
    ["創作年代","Date","08, 2025","08, 2025"],
    ["設計理念","Concept",
`為了改善外婆家陽台牆面斑駁，開始了此油漆行動。向外公學習油漆技術，用三天翻新數十年斑駁。`,
`To improve the weathered walls of my grandmother's balcony, I decided to take on a painting project. I learned painting techniques from my grandfather and spent three days giving the balcony walls a fresh new look, transforming surfaces that had been worn and faded for decades.`]
  ],

  links:[
    {
      zh:"Instructables 創作過程網站",
      en:"Instructables – Project Documentation",
      url:"https://www.instructables.com/From-Bare-to-Beautiful-My-Balcony-Painting-Project/"
    },
  ]
},
/* 作品三：睜大眼睛系列 重力掛勾 */

{
  id:"Big-Eyed-Guys",
  cat:"paint",
  icon:"sIMG_9781.jpeg",

  title:{zh:"睜大眼睛系列 重力掛勾", en:"Big-Eyed Guys: Gravity Hooks"},

  partners:[],

  photos:[
    "sIMG_9781.jpeg",
    "sIMG_9795.jpeg",
      "sIMG_9772.jpeg",
      "sIMG_9783.jpeg",
      "sIMG_9763.jpeg",
  ],

  process:[
    "sIMG_9766.jpeg",
    "sIMG_9802.jpeg",
  ],

  info:[
    ["作品尺寸","Size","30* 10 cm、10* 10 cm","30* 10 cm, 10* 10 cm"],
    ["使用媒材","Media","密集板、壓克力顏料、彈珠、木棍、3D 列印材料","Medium-density fiberboard (MDF), acrylic paint, marbles, wooden sticks, 3D-printed materials"],
    ["創作年代","Date","06, 2026","06, 2026"],
    ["作品數量","Quantity","2 件","2 pieces"],
    ["設計理念","Concept",
`此系列作品以「有趣的裝置」為題開始發想，而「改變藏在生活中的細節」是我對有趣簡單的定義。研究簡易地心引力手動結構，並以青蛙和色彩鮮明的暖色系毛毛蟲，製作兩件由彈珠及木棍來夾取物件的裝置。`,
`This series began with the idea of creating playful and interactive installations. To me, simplicity and fun come from finding ways to transform the little details of everyday life.<br><br>
By exploring simple, manually operated mechanisms powered by gravity, I created two functional objects featuring a frog and a brightly colored, warm-toned caterpillar. Using marbles and wooden sticks, both devices are designed to grip and hold objects, turning an ordinary everyday function into a playful experience.`]
  ],

  links:[]
},
/* 作品四：巧遇自畫像 */

{
  id:"Reflect-Me",
  cat:"paint",
  icon:"IMG_5501.jpg",

  title:{zh:"巧遇自畫像", en:"Reflect Me"},

  partners:[],

  photos:[
    "IMG_5501.jpg",
    "IMG_5495.jpg",
        "IMG_5474.jpg",
        "IMG_5471.jpg",
        "IMG_5513.jpg",
      "IMG_5520.jpg",
  ],

  process:[
    "IMG_4233.jpg",
    "IMG_4542.jpg",
      "IMG_4845.jpg",
      "IMG_5199.jpg",
      "IMG_5344.jpg",
  ],

  info:[
    ["作品尺寸","Size","52* 52* 70 cm","52* 52* 70 cm"],
    ["使用媒材","Media","松木、胡桃木、櫻桃木、山毛櫸、柚木、牛仔布、布條線","Pine, walnut, cherry, beech, teak, recycled denim, and fabric-strip yarn"],
    ["創作年代","Date","2026","2026"],
    ["設計理念","Concept",
`身體有無數個感知系統，什麼樣的空間、燈光、椅子、主題是讓人感到舒服與自在的呢？也許盤起腿；也許翹著腳……如果有一把能夠或躺或臥、在被擁抱中自由變換姿勢的椅子，應該會讓人感到放鬆，在被科技包圍之後重新回到自己。此件坐具以五種不同的木材搭配而成，表現在尋找自我的過程中不斷嘗試，將故事層層堆疊累積而成。並以回收牛仔褲與布條線製成椅墊，保有探索中的空隙與彈性。`,
`The human body has countless sensory systems, but what kind of space, lighting, chair, or atmosphere makes us feel truly comfortable and at ease? Perhaps sitting cross-legged, perhaps stretching out our legs... What if there were a chair that allowed us to sit, recline, or lie down in different positions, embracing us while giving us the freedom to move? It might help us relax and reconnect with ourselves after being surrounded by technology.<br><br>
This seating piece combines five different types of wood, symbolizing the continuous exploration and experimentation involved in the journey of self-discovery, with each layer representing stories and experiences accumulated over time. The seat cushion is made from recycled denim and fabric-strip yarn, preserving a sense of openness and flexibility that reflects the ongoing process of exploration.`]
  ],

  links:[]
},
  
/* 作品一：福壽吉祥 信封及賀卡設計 */

{
  id:"newwork",
  cat:"desk",
  icon:"s左上.jpg",

  title:{zh:"福壽吉祥", en:"WOW! Happiness"},

  partners:[
    {
      zh:"北科大 2026 教師生日卡主視覺設計",
      en:"Key Visual Design for NTUT 2026 Teachers' Birthday Cards",
      logo:"nthu logo.jpg"
    }
  ],

  photos:[
    "s左上.jpg",
    "s左下.jpg",
    "s70IMG_1952.jpg",
  ],

  process:[
    "IMG_1951.JPG",
    "new11.10,2025說明-05.jpg",
  ],

  info:[
    ["作品尺寸","Size","信封 20* 14 cm/ 賀卡 12.5* 15 cm/ 19*13 cm","Envelope: 20 × 14 cm/ Greeting Cards: 12.5 × 15 cm / 19 × 13 cm"],
    ["使用媒材","Media","電腦繪圖 Illustrator、Photoshop","Digital illustration and graphic design using Adobe Illustrator and Photoshop"],
    ["創作年代","Date","11, 2025","11, 2025"],
    ["作品數量","Quantity","2,500 件","2,500 pieces"],
    ["設計理念","Concept",
`信封以歡樂、百花盛開為意象發想，使用充滿活力的字體與圖樣編排。設計了小驚喜，在背面開啟時可看到「生日快樂」字樣。使用洋紅色美術紙進行燙金加工。賀卡以「福」、「壽」為主題發想，正面圖樣有松、桂、壽桃等象徵長壽之意象。並使用壓凸加工，讓背面「 Happy Birthday」後有凸起效果。色彩部分使用鮮艷歡樂的暖色系，並在文字用燙金處理，希望觀者能感受到溫暖與喜氣的氣氛。`,
`The envelope design draws inspiration from joyful celebrations and blooming flowers, featuring lively typography and decorative patterns. A little surprise is hidden on the back: when the envelope is opened, the words "Happy Birthday" are revealed. The envelope is printed on magenta art paper and finished with gold foil stamping.<br><br>
The greeting cards revolve around the themes of "Fortune" and "Longevity." The front illustrations feature symbolic elements such as pine trees, osmanthus flowers, and longevity peaches, all representing long life and good fortune. Embossing is used to create a raised effect behind the "Happy Birthday" text on the back.<br><br>
The color palette features vibrant and cheerful warm tones, complemented by gold foil lettering. Through these details, the design aims to convey a warm, festive atmosphere filled with joy and blessings.`]
  ],

  links:[]
},

  /* 作品二：練習 */

{
  id:"some-practice",
  cat:"desk",
  icon:"麥克筆練習_2.jpg",

  title:{zh:"Some Practice...", en:"Some Practice..."},

  partners:[
    {
      zh:"",
      en:"",
      logo:""
    }
  ],

  photos:[
    "代針_公雞.jpg",
    "代針_寄居蟹.jpg",
     "代針_相異物的融合.jpg",
     "代針_蜜蜂.jpg",
     "扁筆_scan20230113_160121_0014.jpg",
      "麥克筆練習_2.jpg",

  ],

  process:[
    "智慧城市.jpg",
    "珍惜水愛護水.jpg",
        "麥克筆練習_80.jpg",
        "麥克筆練習_86.jpg",
            "麥克筆練習_2024.01.02.jpg",
            "20240501-004.jpg",
                "20240501-005.jpg",
                "20240501-006.jpg",
  ],

  info:[
    ["使用媒材","Media","代針筆、廣告顏料、麥克筆、牛奶筆","Technical pens, poster paint, markers, and opaque white ink pens"],
    ["創作年代","Date","2024","2024"],
    ["作品數量","Quantity","13 件","13 pieces"],
  ],

  links:[]
},

];
