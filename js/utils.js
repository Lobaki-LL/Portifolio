const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const point=(c,e)=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
