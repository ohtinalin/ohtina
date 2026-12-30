
/* ===== 作品介紹頁 ===== */

function gallery(names){
  const list = names.flatMap(files);
  if (!list.length) return "";

  const pic = s => `<div><img src="${s}" alt="" loading="lazy" draggable="false"></div>`;
  const first = list.slice(0,5), rest = list.slice(5);

  return `<div class="slider"><div class="slide ${first.length>1 ? "grid n"+first.length : "one"}">${first.map(pic).join("")}</div>
    ${rest.map(s=>`<div class="slide more">${pic(s)}</div>`).join("")}</div>
    ${rest.length ? `<button class="next" aria-label="Next">→</button>` : ""}`;
}

function renderWork(w){
  $("#work").innerHTML = `<div id="side">${CATS[w.cat][lang]}</div>
    <div class="head">
      <h1>${w.title[lang]}</h1>
      <div class="partner-logos">
        ${w.partners.filter(x=>x.logo).map(x=>`<img src="${src(x.logo)}" alt="${x[lang]}" draggable="false">`).join("")}
      </div>
    </div>
    ${w.partners.map(x=>`<h3>${x[lang]}</h3>`).join("")}
    ${gallery(w.photos)}
    <div class="info">${w.info.map(r=>`<p>${lang==="zh" ? r[0]+"／"+r[2] : r[1]+" / "+r[3]}</p>`).join("")}
    ${w.links.map(l=>`<p><a href="${l.url}" target="_blank" rel="noopener">${l[lang]}</a></p>`).join("")}</div>
    ${gallery(w.process)}
    <div class="quick">${Object.entries(CATS).map(([k,c])=>`<button data-go="${k}">${c[lang]}</button>`).join("")}</div>`;

  document.querySelectorAll("#work .slide img").forEach(img=>{
    img.onerror = ()=>{
      const s = document.createElement("span");
      s.className = "miss";
      s.textContent = "＋ "+img.getAttribute("src");
      img.replaceWith(s);
    };

    img.onclick = ()=>{
      const z = document.createElement("div");
      z.id = "zoom";
      z.innerHTML = `<img src="${img.getAttribute("src")}" alt="" draggable="false">`;
      z.onclick = ()=>z.remove();
      document.body.append(z);
    };
  });

  document.querySelectorAll("#work .next").forEach(b=>b.onclick = ()=>
    b.previousElementSibling.scrollBy({left:b.previousElementSibling.clientWidth*.7, behavior:"smooth"}));

  document.querySelectorAll("[data-go]").forEach(b=>b.onclick = ()=>toSorted(b.dataset.go));
}
