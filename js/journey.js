/* RE:SET – Hành trình: đường nối chạy từ mốc đầu tới mốc cuối, tô đỏ dần theo cuộn; mốc đã đi qua sáng lên (.on). */
(function(){
"use strict";
const tl=document.querySelector('.tl');if(!tl)return;
const line=tl.querySelector('.tl-line'), items=[...tl.querySelectorAll('.tl-item')], dots=items.map(i=>i.querySelector('.tl-dot'));
const MARK=0.55;   /* mốc sáng khi chấm đi qua 55% chiều cao màn hình */

const mid=el=>{const b=el.getBoundingClientRect();return b.top+b.height/2};
/* đo bằng offsetTop (không bị transform của hiệu ứng reveal làm lệch); .tl-item và .tl đều position:relative */
const center=i=>items[i].offsetTop+dots[i].offsetTop+dots[i].offsetHeight/2;
function layout(){
  const a=center(0), z=center(dots.length-1);
  line.style.top=a+'px';line.style.bottom='auto';line.style.height=Math.max(0,z-a)+'px';
}
let queued=false;
function update(){
  queued=false;
  const mark=innerHeight*MARK, r=line.getBoundingClientRect();
  tl.style.setProperty('--fill',r.height?Math.max(0,Math.min(1,(mark-r.top)/r.height)).toFixed(4):0);
  dots.forEach((d,i)=>items[i].classList.toggle('on',mid(d)<=mark));
}
const req=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
const relayout=()=>{layout();req()};

addEventListener('scroll',req,{passive:true});
addEventListener('resize',relayout);
if(window.ResizeObserver)new ResizeObserver(relayout).observe(tl);   /* ảnh tải xong làm đổi chiều cao */
relayout();
})();
