/* RE:SET – Thu thập dữ liệu: Google Analytics 4 (CONFIG.gaId) + Google Sheets qua Apps Script (CONFIG.sheetEndpoint).
   Lượt truy cập: thời gian xem từng phần (RE:FOCUS tách theo tab con). Minigame: người chơi, từng chặng, kết quả, cảm nhận. */
(function(R){
"use strict";
const {S,save}=R;
const {GB}=R.data;
const URL_=CONFIG.sheetEndpoint||'', GA=CONFIG.gaId||'';
const IDLE=120000;   /* không cuộn/chạm/gõ quá 2 phút thì ngừng tính giờ xem trang */
const STAGES=['Tab nào đang mở?','Tab này thuộc về đâu?','Tab này xuất hiện ở đâu?','Tab này đã mở bao lâu?','Ảnh hưởng đến đâu?'];
const T={};

/* ---------- gửi dữ liệu ---------- */
if(GA){
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',GA);
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA);document.head.appendChild(s);
}
const ga=(name,params)=>{if(GA)gtag('event',name,params||{})};

/* Apps Script không trả header CORS cho preflight → gửi text/plain, không đọc phản hồi. cb(ok) chỉ báo lỗi mạng. */
function send(items,cb){
  if(!URL_){if(cb)cb(true);return}
  const body=JSON.stringify({items});
  if(!cb&&navigator.sendBeacon){try{if(navigator.sendBeacon(URL_,new Blob([body],{type:'text/plain;charset=utf-8'})))return}catch(e){}}
  fetch(URL_,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body})
    .then(()=>{if(cb)cb(true)},()=>{if(cb)cb(false)});
}

/* ---------- định danh ẩn danh ---------- */
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
function keep(area,key,make){try{const st=window[area];let v=st.getItem(key);if(v===null){v=make();st.setItem(key,v)}return v}catch(e){return make()}}
let isNew=false;
const visitorId=keep('localStorage','reset-visitor',uid);
const visitId=keep('sessionStorage','reset-visit',()=>{isNew=true;return uid()});
const visitNo=+keep('localStorage','reset-visits',()=>'0')+(isNew?1:0);
if(isNew)try{localStorage.setItem('reset-visits',visitNo)}catch(e){}
const t0=+keep('sessionStorage','reset-visit-t0',()=>String(Date.now()));
const src=keep('sessionStorage','reset-visit-src',()=>{
  const q=new URLSearchParams(location.search), u=q.get('utm_source');
  if(u)return u+(q.get('utm_medium')?' / '+q.get('utm_medium'):'');
  try{const h=document.referrer&&new URL(document.referrer).hostname;if(h&&h!==location.hostname)return h}catch(e){}
  return 'Trực tiếp';
});
const device=()=>matchMedia('(max-width: 720px)').matches?'Điện thoại':matchMedia('(pointer: coarse)').matches?'Máy tính bảng':'Máy tính';

/* ---------- thời gian xem từng phần ---------- */
const AREA={top:'Trang đầu',minigame:'Minigame',mxh:'Mạng xã hội nói gì',hanhtrinh:'Hành trình'};
GB.forEach(t=>{AREA['refocus:'+t.id]='RE:FOCUS – '+t.label});
AREA.renews='RE:NEWS';AREA.about='Về RE:SET';
const SECS=['top','minigame','mxh','hanhtrinh','refocus','renews','about'];
let sec={};try{sec=JSON.parse(sessionStorage.getItem('reset-visit-sec')||'{}')}catch(e){}
let cur=null, last=performance.now(), lastInput=Date.now(), lastSig='';

