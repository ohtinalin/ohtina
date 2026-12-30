/* ==================== 平常只需要改這個檔案 ==================== */
const NAME_IMG = "name.png";          // 左上角名字 logo
const SORT_BG  = "background.jpg";   // 分類頁背景
const NAME   = {zh:"林昱辰", en:"Tina Lin"};
const SLOGAN = {zh:"一個勇於嘗試的樂觀女孩", en:"An optimistic girl who dares to try"};
const SPEED = 8;        // 游動速度
const MAGNET = 0.35;    // 磁鐵吸引力 0–1

/* ★★★ 新增分類：複製一行，改代號、名稱、顏色 ★★★ */
const CATS = {
  me:    {zh:"自傳",         en:"About me",         color:"#8b5cf6"},
  cloth: {zh:"布與線",       en:"sew, sew & sew",        color:"#e5372a"},
  bio:   {zh:"生物藝術",     en:"Bio Art",               color:"#2bb673"},
  paint: {zh:"一桶漆",       en:"wow paint",     color:"#f28c28"},
  desk:  {zh:"電腦，筆和紙", en:"ink in sight", color:"#3b6cf6"},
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
    partners:[ {zh:"臺東縣射馬干青年文化發展協會", en:"Taitung County Kasavakan Youth Cultural Development Association", logo:""} ],
    photos:["tongchuang/"],            // 作品照
    process:["tongchuang-process/"],   // 過程照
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
