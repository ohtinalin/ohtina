/* ===== 首頁：名字、標語、飄動小圖、分類、畫筆 ===== */
const SCROLL_PUSH = 0.12;          // 捲動帶動小圖的幅度
const BRUSH_COLOR = "rgba(212,221,0,.55)";  // 最後的數字是透明度
const BRUSH_SIZE = 42;             // 線條粗細
const TRAIL_LENGTH = 220;          // 線條長度
const TRAIL_SHRINK = 160;          // 尾端收回速度
let lastScroll = 0, wasSorted = false;

function blob(color){
  const pts = Array.from({length:9},(_,i)=>{ const a = i/9*6.283, r = rand(25,49);
    return (50+Math.cos(a)*r).toFixed(1)+","+(50+Math.sin(a)*r).toFixed(1); }).join(" ");
  return "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="${pts}" fill="${color}"/></svg>`);
}

/* 圖樣：從左側游入 */
/* 隨機找一個不和別人重疊的位置 */
const spots = [];
function spot(){
  const gap = Math.min(150, Math.sqrt(innerWidth*(innerHeight-180)*.28/WORKS.length)) + 10;
  let s;
  for (let t=0; t<300; t++){
    s = [rand(10, Math.max(11, innerWidth-gap)), rand(100, Math.max(101, innerHeight-gap-60))];
    if (spots.every(q=>Math.hypot(q[0]-s[0], q[1]-s[1]) > gap)) break;
  }
  spots.push(s); return s;
}
const items = WORKS.map((w,i)=>{
  const [sx, sy] = spot();
  const el = document.createElement("a"); el.className = "item"; el.href = "#"+w.id;
  const img = new Image(); img.src = w.icon ? src(w.icon) : blob(CATS[w.cat].color); img.draggable = false; img.alt = w.title.en;
  el.append(img); $("#items").append(el);
  const a = rand(0,6.28);
  const o = {w, el, x:-rand(180,600), y:sy, tx:sx,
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
/* 畫筆：只在首頁，用曲線讓線條平順 */
const cv = $("#paint"), ctx = cv.getContext("2d");
const resize = ()=>{ cv.width = innerWidth; cv.height = innerHeight; };
addEventListener("resize", resize); resize();
addEventListener("pointermove", e=>{ mx = e.clientX; my = e.clientY; if (!document.body.classList.contains("work")) trail.push({x:mx, y:my, t:performance.now()}); });
let cutLen = 0, lastT = 0;
function brush(now){
  const dt = Math.min((now-(lastT||now))/1000, .05); lastT = now;
  const len = i => Math.hypot(trail[i].x-trail[i-1].x, trail[i].y-trail[i-1].y);
  let total = 0; for (let i=1;i<trail.length;i++) total += len(i);
  cutLen += TRAIL_SHRINK*dt;
  while (trail.length > 1 && (total > TRAIL_LENGTH || cutLen >= len(1))){
    const l = len(1); if (total <= TRAIL_LENGTH) cutLen -= l; total -= l; trail.shift();
  }
  if (trail.length < 2){ cutLen = 0; if (trail.length && now - trail[0].t > 120) trail = []; }
  ctx.clearRect(0,0,cv.width,cv.height);
  if (document.body.classList.contains("work") || trail.length < 2) return;
  ctx.strokeStyle = BRUSH_COLOR; ctx.lineWidth = BRUSH_SIZE; ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(trail[0].x, trail[0].y);
  for (let i=1;i<trail.length-1;i++)
    ctx.quadraticCurveTo(trail[i].x, trail[i].y, (trail[i].x+trail[i+1].x)/2, (trail[i].y+trail[i+1].y)/2);
  const end = trail[trail.length-1]; ctx.lineTo(end.x, end.y);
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
  /* 分類頁：每一直行最多 4 個，超過就排到旁邊 */
  const keys = Object.keys(CATS), count = {}; items.forEach(o=>count[o.w.cat] = (count[o.w.cat]||0)+1);
  const lanes = keys.map(k=>Math.max(1, Math.ceil((count[k]||0)/4)));
  const unit = (W-16)/lanes.reduce((a,b)=>a+b, 0);
  const start = lanes.map((_,i)=>8 + unit*lanes.slice(0,i).reduce((a,b)=>a+b, 0));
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
    const small = Math.max(24, Math.min(unit-8, (H-230)/4-10, 130));
    const s = free + (small-free)*p;
    const fx = o.x+o.ox, fy = o.y+o.oy;
    const x = fx + (start[col] + Math.floor(n/4)*unit + (unit-small)/2 - fx)*p;
    const y = fy + (160 + (n%4)*(small+14) - fy)*p;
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
    b.style.left = start[i]+"px"; b.style.width = lanes[i]*unit+"px"; b.style.opacity = p; b.style.visibility = p > .5 ? "visible" : "hidden";
  });
  brush(now);
  requestAnimationFrame(frame);
}

/* 標語：電腦碰到名字後出現並留在背景；手機往下滑就出現 */
const slogan = $("#slogan"), touch = matchMedia("(hover:none)").matches;
function moveSlogan(){
  const over = Math.max(0, slogan.offsetHeight + innerHeight*.24 - innerHeight + 60);
  slogan.style.translate = `0 ${-Math.min(over, scrollY*.5)}px`;
  if (touch) slogan.classList.toggle("show", !page && scrollY > 20 && p < .5);
}
addEventListener("scroll", ()=>{ moveSlogan(); document.body.classList.toggle("scrolled", scrollY > 20); });
if (!touch){
  $("#name").onmouseenter = ()=>{ slogan.classList.add("show"); moveSlogan(); };
}

render(); requestAnimationFrame(frame);
