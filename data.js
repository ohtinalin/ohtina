/* ==================== 平常只需要改這個檔案 ==================== */
const NAME_IMG = "ohtina.png";          // 左上角名字 logo
const SORT_BG  = "background.jpg";   // 分類頁背景
const NAME   = {zh:"林昱辰", en:"Tina Lin"};
const SLOGAN = {zh:"一個勇於嘗試的樂觀女孩", en:"An optimistic girl who dares to try"};
const SPEED = 8;        // 游動速度
const MAGNET = 0.35;    // 磁鐵吸引力 0–1

/* ★★★ 新增分類：複製一行，改代號、名稱、顏色 ★★★ */
const CATS = {
  me:    {zh:"自傳",         en:"About me",         color:"#8b5cf6"},
  cloth: {zh:"布與線",       en:"Sew, Sew & Sew",        color:"#e5372a"},
  bio:   {zh:"生物藝術",     en:"Bio Art",               color:"#2bb673"},
  paint: {zh:"一桶漆",       en:"WOW Paint",     color:"#f28c28"},
  desk:  {zh:"電腦，筆和紙", en:"Ink in Sight", color:"#3b6cf6"},
  // ↓ 在這裡貼上新分類
};

/* ★★★ 新增作品：複製整段 { ... }, 貼在清單裡 ★★★
   所有圖片都放在 img/（裡面的資料夾可自由分類），這裡只寫檔名："IMG_3199.jpeg"
   整個資料夾的照片一次放入：寫 "資料夾名稱/"（照檔名順序排列）
   不同資料夾有同名檔案時，寫 "資料夾/檔名" */
const WORKS = [
  {
    id:"tongchuang", cat:"cloth",
    icon:"",                       // 例："tongchuang.png"
    title:{zh:"童窗", en:"Window of Childhood"},
    partners:[ {zh:"臺東縣射馬干青年文化發展協會", en:"Taitung County Kasavakan Youth Cultural Development Association", logo:"建和鹿寮logo 2.png"} ],
    // 作品照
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
   "sIMG_9047 copy",
  "sIMG_1237.jpeg",
  "sIMG_1234.jpeg",
  "sIMG_1227.jpeg",
      ],   // 過程照
    info:[
      ["類型","Type","卑南族部落 藝術駐村","Art residency in a Pinuyumayan community"],
      ["作品尺寸","Size","48×61 cm、51×108 cm","48×61 cm, 51×108 cm"],
      ["使用媒材","Media","古木窗、環保打包帶、緞帶、銅釘","Old wooden window, recycled strapping, ribbon, copper nails"],
      ["創作年代","Date","2026/08","August 2026"],
      ["作品數量","Quantity","7 件","7 pieces"],
      ["設計理念","Concept","  此系列作品以建和部落的哈古木雕、藤編及卑南族的十字繡作為發想；並以紅、綠、黃，搭配黑色作為主色調。  
       
       紅、綠、黃，如同初次拿起畫筆的童年，用最簡單的顏色，找出最真誠的畫面！以一去一回的編織方式，不斷增加和變化的方塊，隨機的大色塊圖樣搭配木雕原有的造型，再現新世代對文化與傳統工藝的嘗試。  
       
  希望藉由此編織作品能修補因時間而消失的牆面裝飾。相信藉由小小的創作，能帶給部落一點新的活力。
","This series of works draws inspiration from the Hagu wood carvings and rattan weaving of Jianhe Tribe, as well as the cross-stitch embroidery of the Puyuma people. Red, green, and yellow, complemented by black, serve as the main color palette.

Red, green, and yellow evoke the childhood experience of picking up a paintbrush for the first time, using the simplest colors to create the most sincere expressions. Through a repetitive over-and-under weaving technique, squares are continuously added and transformed. Randomly arranged blocks of color are combined with the original forms of the wood carvings, presenting a new generation's exploration of culture and traditional craftsmanship.

Through this woven artwork, I hope to restore the wall decorations that have gradually disappeared over time. I believe that even a small creative contribution can bring a little new energy and vitality to the tribe."],
    ],
    links:[ {zh:"投稿Instructables網站  
      Backyard Contest
Weaving New Life Into an Indigenous Village
", en:"Instructables Competition page  
      Backyard Contest
Weaving New Life Into an Indigenous Village", url:"https://www.instructables.com/Weaving-New-Life-Into-an-Indigenous-Village/"} ]
  },
  // 下面是暫用作品，換成自己的之後可刪除
  ...["me","bio","paint","desk","cloth","bio","paint","desk"].map((cat,i)=>({
    id:"w"+i, cat, icon:"", title:{zh:"作品 "+(i+1), en:"Untitled "+(i+1)},
    partners:[], photos:[], info:[], process:[], links:[]
  })),
];

/* ==================== 以下是網站功能 ==================== */
