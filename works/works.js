/* ==================== 平常只需要改這個檔案 ==================== */
const NAME_IMG = "img/logo/ohtina.png";          // 左上角名字 logo
const SORT_BG  = "img/photo/background.jpg";   // 分類頁背景
const NAME   = {zh:"林昱辰", en:"Tina Lin"};
const SLOGAN = {zh:"一個勇於嘗試的樂觀女孩", en:"An optimistic girl who dares to try"};
const SPEED = 8;        // 游動速度
const MAGNET = 0.35;    // 磁鐵吸引力 0–1

/* ★★★ 新增分類：複製一行，改代號、名稱、顏色 ★★★ */
const CATS = {
  me:    {folder:"autobiography", zh:"自傳",         en:"Autobiography",         color:"#8b5cf6"},
  cloth: {folder:"cloth-thread", zh:"布與線",       en:"Cloth & Thread",        color:"#e5372a"},
  bio:   {folder:"bio-art", zh:"生物藝術",     en:"Bio Art",               color:"#2bb673"},
  paint: {folder:"bucket-of-paint", zh:"一桶漆",       en:"A Bucket of Paint",     color:"#f28c28"},
  desk:  {folder:"computer-pen-paper", zh:"電腦，筆和紙", en:"Computer, Pen & Paper", color:"#3b6cf6"},
  // ↓ 在這裡貼上新分類
};

/* ★★★ 新增作品：複製整段 { ... }, 貼在清單裡 ★★★
   照片放在  works/分類資料夾/作品id/   這裡只要寫「檔名」，一行一張
   icon      首頁小圖，放在 img/icon/
   partners  logo 檔也放在作品資料夾；沒有就刪掉 logo:"..."  */
const WORKS = [
  {
    id:"tongchuang", cat:"cloth",
    icon:"",                       // 例："tongchuang.png"
    title:{zh:"童窗", en:"Window of Childhood"},
    partners:[ {zh:"臺東縣射馬干青年文化發展協會", en:"Taitung County Kasavakan Youth Cultural Development Association", logo:"建和鹿寮logo.png"} ],
    photos:[                       // 第一行是主照片
      "01.jpg",
      "02.jpg",
      "03.jpg",
    ],
    process:[                      // 過程照
      "process-01.jpg",
    ],
    info:[
      ["類型","Type","卑南族部落 藝術駐村","Art residency in a Pinuyumayan community"],
      ["作品尺寸","Size","48×61 cm、51×108 cm","48×61 cm, 51×108 cm"],
      ["使用媒材","Media","古木窗、環保打包帶、緞帶、銅釘","Old wooden window, recycled strapping, ribbon, copper nails"],
      ["創作年代","Date","2026/08","August 2026"],
      ["作品數量","Quantity","7 件","7 pieces"],
      ["設計理念","Concept","（待填寫）","(Coming soon)"],
    ],
    links:[ /* {zh:"比賽網站", en:"Competition page", url:"https://..."} */ ]
  },
  // 下面是暫用作品，換成自己的之後可刪除
  ...["me","bio","paint","desk","cloth","bio","paint","desk"].map((cat,i)=>({
    id:"w"+i, cat, icon:"", title:{zh:"作品 "+(i+1), en:"Untitled "+(i+1)},
    partners:[], photos:[], info:[], process:[], links:[]
  })),
];

/* ==================== 以下是網站功能 ==================== */
