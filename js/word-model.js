// Next-word model (bigram counts)
const text="a model learns from data . a model predicts the next word . a good problem needs a clear idea . a good algorithm solves the problem fast . the algorithm explores the graph step by step . the model learns the pattern in the data . mathematics explains why the algorithm works . mathematics explains how the model learns .".split(" ");
const table={};
text.forEach((w,i)=>{const n=text[i+1];if(n){table[w]=table[w]||{};table[w][n]=(table[w][n]||0)+1}});
let words,gen;
function options(){const t=table[words[words.length-1]]||table["."],sum=Object.values(t).reduce((a,b)=>a+b);return Object.entries(t).map(([w,n])=>[w,n/sum]).sort((a,b)=>b[1]-a[1]).slice(0,4)}
function show(focus){
  $("#said").textContent=words.join(" ").replaceAll(" .",".");
  $("#next").replaceChildren(...options().map(([w,p])=>{const b=document.createElement("button");b.textContent=`${w==="."?"full stop":w} ${Math.round(p*100)}%`;b.onclick=()=>{stop();words.push(w);show(true)};return b}));
  if(focus)$("#next button").focus();
}
function stop(){clearInterval(gen);gen=null;$("#auto").textContent="Generate"}
function reset(){stop();words=["a"];show()}
$("#auto").onclick=()=>{
  if(gen)return stop();
  let n=0;$("#auto").textContent="Stop";
  gen=setInterval(()=>{const o=options();let r=Math.random()*o.reduce((a,x)=>a+x[1],0);const pick=o.find(x=>(r-=x[1])<=0)||o[0];words.push(pick[0]);show();if(pick[0]==="."||++n>14)stop()},250);
};
$("#reset").onclick=reset;
