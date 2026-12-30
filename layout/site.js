const $ = s => document.querySelector(s);
const rand = (a,b) => a + Math.random()*(b-a);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SCROLL_PUSH = 0.12;   // 捲動帶動圖樣的幅度
let lastScroll = 0, wasSorted = false, page = location.hash.slice(1), lang = "en", picked = null, hovered = null, p = 0, prev = 0, trail = [], mx = -999, my = -999;
try { lang = localStorage.getItem("lang") || "en"; } catch(e) {}

function blob(color){
  const pts = Array.from({length:9},(_,i)=>{ const a = i/9*6.283, r = rand(25,49);
    return (50+Math.cos(a)*r).toFixed(1)+","+(50+Math.sin(a)*r).toFixed(1); }).join(" ");
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="${pts}" fill="${color}"/></svg>`);
}

/* 圖樣：從左側游入 */
const items = WORKS.map((w,i)=>{
  const cols = Math.ceil(Math.sqrt(WORKS.length*(innerWidth/innerHeight))), rows = Math.ceil(WORKS.length/cols);
  const el = document.createElement("a"); el.className = "item"; el.href = "#"+w.id;
  const img = new Image(); img.src = w.icon ? "img/icon/"+w.icon : blob(CATS[w.cat].color); img.draggable = false; img.alt = w.title.en;
  el.append(img); $("#items").append(el);
  const a = rand(0,6.28);
  const o = {w, el, x:-rand(180,600), y:110+Math.floor(i/cols)*(innerHeight-190)/rows, tx:20+(i%cols)*(innerWidth-40)/cols,
    enter:!calm, vx:Math.cos(a), vy:Math.sin(a), ox:0, oy:0, size:rand(.75,1.3)};
  if (calm) o.x = o.tx;
  el.onmouseenter = el.onfocus = ()=>{ hovered = o; label(); };
  el.onmouseleave = el.onblur = ()=>{ hovered = null; label(); };
  return o;
});

function label(){
  $("#label").hidden = !hovered;
  if (hovered) $("#label").innerHTML = `<b>${hovered.w.title[lang]}</b><span>${CATS[hovered.w.cat][lang]}</span>`;
}
function pick(k){
  picked = k;
  items.forEach(o=>o.el.classList.toggle("dim", !!k && o.w.cat!==k));
  document.querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===k));
}
function toSorted(k){
  if (page) go("");
  pick(k);
  scrollTo({top:document.documentElement.scrollHeight, behavior:"smooth"});
}

/* 照片排版：1 張大圖；2–5 張組合；超過 5 張往右滑 */
function gallery(names, dir){
  const list = names.map(n=>dir+n);
  if (!list.length) return "";
  const pic = src => `<div><img src="${src}" alt="" loading="lazy" draggable="false"></div>`;
  const first = list.slice(0,5), rest = list.slice(5);
  return `<div class="slider"><div class="slide ${first.length>1 ? "grid n"+first.length : "one"}">${first.map(pic).join("")}</div>
    ${rest.map(s=>`<div class="slide more">${pic(s)}</div>`).join("")}</div>
    ${rest.length ? `<button class="next" aria-label="Next">→</button>` : ""}`;
}

function build(){
  $("#cats").innerHTML = ""; $("#dock").innerHTML = '<div id="fan"></div>';
  Object.entries(CATS).forEach(([k,c])=>{
    const side = document.createElement("button");
    side.textContent = c[lang]; side.dataset.k = k;
    side.onclick = ()=>pick(picked===k ? null : k);
    $("#cats").append(side);
    const b = document.createElement("button");
    b.textContent = c[lang]; b.dataset.k = k;
    b.onclick = e=>{ e.stopPropagation(); $("#dock").classList.remove("open"); b.blur(); toSorted(k); };
    $("#fan").append(b);
  });
  pick(picked);
}

$("#dock").onclick = ()=>{
  const dock = $("#dock");
  if (matchMedia("(hover:none)").matches && !dock.classList.contains("open")){ dock.classList.add("open"); return; }
  dock.classList.remove("open"); toSorted(null);
};
function render(){
  const w = WORKS.find(w=>w.id === page);
  $("#home").hidden = !!w; $("#work").hidden = !w;
  document.body.classList.toggle("work", !!w);
  document.documentElement.lang = lang==="zh" ? "zh-Hant" : "en";
  $("#lang").textContent = lang==="en" ? "中" : "EN";
  $("#slogan").textContent = SLOGAN[lang];
  $("#name").textContent = NAME[lang];
  const art = new Image(); art.alt = NAME[lang];
  art.onload = ()=>$("#name").replaceChildren(art); art.src = NAME_IMG;
  hovered = null; trail = []; label(); build();
  if (!w) return;
  document.documentElement.style.setProperty("--veil", 1);
  const dir = `works/${CATS[w.cat].folder}/${w.id}/`;
  $("#work").innerHTML = `<div id="side">${CATS[w.cat][lang]}</div>
    <div class="head"><h1>${w.title[lang]}</h1><div>${w.partners.filter(x=>x.logo).map(x=>`<img src="${dir+x.logo}" alt="${x[lang]}" draggable="false">`).join("")}</div></div>
    ${w.partners.map(x=>`<h3>${x[lang]}</h3>`).join("")}
    ${gallery(w.photos, dir)}
    <div class="info">${w.info.map(r=>`<p>${lang==="zh" ? r[0]+"／"+r[2] : r[1]+" / "+r[3]}</p>`).join("")}
    ${w.links.map(l=>`<p><a href="${l.url}" target="_blank" rel="noopener">${l[lang]}</a></p>`).join("")}</div>
    ${gallery(w.process, dir)}
    <div class="quick">${Object.entries(CATS).map(([k,c])=>`<button data-go="${k}">${c[lang]}</button>`).join("")}</div>`;
  document.querySelectorAll("#work .slide img").forEach(img=>{
    img.onerror = ()=>{ const s = document.createElement("span"); s.className = "miss"; s.textContent = "＋ "+img.getAttribute("src"); img.replaceWith(s); };
    img.onclick = ()=>{ const z = document.createElement("div"); z.id = "zoom"; z.innerHTML = `<img src="${img.getAttribute("src")}" alt="" draggable="false">`; z.onclick = ()=>z.remove(); document.body.append(z); };
  });
  document.querySelectorAll("#work .next").forEach(b=>b.onclick = ()=>
    b.previousElementSibling.scrollBy({left:b.previousElementSibling.clientWidth*.7, behavior:"smooth"}));
  document.querySelectorAll("[data-go]").forEach(b=>b.onclick = ()=>toSorted(b.dataset.go));
}
function go(id){
  page = id;
  try { history.pushState(null, "", id ? "#"+id : location.pathname + location.search); } catch(e) {}
  render(); scrollTo(0,0);
}

/* 單色筆刷 */
const cv = $("#paint"), ctx = cv.getContext("2d");
const resize = ()=>{ cv.width = innerWidth; cv.height = innerHeight; };
addEventListener("resize", resize); resize();
addEventListener("pointermove", e=>{ mx = e.clientX; my = e.clientY; trail.push({x:mx, y:my, t:performance.now()}); });
const TRAIL_LENGTH = 180;   // 線條最長長度
const TRAIL_SHRINK = 160;   // 尾端每秒縮短量，越小消失越慢
let cutLen = 0, lastT = 0;
function brush(now){
  const dt = Math.min((now-(lastT||now))/1000, .05); lastT = now;
  const len = i => Math.hypot(trail[i].x-trail[i-1].x, trail[i].y-trail[i-1].y);
  let total = 0; for (let i=1;i<trail.length;i++) total += len(i);
  cutLen += TRAIL_SHRINK*dt;
  while (trail.length > 1 && (total > TRAIL_LENGTH || cutLen >= len(1))){
    const l = len(1); if (total <= TRAIL_LENGTH) cutLen -= l; total -= l; trail.shift();
  }
  if (trail.length < 2){ trail = []; cutLen = 0; }
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.strokeStyle = "rgb(212,221,0)"; ctx.lineWidth = 22; ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath();
  trail.forEach((q,i)=> i ? ctx.lineTo(q.x,q.y) : ctx.moveTo(q.x,q.y));
  ctx.stroke();
}

function frame(now){
  const dt = Math.min((now-(prev||now))/1000, .05); prev = now;
  const W = document.documentElement.clientWidth, H = innerHeight;
  const q = scrollY / Math.max(1, document.documentElement.scrollHeight - H);
  const sorted = !page && q > .65;
  if (wasSorted && !sorted) pick(null);
  wasSorted = sorted;
  p += ((sorted ? 1 : 0) - p) * Math.min(1, dt*2.5);
  if (!page) document.documentElement.style.setProperty("--veil", 1 - .4*Math.min(1, Math.max(0, (q-.65)/.35)));
  const base = Math.max(40, Math.min(150, Math.sqrt(W*(H-180)*.28/items.length)));
  const keys = Object.keys(CATS), colW = (W-16)/keys.length;
  const count = {}; items.forEach(o=>count[o.w.cat] = (count[o.w.cat]||0)+1);
  const seen = {};

  /* 讓小圖互相推開，不重疊（重複幾次，擠在一起時也能分開） */
  if (p < .5) for (let pass=0; pass<4; pass++) items.forEach((a,i)=>items.slice(i+1).forEach(b=>{
    if (a.enter || b.enter) return;
    const as = base*a.size, bs = base*b.size;
    let dx = b.x+bs/2-a.x-as/2, dy = b.y+bs/2-a.y-as/2;
    if (!dx && !dy) dx = 1;
    const d = Math.hypot(dx,dy), gap = (as+bs)/2 + 6;
    if (d >= gap) return;
    const nx = dx/d, ny = dy/d, push = (gap-d)/2;
    const keep = (o,size)=>{ o.x = Math.min(W-size, Math.max(0,o.x)); o.y = Math.min(Math.max(100,H-size-60), Math.max(100,o.y)); };
    a.x -= nx*push; a.y -= ny*push; b.x += nx*push; b.y += ny*push;
    keep(a,as); keep(b,bs);
    a.vx = -nx; a.vy = -ny; b.vx = nx; b.vy = ny;
  }));
  const scrolled = Math.max(0, scrollY - lastScroll); lastScroll = scrollY;
  items.forEach(o=>{
    /* 往下捲時圖樣跟著往上，碰到頂端後改為緩慢往下 */
    if (!calm && !page && !sorted){
      o.kick = (o.kick || 0) + scrolled*SCROLL_PUSH;
      const step = o.kick*Math.min(1, dt*1.5); o.kick -= step; o.y -= step;
      if (o.y <= 100 && step > 0){ o.y = 100; o.kick = 0; o.vy = Math.max(.7, Math.abs(o.vy)); }
    } else o.kick = 0;
    const free = base*o.size, maxX = Math.max(0,W-free), maxY = Math.max(100,H-free-60);
    if (o.enter){
      o.x += (Math.min(o.tx,maxX)-o.x) * Math.min(1, dt*.35);
      if (Math.abs(o.tx-o.x) < 20 || o.x >= maxX-20) o.enter = false;
    } else if (!calm && p < .5 && hovered !== o){
      o.x += o.vx*SPEED*dt; o.y += o.vy*SPEED*dt;
      if (o.x <= 0) o.vx = Math.abs(o.vx);
      if (o.x >= maxX) o.vx = -Math.abs(o.vx);
      if (o.y <= 100) o.vy = Math.abs(o.vy);
      if (o.y >= maxY) o.vy = -Math.abs(o.vy);
      o.x = Math.min(maxX, Math.max(0,o.x)); o.y = Math.min(maxY, Math.max(100,o.y));
    }
    /* 回到最上面時，慢慢聚回畫面中間繼續飄動 */
    if (!calm && q < .08 && !o.enter && hovered !== o){
      const top = Math.max(100, H*.22), bottom = Math.max(top, H*.78-free);
      const goal = Math.min(bottom, Math.max(top, o.y));
      o.y += (goal-o.y)*Math.min(1, dt*.4);
    }
    /* 磁鐵：靠向滑鼠，但只移動一部分距離 */
    const dx = mx-(o.x+free/2), dy = my-(o.y+free/2);
    const pull = p < .5 && Math.hypot(dx,dy) < free/2+90 ? MAGNET : 0;
    o.ox += (dx*pull-o.ox) * Math.min(1, dt*3);
    o.oy += (dy*pull-o.oy) * Math.min(1, dt*3);

    /* 分類頁：每類一直欄 */
    const col = keys.indexOf(o.w.cat), n = seen[o.w.cat] = (seen[o.w.cat] ?? -1) + 1;
    const rowH = (H-200)/count[o.w.cat];
    const small = Math.max(28, Math.min(colW-12, rowH-8, 130));
    const s = free + (small-free)*p;
    const fx = o.x+o.ox, fy = o.y+o.oy;
    const x = fx + (8+col*colW+(colW-small)/2 - fx)*p, y = fy + (150+n*Math.min(rowH,small+20) - fy)*p;
    o.el.style.setProperty("--s", s+"px");
    o.el.style.transform = `translate(${x}px,${y}px)`;
    const near = Math.max(0, 1 - Math.hypot(mx-(x+s/2), my-(y+s/2))/(s/2+160));
    o.el.firstChild.style.filter = near ? `drop-shadow(0 ${18*near}px ${18*near}px rgba(0,0,0,${.45*near}))` : "none";
    if (hovered === o){
      const box = $("#label"), bw = box.offsetWidth, bh = box.offsetHeight;
      box.style.transform = `translate(${Math.min(W-bw-8, Math.max(8, x+s/2-bw/2))}px,${y+s+bh+50 > H ? y-bh-6 : y+s+6}px)`;
    }
  });
  document.querySelectorAll("#cats button").forEach((b,i)=>{
    b.style.left = (8+i*colW)+"px"; b.style.width = colW+"px"; b.style.opacity = p; b.style.visibility = p > .5 ? "visible" : "hidden";
  });
  brush(now);
  requestAnimationFrame(frame);
}

/* 名字與標語 */
const slogan = $("#slogan");
$("#name").onmouseenter = ()=>{ slogan.className = "near"; };
$("#name").onmouseleave = ()=>{ slogan.className = "big"; };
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
$("#bg").style.background = `linear-gradient(rgba(255,255,255,var(--veil)),rgba(255,255,255,var(--veil))),url("${SORT_BG}") center/cover`;
render(); requestAnimationFrame(frame);
/* 阻擋圖片右鍵另存 */
document.addEventListener("contextmenu", e=>{ if (e.target.closest("img,.item")) e.preventDefault(); });
