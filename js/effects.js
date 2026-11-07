/* RE:SET – Hiệu ứng khi cuộn:
   reveal (hiện dần khi vào màn hình), parallax, thanh tiến trình đọc, header đổ bóng,
   menu tự đánh dấu mục đang xem, nút lên đầu trang, đếm số kết quả, co giãn chiều cao mượt. */
(function(R){
"use strict";
const {$}=R;
const root=document.documentElement;
const motion=()=>!R.reduceMotion.matches;

/* ---------- reveal ----------
   [data-reveal] ẩn cho tới khi cuộn tới. Delay: lấy --d nếu đã đặt (nhóm stagger),
   nếu không thì các phần tử vào màn hình cùng lúc sẽ hiện lần lượt theo thứ tự trên→dưới, trái→phải. */
let io=null;
const watched=new Set();
function show(el,d){
  watched.delete(el);
  el.style.setProperty('--d',d+'ms');
  el.classList.add('in');
  /* xong hiệu ứng → trả phần tử về style gốc (để hover .lift… không bị transition chậm) */
  setTimeout(()=>{el.removeAttribute('data-reveal');el.classList.remove('in');el.style.removeProperty('--d')},d+1100);
}
function onReveal(entries){
  const hits=entries.filter(en=>en.isIntersecting||en.boundingClientRect.bottom<0)
    .sort((a,b)=>(a.boundingClientRect.top-b.boundingClientRect.top)||(a.boundingClientRect.left-b.boundingClientRect.left));
  let n=0;
  hits.forEach(en=>{
    const el=en.target;io.unobserve(el);
    const own=parseFloat(el.style.getPropertyValue('--d'));
    show(el,en.boundingClientRect.bottom<0?0:!isNaN(own)?own:Math.min(n++,8)*75);
  });
}
function initReveal(){
  /* nhóm: các con hiện lần lượt */
  document.querySelectorAll('[data-reveal-stagger]').forEach(g=>{
    const step=+g.dataset.revealStagger||90, base=+(g.dataset.revealDelay||0);
    [...g.children].forEach((c,i)=>{if(!c.hasAttribute('data-reveal'))c.setAttribute('data-reveal',g.dataset.revealType||'');c.style.setProperty('--d',(base+i*step)+'ms')});
  });
  const els=document.querySelectorAll('[data-reveal]');
  if(!motion()||!('IntersectionObserver' in window)){els.forEach(el=>el.removeAttribute('data-reveal'));return}
  io=new IntersectionObserver(onReveal,{rootMargin:'0px 0px -8% 0px',threshold:0});
  els.forEach(el=>{watched.add(el);io.observe(el)});
}

/* Nội dung do JS vẽ lại (cẩm nang, bài viết, minigame): chỉ ẩn phần còn nằm DƯỚI màn hình,
   phần đang nhìn thấy giữ nguyên → bấm nút không làm nội dung nháy lại. */
function reveal(container,selector,type){
  if(!io||!container)return;
  watched.forEach(el=>{if(!el.isConnected){io.unobserve(el);watched.delete(el)}});
  const limit=window.innerHeight*.92;
  container.querySelectorAll(selector).forEach(el=>{
    if(el.hasAttribute('data-reveal')||el.getBoundingClientRect().top<limit)return;
    el.classList.remove('unlock');el.style.animationDelay='';
    el.setAttribute('data-reveal',type||'');
    watched.add(el);io.observe(el);
  });
}

/* ---------- đám mây từ khóa: từng chữ hiện dần ---------- */
function initCloud(){
  const cloud=$('#cloud');if(!cloud||!motion())return;
  const words=[...cloud.querySelectorAll('text')];
  words.forEach((w,i)=>w.style.transitionDelay=(350+i*45)+'ms');
  cloud.classList.add('cloud-hide');
  requestAnimationFrame(()=>requestAnimationFrame(()=>cloud.classList.remove('cloud-hide')));
  setTimeout(()=>words.forEach(w=>w.style.transitionDelay=''),350+words.length*45+800);
}

/* ---------- vòng lặp cuộn: progress, header, nav, parallax, to-top ---------- */
const header=$('header.top');
const bar=$('#scroll-progress');
const toTop=$('#to-top');
const ring=toTop&&toTop.querySelector('.ring-fg');
const sections=['minigame','hanhtrinh','refocus','renews','about'].map(id=>document.getElementById(id));
const navLinks=[...document.querySelectorAll('nav.main a, nav.mob a')];
const ink=$('#nav-ink');
const par=[...document.querySelectorAll('[data-parallax]')];
let active=null, ticking=false;

function moveInk(){
  const a=active&&document.querySelector(`nav.main a[href="#${active}"]`);
  if(!ink)return;
  if(!a||!a.offsetParent){ink.style.opacity=0;return}
  ink.style.opacity=1;
  ink.style.width=a.offsetWidth-20+'px';
  ink.style.transform=`translateX(${a.offsetLeft+10}px)`;
}
function update(){
  ticking=false;
  const y=window.scrollY, max=Math.max(1,root.scrollHeight-window.innerHeight), p=Math.min(1,y/max);
  if(bar)bar.style.transform=`scaleX(${p})`;
  if(header)header.classList.toggle('scrolled',y>8);
  if(toTop){toTop.classList.toggle('show',y>window.innerHeight*.8);if(ring)ring.style.strokeDashoffset=1-p}

  /* mục đang xem: section cuối cùng có đỉnh đã qua 35% màn hình */
  const line=window.innerHeight*.35;let cur=null;
  sections.forEach(s=>{if(s&&s.offsetParent&&s.getBoundingClientRect().top<=line)cur=s.id});
  if(y>=max-2)cur='about';
  if(cur!==active){
    active=cur;
    navLinks.forEach(a=>{if(a.getAttribute('href')==='#'+cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    moveInk();
  }

  if(motion())par.forEach(el=>{
    const host=el.closest('section,footer')||el.parentElement, r=host.getBoundingClientRect();
    if(r.bottom<0||r.top>window.innerHeight)return;
    const off=r.top*(+el.dataset.parallax);
    el.style.translate=`0 ${off.toFixed(1)}px`;
  });
}
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update)}}

/* ---------- co giãn chiều cao mượt khi nội dung đổi (đổi màn trong minigame) ---------- */
function morphHeight(el,from){
  if(!motion()||!el.animate)return;
  const to=el.offsetHeight;if(Math.abs(to-from)<4)return;
  el.style.overflow='hidden';
  const a=el.animate([{height:from+'px'},{height:to+'px'}],{duration:480,easing:'cubic-bezier(.2,.8,.2,1)'});
  const end=()=>{el.style.overflow=''};a.onfinish=end;a.oncancel=end;
}

/* ---------- đếm số từ 0 ---------- */
function countUp(nodes){
  if(!motion())return;
  nodes.forEach((n,i)=>{
    const end=parseInt(n.textContent,10);if(!(end>0))return;
    const dur=700+end*40, t0=performance.now()+i*120;
    n.textContent='0';
    const tick=t=>{const p=Math.max(0,Math.min(1,(t-t0)/dur));n.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  });
}

function init(){
  root.classList.toggle('motion',motion());
  initReveal();initCloud();
  if(toTop)toTop.addEventListener('click',()=>{R.smooth.to(0);if(history.replaceState)history.replaceState(null,'',location.pathname+location.search)});
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',()=>{moveInk();onScroll()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(moveInk);
  update();
}

R.fx={init,reveal,morphHeight,countUp,refresh:onScroll};
})(window.RESET);
