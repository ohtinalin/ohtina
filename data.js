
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
    id:"tongchuang",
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
    id:"selfportrait",
    cat:"cloth",
    icon:"sIMG_7527.jpeg",

    title:{
      zh:"自畫像：我，叛逆未了",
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

  

];
