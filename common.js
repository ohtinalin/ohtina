/* ===== 兩個頁面共用：找圖片、換頁、語言 ===== */
const $ = s => document.querySelector(s);
const rand = (a,b) => a + Math.random()*(b-a);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let page = location.hash.slice(1), lang = "en", picked = null, hovered = null, p = 0, prev = 0, trail = [], mx = -999, my = -999;
try { lang = localStorage.getItem("lang") || "en"; } catch(e) {}

/* 在 img 資料夾（含子資料夾）裡找檔案，清單由 img-list.js 自動產生 */
const ALL = window.IMG_FILES || [];
const url = path => path.replace(/^\//,"").split("/").map(encodeURIComponent).join("/");
function src(name){
  if (name.startsWith("data:")) return name;
  const hit = ALL.find(f=>f.toLowerCase().endsWith("/"+name.toLowerCase()));
  return url(hit || "img/"+name);
}
function files(name){
  if (!name.endsWith("/")) return [src(name)];
  const list = ALL.filter(f=>("/"+f).toLowerCase().includes("/"+name.toLowerCase()) && /\.(jpe?g|png|gif|webp|svg)$/i.test(f))
    .sort((a,b)=>a.localeCompare(b, undefined, {numeric:true})).map(url);
  return list.length ? list : ["img/"+name];
}

function render(){
  const w = WORKS.find(w=>w.id === page);
  $("#home").hidden = !!w; $("#work").hidden = !w;
  document.body.classList.toggle("work", !!w);
  document.documentElement.lang = lang==="zh" ? "zh-Hant" : "en";
  $("#lang").textContent = lang==="en" ? "中" : "EN";
  $("#slogan").textContent = SLOGAN[lang]; $("#slogan").classList.remove("show");
  $("#name").textContent = NAME[lang];
  const art = new Image(); art.alt = NAME[lang];
  art.onload = ()=>$("#name").replaceChildren(art); art.src = src(NAME_IMG);
  $("#bg").style.background = `linear-gradient(rgba(255,255,255,var(--veil)),rgba(255,255,255,var(--veil))),url("${src(SORT_BG)}") center/cover`;
  hovered = null; trail = []; label(); build();
  if (!w) return;
  document.documentElement.style.setProperty("--veil", 1);
  renderWork(w);
}
function go(id){
  page = id;
  try { history.pushState(null, "", id ? "#"+id : location.pathname + location.search); } catch(e) {}
  render(); scrollTo(0,0); document.body.classList.remove("scrolled");
}
$("#name").onclick = ()=>{ $("#zoom")?.remove(); pick(null); p = 0; go(""); };
$("#lang").onclick = ()=>{
  lang = lang==="en" ? "zh" : "en";
  try { localStorage.setItem("lang",lang); } catch(e) {}
  const y = scrollY; render(); scrollTo(0,y);
};
document.addEventListener("click", e=>{
  if (!e.target.closest("#dock")) $("#dock").classList.remove("open");
  const link = e.target.closest('a[href^="#"]');
  if (link){ e.preventDefault(); go(link.getAttribute("href").slice(1)); }
});
addEventListener("popstate", ()=>{ page = location.hash.slice(1); picked = null; render(); });
document.addEventListener("contextmenu", e=>{ if (e.target.closest("img,.item")) e.preventDefault(); });
