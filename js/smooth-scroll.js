/* RE:SET – Cuộn mượt.
   - Chuột/touchpad: cuộn có quán tính (nội suy theo khung hình), vẫn dùng thanh cuộn gốc nên position:sticky hoạt động bình thường.
   - Link neo (#minigame, #refocus…): trượt có easing, trừ chiều cao header.
   - Tự nhường lại cho trình duyệt khi: bật "giảm chuyển động", giữ Ctrl (zoom), cuộn bên trong vùng cuộn con (textarea, tab ngang), kéo thanh cuộn hay dùng bàn phím. */
(function(R){
"use strict";
const root=document.documentElement;
const enabled=()=>CONFIG.smoothScroll!==false&&!R.reduceMotion.matches;

let current=window.scrollY, target=current, lastSet=current, raf=0, tween=null, lastT=0;
const maxY=()=>Math.max(0,root.scrollHeight-window.innerHeight);
const clamp=y=>Math.min(maxY(),Math.max(0,y));
const easeInOut=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;

function frame(t){
  const dt=Math.min(64,lastT?t-lastT:16);lastT=t;
  if(tween){
    if(!tween.t0)tween.t0=t;
    const p=Math.min(1,(t-tween.t0)/tween.dur);
    /* đích có thể dịch chuyển khi layout thay đổi (vd. vừa đổi tab) → đọc lại mỗi khung */
    const to=clamp(tween.to());
    current=tween.from+(to-tween.from)*easeInOut(p);
    if(p>=1){current=to;tween=null;target=current}
  } else {
    current+=(target-current)*(1-Math.exp(-dt/95));
    if(Math.abs(target-current)<.4)current=target;
  }
  lastSet=current;
  window.scrollTo(0,current);
  if(tween||current!==target)raf=requestAnimationFrame(frame); else {raf=0;lastT=0}
}
function run(){if(!raf){lastT=0;raf=requestAnimationFrame(frame)}}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;tween=null;current=target=window.scrollY}

/* phần tử con có thể tự cuộn theo hướng này không? */
function nestedCanScroll(el,dy){
  for(;el&&el!==document.body&&el!==root;el=el.parentElement){
    if(el.nodeType!==1)continue;
    const oy=getComputedStyle(el).overflowY;
    if((oy==='auto'||oy==='scroll')&&el.scrollHeight>el.clientHeight+1){
      if(dy<0&&el.scrollTop>0)return true;
      if(dy>0&&el.scrollTop+el.clientHeight<el.scrollHeight-1)return true;
    }
  }
  return false;
}

function onWheel(e){
  if(!enabled()||e.ctrlKey||e.defaultPrevented)return;
  if(document.querySelector('dialog[open]'))return;   /* popup đang mở: để trình duyệt tự cuộn trong popup */
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  let dy=e.deltaY;
  if(e.deltaMode===1)dy*=40; else if(e.deltaMode===2)dy*=window.innerHeight;
  if(nestedCanScroll(e.target,dy))return;
  e.preventDefault();
  if(!raf||tween){tween=null;current=window.scrollY;target=current}
  target=clamp(target+dy);
  run();
}

/* người dùng cuộn bằng cách khác (bàn phím, kéo thanh cuộn, vuốt) → dừng hoạt ảnh, đồng bộ lại vị trí */
/* (khi đang trượt tới link neo thì bỏ qua: layout đổi → trình duyệt tự bù scroll anchoring; chỉ huỷ khi người dùng tác động) */
function onScroll(){if(raf&&!tween&&Math.abs(window.scrollY-lastSet)>3)stop()}

function headerOffset(){const h=document.querySelector('header.top');return (h?h.offsetHeight:0)+12}
function yOf(el){return el.getBoundingClientRect().top+window.scrollY-headerOffset()}

/* trượt tới một vị trí / phần tử */
function to(dest,opts={}){
  const getY=typeof dest==='number'?()=>dest:()=>yOf(dest);
  if(!enabled()){window.scrollTo(0,clamp(getY()));return}
  const from=window.scrollY, dist=Math.abs(clamp(getY())-from);
  if(dist<2)return;
  tween={from,to:getY,t0:0,dur:opts.duration||Math.min(1400,Math.max(550,dist*.45))};
  current=from;run();
}

function onAnchor(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const id=a.getAttribute('href').slice(1);
  const el=id?document.getElementById(id):null;if(!el)return;
  e.preventDefault();
  /* chờ 1 khung để các render do cùng cú click (đổi tab cẩm nang…) xong rồi mới đo */
  requestAnimationFrame(()=>to(id==='top'?0:el));
  if(history.pushState&&location.hash!=='#'+id)history.pushState(null,'','#'+id);
  if(e.detail===0){el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}   /* bàn phím: chuyển focus theo */
}

function init(){
  window.addEventListener('wheel',onWheel,{passive:false});
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',()=>{target=clamp(target)});
  ['touchstart','keydown','mousedown'].forEach(t=>window.addEventListener(t,e=>{
    /* nhấn trong game (kéo thẻ) hay gõ phím → huỷ trượt đang chạy */
    if(raf&&!(t==='keydown'&&e.key==='Tab'))stop();
  },{passive:true}));
  document.addEventListener('click',onAnchor);
  root.classList.toggle('smooth-js',enabled());
}

R.smooth={init,to,toElement:el=>to(el),stop};
})(window.RESET);
