/* RE:SET – Lõi dùng chung: namespace window.RESET, tiện ích, trạng thái lưu localStorage. */
window.RESET=(function(){
"use strict";
const R={};
R.NAVY='#24307A'; R.RED='#C1272D';
R.$=s=>document.querySelector(s);
R.esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
R.names=a=>a.map(x=>x.label).join(', ');

R.mq=window.matchMedia('(max-width: 720px)');
R.mobile=R.mq.matches;
const mqlReduce=window.matchMedia('(prefers-reduced-motion: reduce)');
/* CONFIG.motion = "always" → bỏ qua cài đặt giảm chuyển động của hệ điều hành */
R.reduceMotion={get matches(){return CONFIG.motion!=='always'&&mqlReduce.matches}};

/* ---------- state ---------- */
const KEY='reset-state-v1';
R.S=Object.assign({
  word:'tuchandoan', step:0, maxStep:0, road:1,
  picked:{}, folder:{}, ctx:{}, dur:{}, imp:{}, level:null,
  sel:null, fb:'', sent:false,
  reg:false, player:{name:'',age:'',email:'',src:'',other:''}, play:null,
  gb:'tongquan', type:'inatt', myth:{}, brain:0, prep:{}, news:'all'
}, (()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v){delete v.sel;return v}}catch(e){}return {}})());
R.save=function(){try{const c=Object.assign({},R.S);delete c.sel;localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}};

return R;
})();
