// Fills in contact links and project cards from config.js
all("[data-link]").forEach(a=>{const u=LINKS[a.dataset.link];a.href=u||"#contact";if(u){a.target="_blank";a.rel="noopener"}else a.onclick=()=>$("#note").textContent="This link hasn’t been added yet."});
all("[data-project]").forEach(card=>{
  const d=PROJECTS[card.dataset.project],name=card.querySelector("h3").textContent;
  if(d.image){const i=new Image();i.src=d.image;i.alt=name+" screenshot";const box=card.querySelector(".preview");box.removeAttribute("aria-hidden");box.replaceChildren(i)}
  for(const [k,label] of [["code","Code"],["demo","Demo"]])if(d[k]){const a=document.createElement("a");a.href=d[k];a.target="_blank";a.rel="noopener";a.textContent=label;a.setAttribute("aria-label",`${name} ${label.toLowerCase()} (opens in a new tab)`);card.querySelector(".links").append(a)}
});
