// Breadth-first search
const c=$("#grid"),g=c.getContext("2d"),W=14,H=9;
let S=60;
const walls=new Set([17,31,45,59,21,22,23,37,65,79,93,107,81,82,54,55,100,114]);
const from=56;let to=40,dist,parent,max,t0,raf;
function fit(){
  const width=c.clientWidth,d=Math.min(devicePixelRatio||1,2);if(!width)return;
  S=width/W;c.width=Math.round(width*d);c.height=Math.round(S*H*d);g.setTransform(d,0,0,d,0,0);
}
function search(){
  dist={[from]:0};parent={};const q=[from];
  for(let i=0;i<q.length;i++){const u=q[i],x=u%W;
    for(const v of [x<W-1?u+1:-1,x>0?u-1:-1,u+W,u-W])
      if(v>=0&&v<W*H&&!walls.has(v)&&!(v in dist)){dist[v]=dist[u]+1;parent[v]=u;q.push(v)}}
  max=dist[q[q.length-1]];t0=performance.now();cancelAnimationFrame(raf);draw(t0);
  $("#gridStatus").textContent=to in dist?`Path length ${dist[to]}.`:"Target is unreachable.";
}
function draw(now){
  const step=calm?Infinity:(now-t0)/70;
  g.clearRect(0,0,S*W,S*H);g.textAlign="center";g.textBaseline="middle";g.font=`${Math.max(11,Math.round(S*.32))}px ui-monospace,monospace`;
  for(let i=0;i<W*H;i++){
    const x=i%W*S,y=(i/W|0)*S;
    g.strokeStyle="#24262a";g.strokeRect(x+.5,y+.5,S-1,S-1);
    if(walls.has(i)){g.fillStyle="#2c2e33";g.fillRect(x+4,y+4,S-8,S-8)}
    else if(dist[i]<=step){g.fillStyle=step-dist[i]<2?"#e9e6df":"#8a8d94";g.fillText(dist[i],x+S/2,y+S/2)}
  }
  if(step>max&&to in dist){
    g.beginPath();let u=to;
    while(u!==undefined){g.lineTo(u%W*S+S/2,(u/W|0)*S+S/2);u=parent[u]}
    g.strokeStyle="rgba(233,230,223,.55)";g.lineWidth=2;g.stroke();g.lineWidth=1;
  }
  for(const p of [from,to]){g.strokeStyle="#e9e6df";g.strokeRect(p%W*S+6,(p/W|0)*S+6,S-12,S-12)}
  if(step<=max+1)raf=requestAnimationFrame(draw);
}
function move(i){if(i!==from&&!walls.has(i)){to=i;search()}}
c.onclick=e=>{const [x,y]=point(c,e),cl=(v,n)=>Math.min(n-1,Math.max(0,Math.floor(v*n)));move(cl(y,H)*W+cl(x,W))};
c.onkeydown=e=>{
  const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-W,ArrowDown:W}[e.key];if(!step)return;
  e.preventDefault();
  if(step===-1&&to%W===0||step===1&&to%W===W-1)return;
  if(to+step>=0&&to+step<W*H)move(to+step);
};
addEventListener("resize",()=>{if(!$("#home").hidden){fit();search()}});
