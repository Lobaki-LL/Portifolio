// Typing intro, page switching and start-up
let timer;
function type(){clearInterval(timer);if(calm)return;let n=0;const t="Problem Solver",el=$("#typed");el.textContent="";timer=setInterval(()=>{el.textContent=t.slice(0,++n);if(n>=t.length)clearInterval(timer)},90)}
function route(){
  const pages=all("[data-page]");
  const id=pages.some(p=>"#"+p.dataset.page===location.hash)?location.hash.slice(1):"home";
  pages.forEach(p=>p.hidden=p.dataset.page!==id);
  all("nav a").forEach(a=>a.hash==="#"+id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  scrollTo(0,0);
  if(id!=="home"){clearInterval(timer);stop();cancelAnimationFrame(raf)}
  if(id==="home"){type();fit();search()}
  if(route.moved){const t=$("#"+id).querySelector("h1,h2");t.tabIndex=-1;t.focus({preventScroll:true})}
  route.moved=true;
}
$(".skip").onclick=e=>{e.preventDefault();$("#main").focus()};
reset();addEventListener("hashchange",route);route();
