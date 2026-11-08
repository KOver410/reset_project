/* RE:SET – Lộ trình: vẽ con đường chữ S qua tâm ảnh của từng chặng, tô đỏ theo cuộn, chặng đã qua sáng lên (.on);
   nút [data-dialog="id"] mở popup <dialog>, [data-close] / bấm nền mờ / Esc để đóng. */
(function(){
"use strict";
const rd=document.querySelector('.rd');if(!rd)return;
const svg=rd.querySelector('.rd-road'), paths=[...svg.querySelectorAll('path')], fill=svg.querySelector('.rd-fill');
const stages=[...rd.querySelectorAll('.rd-stage')], visuals=stages.map(s=>s.querySelector('.rd-visual'));
const MARK=0.55;   /* chặng sáng khi tâm ảnh đi qua 55% chiều cao màn hình */
let len=0, samples=[];

/* tâm ảnh tính bằng offset* (không bị transform của hiệu ứng reveal làm lệch); .rd và .rd-stage đều position:relative */
const anchor=i=>{const s=stages[i],v=visuals[i];return {x:s.offsetLeft+v.offsetLeft+v.offsetWidth/2,y:s.offsetTop+v.offsetTop+v.offsetHeight/2}};

function layout(){
  const P=stages.map((_,i)=>anchor(i));
  let d=`M${P[0].x} ${Math.max(0,P[0].y-140)} L${P[0].x} ${P[0].y}`;
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],k=(b.y-a.y)*.55;d+=` C${a.x} ${a.y+k} ${b.x} ${b.y-k} ${b.x} ${b.y}`}
  const z=P[P.length-1];d+=` L${z.x} ${Math.min(rd.offsetHeight,z.y+120)}`;
  paths.forEach(p=>p.setAttribute('d',d));
  len=fill.getTotalLength();
  fill.style.strokeDasharray=len;
  samples=[];for(let i=0;i<=120;i++){const l=len*i/120;samples.push([l,fill.getPointAtLength(l).y])}
}
let queued=false;
function update(){
  queued=false;if(!len)return;
  const mark=innerHeight*MARK-rd.getBoundingClientRect().top;   /* vạch mốc, toạ độ trong .rd */
  let l=0;for(const [sl,sy] of samples){if(sy<=mark)l=sl;else break}
  fill.style.strokeDashoffset=len-l;
  stages.forEach((s,i)=>s.classList.toggle('on',anchor(i).y<=mark));
}
const req=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
const relayout=()=>{layout();req()};
addEventListener('scroll',req,{passive:true});
addEventListener('resize',relayout);
if(window.ResizeObserver)new ResizeObserver(relayout).observe(rd);   /* ảnh tải xong làm đổi chiều cao */
relayout();

/* ---------- popup ---------- */
document.addEventListener('click',e=>{
  const open=e.target.closest('[data-dialog]');
  if(open){const dl=document.getElementById(open.dataset.dialog);if(dl&&!dl.open){dl.showModal();dl.scrollTop=0;if(typeof gtag==='function')gtag('event','journey_open',{item:dl.id})}return}
  const dl=e.target.closest('dialog.rd-dlg');if(!dl)return;
  if(e.target.closest('[data-close]')||e.target===dl)dl.close();   /* e.target===dialog: bấm vào nền mờ ngoài khung */
});
})();