/* phần đang chiếm giữa màn hình; rơi vào khoảng trống giữa các khối thì giữ phần trước */
function areaNow(){
  const y=innerHeight/2;
  for(const id of SECS){const el=document.getElementById(id);if(!el)continue;const r=el.getBoundingClientRect();if(r.top<=y&&r.bottom>y)return id==='refocus'?'refocus:'+S.gb:id}
  return cur;
}
function tick(){
  const now=performance.now(), dt=Math.min(now-last,5000);last=now;
  if(document.hidden)return;
  const a=areaNow();cur=a;if(!a)return;
  if(!(a in sec)){sec[a]=0;ga('section_view',{section:AREA[a]})}
  if(Date.now()-lastInput<IDLE)sec[a]+=dt;
  /* thời gian chặng: chỉ tính khi minigame đang trên màn hình */
  if(S.play&&a==='minigame'&&S.step>=1&&S.step<=5)S.play.ms[S.step]=(S.play.ms[S.step]||0)+dt;
}
setInterval(tick,1000);
['scroll','wheel','pointerdown','pointermove','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{lastInput=Date.now()},{passive:true,capture:true}));

function flushVisit(){
  tick();save();
  try{sessionStorage.setItem('reset-visit-sec',JSON.stringify(sec))}catch(e){}
  const d={'Mã lượt truy cập':visitId,'Mã người xem':visitorId,'Lần truy cập thứ':visitNo,'Bắt đầu':t0,'Thiết bị':device(),'Nguồn truy cập':src};
  let total=0,n=0;
  for(const a in AREA){const s=Math.round((sec[a]||0)/1000);d[AREA[a]+' (giây)']=s;total+=s;if(s>=3)n++}
  d['Số phần đã xem']=n;d['Tổng thời gian (giây)']=total;
  const sig=JSON.stringify(d);if(sig===lastSig)return;lastSig=sig;
  send([{type:'visit',data:d}]);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushVisit()});
addEventListener('pagehide',flushVisit);

/* ---------- minigame ---------- */
const P=()=>S.player;
const heard=()=>P().src==='Khác'?'Khác: '+P().other.trim():P().src;

/* gọi sau khi form người chơi hợp lệ: mở một lượt chơi mới */
T.start=function(){
  const p=S.play={id:uid(),ms:{},in:{},done:{}};
  send([{type:'player',data:{'Mã lượt chơi':p.id,'Mã người xem':visitorId,'Thời gian đăng ký':Date.now(),'Họ tên':P().name.trim(),'Tuổi':+P().age,'Email':P().email.trim(),
    'Biết dự án qua':heard(),'Thiết bị':device(),'Số chặng đã qua':0,'Hoàn thành':'Chưa'}}]);
  ga('game_start',{heard_from:P().src});
};

/* game gọi mỗi khi đổi màn (from = null ở lần vẽ đầu). Đi tiếp từ chặng 1–5 = qua chặng. */
T.gameStep=function(from,to){
  const p=S.play;if(!p)return;
  if(to>=1&&to<=5&&!p.in[to])p.in[to]=Date.now();
  if(!(from>=1&&from<=5&&to>from))return;
  const sm=R.game.summary(from), secs=Math.round((p.ms[from]||0)/1000);
  p.done[from]=1;
  const count=Object.keys(p.done).length;
  const items=[{type:'stage',data:{'Mã lượt chơi':p.id,'Họ tên':P().name.trim(),'Chặng':from,'Tên chặng':STAGES[from-1],'Vào chặng lúc':p.in[from]||'','Qua chặng lúc':Date.now(),
      'Thời gian chơi (giây)':secs,'Lựa chọn':sm.choices,'Kết quả chặng':sm.outcome}},
    {type:'player',data:{'Mã lượt chơi':p.id,'Số chặng đã qua':count}}];
  ga('game_stage_complete',{stage:from,seconds:secs});
  if(to===6){
    const r=R.game.summary(6), total=Math.round(Object.keys(p.ms).reduce((a,k)=>a+p.ms[k],0)/1000);
    items.push({type:'result',data:{'Mã lượt chơi':p.id,'Họ tên':P().name.trim(),'Tuổi':+P().age,'Biết dự án qua':heard(),'Hoàn thành lúc':Date.now(),'Kết thúc ở':r.ended,
      'Số chặng đã chơi':count,'Tổng thời gian (giây)':total,'Thẻ đã chọn':r.picked,'Thẻ đi hết hành trình':r.final,'Mức độ ảnh hưởng':r.level}},
      {type:'player',data:{'Mã lượt chơi':p.id,'Hoàn thành':'Có'}});
    ga('game_complete',{ended_at:r.endedAt,level:S.level||''});
  }
  send(items);
};

T.feedback=function(text,cb){
  if(!S.play)return cb(false);
  send([{type:'result',data:{'Mã lượt chơi':S.play.id,'Cảm nhận':text}}],ok=>{if(ok)ga('feedback_sent');cb(ok)});
};

R.track=T;
})(window.RESET);
