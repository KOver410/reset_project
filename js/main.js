/* RE:SET – Khởi động: link cấu hình, menu điện thoại, xử lý click chung, render lần đầu. */
(function(R){
"use strict";
const {S,save,$}=R;

/* ---------- config links ---------- */
if(CONFIG.facebookUrl) $('#fb-link').href=CONFIG.facebookUrl; else $('#fb-link').removeAttribute('target');
if(CONFIG.tiktokUrl) $('#tt-link').href=CONFIG.tiktokUrl;

/* ---------- mobile menu ---------- */
const burger=$('#burger'), mob=$('#mobnav');
function setMenu(o){mob.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);$('#burger-ic').setAttribute('d',o?'M6 6l12 12M18 6L6 18':'M4 7h16M4 12h16M4 17h10')}
burger.onclick=()=>setMenu(!mob.classList.contains('open'));
mob.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

/* ---------- global click actions ---------- */
const G=R.game;
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a||a.disabled)return;
  const v=a.dataset.v;
  switch(a.dataset.act){
    case 'road': if(S.road!==+v){S.road=+v;G.render()} break;
    case 'start': G.begin(); break;
    case 'unreg': S.reg=false;G.render(); break;
    case 'flip': {const c=a.closest('.adv-flip'),o=c.classList.toggle('open');c.querySelector('.flip-face').setAttribute('aria-expanded',o);(o?c.querySelector('.flip-back'):c.querySelector('.flip-face')).focus({preventScroll:true})} break;
    case 'goto': S.step=+v;S.sel=null;G.render(); break;
    case 'next': G.next(); break;
    case 'back': G.back(); break;
    case 'restart': G.restart(); break;
    case 'place': if(S.sel)G.drop(S.sel.kind,S.sel.id,v); break;
    case 'peel': if(S.sel&&S.sel.kind==='note'){S.ctx[S.sel.id]={};S.sel=null;G.render()} break;
    case 'level': S.level=v;G.render(); break;
    case 'send': G.send(); break;
    case 'gb': S.gb=v;save();R.guide.render(); break;
    case 'brain': S.brain=S.brain===+v?-1:+v;save();R.guide.render(); break;
    case 'type': S.type=v;save();R.guide.render(); break;
    case 'myth': S.myth[v]=!S.myth[v];save();R.guide.render(); break;
    case 'prep': S.prep[v]=!S.prep[v];save();R.guide.render(); break;
    case 'news': S.news=v;save();R.news.render(); break;
  }
});

const onMq=e=>{R.mobile=e.matches;G.render()};
R.mq.addEventListener?R.mq.addEventListener('change',onMq):R.mq.addListener(onMq);

R.smooth.init(); R.fx.init();   /* bật observer trước để nội dung vẽ lần đầu cũng được reveal */
R.hero.render(); G.render(); R.guide.render(); R.news.render();
})(window.RESET);
