/* RE:SET – Minigame "Mở khóa hệ thống": render 5 màn + kéo thả (pointer events). */
(function(R){
"use strict";
const {S,save,$,esc,names,RED}=R;
const {SYMS,FOLDERS,FOLDER_SUB,STK,ENV,DUR,IMPACT,LEVELS,ROAD,ICONS}=R.data;

/* ----- hằng số giao diện ----- */
const ROT=[-2.5,1.8,-1.2,2.4,-2,1.4,2.2,-1.6];
const EAR=['#BFD3EE','#F6C6BF','#F5DC85','#BFD3EE','#F5DC85','#F6C6BF','#BFD3EE','#F6C6BF'];
const YARN=['#E89B92','#7FA2D6'];
const idx={};SYMS.forEach((x,i)=>idx[x.id]=i);
/* [width (0 = fill), height, corner cut, label size, inner padding] — desktop / phone boards */
const DIM_D={wall:[156,208,26,25,14],big:[0,236,24,22,13],mini:[96,128,18,16,9],row:[78,104,14,14,7]};
const DIM_M={wall:[88,118,16,15,7],big:[0,150,18,18,10],mini:[70,94,13,12.5,6],row:[62,84,12,12,5]};
const WALL_D={slot:276,top:40,strand:49,strandE:30,ghost:[47,156,208],cast:[54,144,196]};
const WALL_M={slot:162,top:30,strand:37,strandE:22,ghost:[35,88,118],cast:[40,80,108]};
const PROGRESS=['Sẵn sàng','Thử thách 1/5','Thử thách 2/5','Thử thách 3/5','Thử thách 4/5','Thử thách 5/5','Đã mở khóa'];
const TRASH_IC='<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#24307A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"></path></svg>';
const LOCK_IC='<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 7.5-2"></path></svg>';

/* derived */
function D(){
  const picked=SYMS.filter(x=>S.picked[x.id]);
  const envCount=id=>{const c=S.ctx[id]||{};return ENV.filter(k=>c[k]).length};
  const ctxAny=id=>{const c=S.ctx[id]||{};return Object.keys(c).some(k=>c[k])};
  const afterCtx=picked.filter(x=>envCount(x.id)>=2);
  const ctxDropped=picked.filter(x=>ctxAny(x.id)&&envCount(x.id)<2);
  const afterDur=afterCtx.filter(x=>S.dur[x.id]==='tren6');
  const durDropped=afterCtx.filter(x=>S.dur[x.id]&&S.dur[x.id]!=='tren6');
  return {picked,envCount,ctxAny,afterCtx,ctxDropped,afterDur,durDropped};
}
const endOf=d=>d.afterCtx.length===0?'ctx':d.afterDur.length===0?'dur':'full';
const lbl=(arr,id)=>{const x=arr.find(x=>x.id===id);return x?x.label:''};

/* tóm tắt lựa chọn từng chặng (1–5) hoặc kết quả (6) để gửi lên Google Sheet */
function summary(n){
  const d=D(), list=a=>a.length?names(a):'không có';
  if(n===1) return {choices:list(d.picked),outcome:d.picked.length+' thẻ vào folder'};
  if(n===2) return {choices:d.picked.map(x=>x.label+' → '+(S.folder[x.id]||'?')).join('; '),outcome:''};
  if(n===3) return {choices:d.picked.map(x=>{const c=S.ctx[x.id]||{};return x.label+': '+(c.khongnho?'Không nhớ rõ':STK.filter(k=>c[k.id]).map(k=>k.label).join(' + ')||'?')}).join('; '),
    outcome:'Đi tiếp: '+list(d.afterCtx)+' | Hòm thư: '+list(d.ctxDropped)};
  if(n===4) return {choices:d.afterCtx.map(x=>x.label+': '+(lbl(DUR,S.dur[x.id])||'?')).join('; '),outcome:'Đi tiếp: '+list(d.afterDur)+' | Hòm thư: '+list(d.durDropped)};
  if(n===5) return {choices:d.afterDur.map(x=>x.label+' → '+(S.imp[x.id]||'?')).join('; '),outcome:'Mức độ: '+lbl(LEVELS,S.level)};
  const e=endOf(d);
  return {endedAt:e,ended:{ctx:'Hòm thư ở chặng 3 (bối cảnh)',dur:'Hòm thư ở chặng 4 (thời gian)',full:'Đi hết 5 chặng'}[e],
    picked:list(d.picked),final:e==='full'?list(d.afterDur):'không có',level:e==='full'?lbl(LEVELS,S.level):''};
}

function note(sym,size,o={}){
  const i=idx[sym.id], Dm=(R.mobile?DIM_M:DIM_D)[size];
  const sel=!!(S.sel&&S.sel.kind==='note'&&S.sel.id===sym.id);
  const st=`--w:${Dm[0]?Dm[0]+'px':'100%'};--h:${Dm[1]}px;--c:${Dm[2]}px;--fs:${Dm[3]}px;--p:${Dm[4]}px;--ear:${EAR[i]};--rot:${size==='wall'?0:ROT[i]/2}deg;`+
    (size==='row'?'--nfs:9px;':'')+(R.mobile?'--dot:6px;--nfs:9px;--bigtop:28px;':'');
  const n=(i+1<10?'0':'')+(i+1);
  return `<button type="button" class="note pop n-${size}${sel?' sel':''}${o.ring?' '+o.ring:''}" data-drag="note" data-id="${sym.id}"${o.zone?` data-zone="${o.zone}"`:''} aria-pressed="${sel}" style="${st}">`+
    `<span class="n-edge" aria-hidden="true"></span><span class="n-face" aria-hidden="true"></span><span class="n-ear" aria-hidden="true"></span>`+
    (size==='wall'?'<span class="n-hole" aria-hidden="true"></span>':'')+
    `<span class="n-top" aria-hidden="true"><i></i><i></i><span class="n-num">${n}</span></span><span class="n-label">${esc(sym.label)}</span>`+
    (o.tags?`<span class="n-tags">${o.tags}</span>`:'')+(o.stamp?`<span class="n-stamp${o.stampDrop?' drop':''}">${o.stamp}</span>`:'')+`</button>`;
}

function renderGame(){
  const d=D(), s=S, body=$('#game-body'), game=$('#game');
  $('#progress').textContent=PROGRESS[s.step];
  game.dataset.carry=s.sel?s.sel.kind:'';
  let h='';
  const endedAt=endOf(d);

  /* yarn progress */
  if(s.step>=1){
    const KNOT=[6,28,50,72,94], KL=['Tab','Thư mục','Bối cảnh','Thời gian','Ảnh hưởng'];
    const reachedIdx=s.step===6?s.maxStep:s.step;
    const clip=(s.step===6&&endedAt==='full')?0:100-KNOT[Math.max(1,Math.min(reachedIdx,5))-1];
    const path='M60 40 C 170 -5, 170 85, 280 40 S 390 -5, 500 40 S 610 85, 720 40 S 830 -5, 940 40';
    h+=`<div class="yarnbar"><svg aria-hidden="true" viewBox="0 0 1000 80" fill="none" stroke-linecap="round"><path d="${path}" stroke="#BFD3EE" stroke-width="7"></path></svg>`+
      `<svg class="yarn-top" aria-hidden="true" viewBox="0 0 1000 80" fill="none" stroke-linecap="round" style="clip-path:inset(0 ${clip}% 0 0)"><path d="${path}" stroke="#C1272D" stroke-width="7"></path></svg>`+
      KNOT.map((left,i)=>{const n=i+1,reached=n<=s.maxStep,cur=n===s.step;
        return `<div class="knot" style="left:${left}%"><button type="button" data-act="goto" data-v="${n}" class="${reached?'reached':''}${cur?' current':''}" ${(!reached||cur)?'disabled':''} aria-label="Thử thách ${n}: ${KL[i]}">${n}</button><span>${KL[i]}</span></div>`}).join('')+`</div>`;
  }

  if(s.step===0) h+=s.reg?reg():intro();
  else if(s.step===1) h+=step1(d);
  else if(s.step===3) h+=step3(d);
  else if(s.step===2||s.step===4||s.step===5) h+=zoneStep(d);
  else h+=result(d,endedAt);

  if(s.step>=1&&s.step<=5){
    const nx=nextInfo(d);
    h+=`<div class="navrow"><button type="button" class="btn-back" data-act="back">Quay lại</button><div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;justify-content:flex-end"><span style="font-size:14px;color:var(--muted)">${nx.hint}</span><button type="button" class="btn-next lift" data-act="next" ${nx.ok?'':'disabled'}>${nx.label}</button></div></div>`;
  }
  const stepChanged=lastStep!==null&&lastStep!==s.step;
  const h0=stepChanged?body.offsetHeight:0;
  body.innerHTML=h;
  R.fx.reveal(body,'.road-cell,.preview,.g-title,.g-intro,.hangslot,.hand-wrap,.tray,.zone,.stkbar,.mailbox,.stat,blockquote,.navrow','scale');
  if(stepChanged)R.fx.morphHeight(body,h0);
  if(s.step===6&&lastStep!==6)R.fx.countUp(body.querySelectorAll('.stat b'));
  if(lastStep!==s.step)R.track.gameStep(lastStep,s.step);
  lastStep=s.step;
  const form=$('#reg'); if(form)bindReg(form);
  const fb=$('#feedback'); if(fb){fb.value=s.fb;fb.oninput=e=>{S.fb=e.target.value;S.sent=false;save();const b=$('#send');if(b)b.disabled=!S.fb.trim();const m=$('#sent-msg');if(m)m.hidden=true}}
  save();
}
let lastStep=null;

function intro(){
  const rSel=S.road||1, rs=ROAD[rSel-1];
  let nodes='';
  ROAD.forEach((n,i)=>{
    const num=i+1,last=num===6,first=num===1,on=num===rSel;
    let size,bx,by,lx,ly,lab;
    if(R.mobile){const left=i%2===0;size=last?66:60;const cy=62+i*124,cx=left?'13.9%':'86.1%';bx=`calc(${cx} - ${size/2}px)`;by=cy-size/2;lx=`calc(${cx} + ${size/2-16}px)`;ly=cy-size/2-6;
      lab=`position:absolute;top:${cy-30}px;`+(left?'left:calc(13.9% + 42px);right:4px;text-align:left':'right:calc(13.9% + 42px);left:4px;text-align:right');}
    else{const top=i%2===0;size=last?84:76;const cy=top?140:230;bx=`calc(50% - ${size/2}px)`;by=cy-size/2;lx=`calc(50% + ${size/2-16}px)`;ly=cy-size/2-6;
      lab='position:absolute;left:6px;right:6px;text-align:center;'+(top?`top:0;height:${cy-size/2-12}px;display:flex;flex-direction:column;justify-content:flex-end`:`top:${cy+size/2+12}px`);}
    const tag=last?'ĐÍCH':first?'MÀN 1 · BẮT ĐẦU':'MÀN '+num;
    const ic=`<svg width="${R.mobile?28:34}" height="${R.mobile?28:34}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[i]}</svg>`;
    const inner=`<div style="${lab}"><span class="road-tag${first||last?' hl':''}">${tag}</span><span class="road-t" style="${R.mobile?'font-size:18px':''}">${n.t}</span><span class="road-d">${n.d}</span></div>`+
      `<button type="button" class="road-badge${first?' first pulse':''}${last?' last':''}" data-act="road" data-v="${num}" aria-pressed="${on}" aria-label="${last?'Đích: ':'Màn '+num+': '}${n.t}" style="left:${bx};top:${by}px;width:${size}px;height:${size}px">${ic}</button>`+
      ((first||last)?'':`<span class="road-lock" aria-hidden="true" style="left:${lx};top:${ly}px"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FCF9E3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg></span>`);
    nodes+=R.mobile?inner:`<div class="road-cell">${inner}</div>`;
  });
  const road=R.mobile
    ?`<div class="road" style="height:744px;margin-top:14px"><svg viewBox="0 0 316 744" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M44 62 C 44 130, 272 118, 272 186 S 44 242, 44 310 S 272 366, 272 434 S 44 490, 44 558 S 272 614, 272 682" stroke="#BFD3EE" stroke-width="18" vector-effect="non-scaling-stroke"></path><path d="M44 62 C 44 130, 272 118, 272 186 S 44 242, 44 310 S 272 366, 272 434 S 44 490, 44 558 S 272 614, 272 682" stroke="#C1272D" stroke-width="3" stroke-dasharray="1 11" vector-effect="non-scaling-stroke"></path></svg>${nodes}</div>`
    :`<div class="road"><svg viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke-linecap="round"><path d="M100 140 C 200 140, 200 230, 300 230 S 400 140, 500 140 S 600 230, 700 230 S 800 140, 900 140 S 1000 230, 1100 230" stroke="#BFD3EE" stroke-width="22" vector-effect="non-scaling-stroke"></path><path d="M100 140 C 200 140, 200 230, 300 230 S 400 140, 500 140 S 600 230, 700 230 S 800 140, 900 140 S 1000 230, 1100 230" stroke="#C1272D" stroke-width="3" stroke-dasharray="1 12" vector-effect="non-scaling-stroke"></path></svg><div class="road-grid">${nodes}</div></div>`;
  return `<div class="unlock"><div style="min-width:0;max-width:64ch"><p style="margin:0;font-family:var(--f-head);font-weight:800;font-size:clamp(30px,3.4vw,40px);line-height:1.02;text-transform:uppercase;color:var(--navy)">5 màn chơi. 1 hệ thống chờ bạn mở khóa.</p>`+
    `<p style="margin:10px 0 0">Đi hết con đường để thấy chuyên gia nhìn vào một biểu hiện thế nào: nó xuất hiện ở đâu, kéo dài bao lâu, ảnh hưởng ra sao. Không có đúng sai, không chấm điểm. Bấm vào từng màn để xem trước.</p></div>`+
    road+
    `<div style="margin-top:8px"><div class="ftab">${rSel===6?'Đích':'Xem trước màn '+rSel}</div><div class="preview"><div style="flex:999 1 300px;min-width:0">`+
    `<p style="margin:0;font-family:var(--f-head);font-weight:800;font-size:${R.mobile?24:30}px;line-height:1.05;text-transform:uppercase;color:var(--navy)">${rs.t}</p>`+
    `<div style="margin-top:10px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px 24px"><div><p class="lbl-red">Bạn sẽ làm gì</p><p style="margin:4px 0 0;font-size:15px">${rs.doL}</p></div><div><p class="lbl-red">Bạn sẽ hiểu thêm</p><p style="margin:4px 0 0;font-size:15px">${rs.learn}</p></div></div></div>`+
    `<button type="button" class="btn btn-red lift" data-act="start" style="flex:1 1 200px;min-height:56px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l12 8-12 8z"></path></svg>Bắt đầu màn 1</button></div></div></div>`;
}

/* form người chơi trước màn 1 – mục * bắt buộc, kiểm tra bằng validation của trình duyệt */
function reg(){
  const p=S.player, v=k=>esc(p[k]||'');
  const src=CONFIG.sourceOptions.map(o=>`<label class="chip chip-radio"><input type="radio" name="src" value="${esc(o)}" required ${p.src===o?'checked':''}><span>${esc(o)}</span></label>`).join('');
  return `<div class="unlock"><h3 class="g-title">Trước khi bắt đầu</h3><p class="g-intro">Cho RE:SET biết một chút về bạn nhé. Mục có dấu <b style="color:var(--red)">*</b> là bắt buộc.</p>`+
    `<form id="reg" class="reg"><div class="reg-grid">`+
    `<label class="fld"><span>Họ và tên <b>*</b></span><input name="name" required maxlength="80" pattern=".*\\S.*" autocomplete="name" value="${v('name')}"></label>`+
    `<label class="fld"><span>Tuổi <b>*</b></span><input name="age" type="number" inputmode="numeric" min="6" max="99" required value="${v('age')}"></label>`+
    `<label class="fld fld-wide"><span>Email <i>(không bắt buộc)</i></span><input name="email" type="email" maxlength="120" autocomplete="email" value="${v('email')}"></label></div>`+
    `<fieldset class="fld-set"><legend>Bạn biết đến RE:SET qua đâu? <b>*</b></legend><div class="reg-src">${src}</div>`+
    `<input name="other" class="reg-other" aria-label="Nguồn khác" placeholder="Ghi rõ nguồn khác…" maxlength="120" value="${v('other')}" ${p.src==='Khác'?'required':'hidden'}></fieldset>`+
    `<label class="reg-ok"><input type="checkbox" name="ok" required><span>Mình đồng ý để RE:SET lưu các thông tin trên cùng kết quả chơi để phục vụ dự án. Thông tin không được chia sẻ cho bên thứ ba.</span></label>`+
    `<div class="navrow"><button type="button" class="btn-back" data-act="unreg">Quay lại</button><button type="submit" class="btn-next lift">Bắt đầu màn 1</button></div></form></div>`;
}
function bindReg(form){
  const other=form.elements.other;
  form.oninput=e=>{const t=e.target;if(t.name==='ok')return;
    S.player[t.name]=t.value;
    if(t.name==='src'){const on=t.value==='Khác';other.hidden=!on;other.required=on;if(on)other.focus()}
    save()};
  form.onsubmit=e=>{e.preventDefault();S.reg=false;R.track.start();goTo(1)};
}

function step1(d){
  const W=R.mobile?WALL_M:WALL_D;
  const slots=SYMS.map((x,i)=>{
    const empty=!!S.picked[x.id];
    const sway=`animation-duration:${(4.4+(i%4)*0.7).toFixed(1)}s;animation-delay:-${(i*0.9).toFixed(1)}s`;
    const strand=`<span class="strand" aria-hidden="true" style="height:${empty?W.strandE:W.strand}px;background:${YARN[i%2]}"></span>`;
    let inner;
    if(empty) inner=`<div class="sway sway-w" style="${sway}">${strand}</div><div class="ghost" style="top:${W.ghost[0]}px;margin-left:-${W.ghost[1]/2}px;width:${W.ghost[1]}px;height:${W.ghost[2]}px">đã gỡ</div>`;
    else inner=`<div class="sway sway-w" style="${sway}">${strand}<span class="cast" aria-hidden="true" style="top:${W.cast[0]}px;margin-left:-${W.cast[1]/2}px;width:${W.cast[1]}px;height:${W.cast[2]}px"></span><div class="tilt" style="position:absolute;top:${W.top}px;left:0;right:0">${note(x,'wall')}</div></div>`;
    return `<div class="hangslot" style="--slot:${W.slot}px"><span class="pin" aria-hidden="true"></span>${inner}</div>`;
  }).join('');
  const hand=d.picked.map(x=>note(x,'mini')).join('');
  return `<div class="unlock"><h3 class="g-title">Tab nào đang mở?</h3><p class="g-intro">Gỡ những tấm thẻ bạn từng trải qua khỏi tường và kéo vào folder của bạn. Bấm vào thẻ cũng được. Không giới hạn số lượng.</p>`+
    `<div class="s1"><div class="wall paper" data-zone="wall"><div class="wall-grid">${slots}</div></div>`+
    `<div class="hand-wrap" data-zone="hand"><div class="hand-tab">${R.mobile?'Folder':'Folder của bạn <span class="mono" style="font-size:12px;font-weight:700">'+d.picked.length+' thẻ</span>'}</div>`+
    `<div class="hand ring-note">${R.mobile?`<p class="mono" style="margin:0;width:100%;text-align:center;font-size:11px;font-weight:700;color:var(--red)">${d.picked.length} thẻ</p>`:''}${hand||`<p class="hint-mono">${R.mobile?'Kéo thẻ sang đây':'Kéo thẻ từ tường thả vào đây'}</p>`}</div></div></div></div>`;
}

function zoneStep(d){
  const zs=S.step;
  const assign=zs===2?S.folder:zs===4?S.dur:S.imp;
  const pool=zs===2?d.picked:zs===4?d.afterCtx:d.afterDur;
  const prefix=zs===2?'folder':zs===4?'clock':'impact';
  const ZDEF=zs===2?FOLDERS.map(f=>({v:f,label:f,desc:FOLDER_SUB[f]})):zs===4?DUR.map(x=>({v:x.id,label:x.label,sub:x.id==='tren6'?'đi tiếp':'vào hòm thư'})):IMPACT.map(x=>({v:x,label:x}));
  const canPlace=!!(S.sel&&S.sel.kind==='note');
  const T={2:['Tab này thuộc về đâu?','Kéo từng thẻ từ folder của bạn vào thư mục phù hợp nhất theo cảm nhận. Không có đáp án đúng hay sai.','Kéo thả thẻ vào thư mục, hoặc bấm thẻ rồi bấm tên thư mục.','Folder của bạn','Đã xếp hết thẻ vào thư mục.'],
    4:['Tab này đã mở bao lâu?','Đặt từng thẻ vào chiếc đồng hồ đúng với khoảng thời gian bạn có “dấu hiệu” đó. Chỉ thẻ trên 6 tháng đi tiếp.','Kéo thả thẻ vào đồng hồ, hoặc bấm thẻ rồi bấm tên đồng hồ.','Folder của bạn','Đã đặt hết thẻ vào đồng hồ.'],
    5:['Ảnh hưởng đến đâu?','Những “tín hiệu” còn lại ảnh hưởng nhiều nhất đến phần nào trong cuộc sống của bạn? Đặt mỗi thẻ vào một thư mục.','Kéo thả thẻ vào thư mục, hoặc bấm thẻ rồi bấm tên thư mục.','Trải nghiệm của bạn','Đã đặt hết thẻ.']}[zs];
  const tray=pool.filter(x=>!assign[x.id]);
  const trayCan=canPlace&&assign[S.sel.id];
  const zones=ZDEF.map(z=>{
    const zone=prefix+':'+z.v, inZ=pool.filter(x=>assign[x.id]===z.v), clock=prefix==='clock';
    return `<div class="zone" data-zone="${esc(zone)}"><button type="button" class="z-tab ${prefix}${canPlace?' can':''}${clock?' clock':''}" data-act="place" data-v="${esc(zone)}" ${canPlace?'':'disabled'} aria-label="Đặt thẻ đang cầm vào ${esc(z.label)}"><span>${esc(z.label)}${z.desc?`<i class="z-sub">${esc(z.desc)}</i>`:''}</span><span class="mono" style="font-size:12px">${inZ.length||''}</span></button>`+
      `<div class="z-body ring-note${clock?' clock':''}">`+
      (clock?`<div style="width:100%;display:flex;flex-direction:column;align-items:center;gap:2px"><svg width="84" height="84" viewBox="0 0 64 64" fill="none" stroke="#24307A" stroke-linecap="round" aria-hidden="true"><circle cx="32" cy="32" r="28" stroke-width="3.5"></circle><path d="M32 7v4M32 53v4M7 32h4M53 32h4M14.3 14.3l2.8 2.8M46.9 46.9l2.8 2.8M14.3 49.7l2.8-2.8M46.9 17.1l2.8-2.8" stroke-width="2.5"></path><path d="M32 32V15M32 32l11 7" stroke-width="3.5"></path></svg><span class="mono" style="font-size:11px;font-weight:700;color:${z.v==='tren6'?RED:'#3A447F'}">${z.sub}</span></div>`:'')+
      inZ.map(x=>note(x,'row')).join('')+(inZ.length?'':'<span class="z-empty">Thả thẻ vào đây</span>')+`</div></div>`;
  }).join('');
  let h=`<div class="unlock"><h3 class="g-title">${T[0]}</h3><p class="g-intro">${T[1]}</p><div class="zs">`+
    `<div class="tray" data-zone="tray"><div class="tray-head"><span style="font-family:var(--f-head);font-weight:800;font-size:20px;text-transform:uppercase;color:var(--red)">${T[3]}</span>`+
    (trayCan?`<button type="button" class="small-btn" data-act="place" data-v="tray">Trả thẻ về đây</button>`:'')+`</div>`+
    `<div class="tray-notes">${tray.map(x=>note(x,'mini')).join('')||`<p class="hint-mono" style="color:var(--muted)">${T[4]}</p>`}</div></div>`+
    `<div class="zones-col"><p class="mono" style="margin:0 0 12px;font-size:12px;color:var(--muted)">${T[2]}</p><div class="zones">${zones}</div></div></div>`;
  if(zs===4&&d.durDropped.length) h+=mailbox(d.durDropped,'Theo ICD-11, biểu hiện ADHD cần dai dẳng ít nhất 6 tháng và vượt đáng kể so với mức kỳ vọng ở độ tuổi. Thay đổi ngắn hạn thường gắn với hoàn cảnh: mùa thi, áp lực, thiếu ngủ.','WHO (2024), ICD-11 CDDR, tr. 146.');
  if(zs===5) h+=`<fieldset style="margin:22px 0 0;padding:0;border:0"><legend style="padding:0;margin-bottom:8px;font-family:var(--f-head);font-weight:700;font-size:24px;color:var(--navy)">Nhìn chung, ảnh hưởng nhiều đến mức nào?</legend><div style="display:flex;flex-wrap:wrap;gap:10px">`+
    LEVELS.map(l=>{const on=S.level===l.id;return `<button type="button" class="chip" data-act="level" data-v="${l.id}" aria-pressed="${on}" style="min-height:52px;text-align:left;${on&&l.id==='ro'?'background:var(--red);border-color:var(--red);color:#fff':''}">${l.label}</button>`}).join('')+`</div></fieldset>`;
  return h+`</div>`;
}
function mailbox(list,txt,cite){
  return `<div class="mailbox unlock"><div style="display:flex;align-items:center;gap:10px">${TRASH_IC}<p style="margin:0;font-weight:700;color:var(--navy);font-size:16px">Hòm thư: ${esc(names(list))}</p></div><p>${txt}</p><p class="cite">${cite}</p></div>`;
}

function step3(d){
  const selNote=S.sel&&S.sel.kind==='note'?SYMS.find(x=>x.id===S.sel.id):null;
  const selStk=S.sel&&S.sel.kind==='sticker'?STK.find(k=>k.id===S.sel.id):null;
  const stickers=STK.map((k,i)=>{const sel=!!selStk&&selStk.id===k.id;return `<button type="button" class="stk${sel?' sel':''}" data-drag="sticker" data-id="${k.id}" aria-pressed="${sel}" style="background:${k.bg};--rot:${[-2,1.5,-1,2][i]}deg">${k.label}</button>`}).join('');
  const notes=d.picked.map(x=>{
    const c=S.ctx[x.id]||{};
    const st=!d.ctxAny(x.id)?'pending':d.envCount(x.id)>=2?'pass':'drop';
    let tags=STK.filter(k=>c[k.id]).map((k,j)=>`<span class="n-tag pop" style="background:${k.bg};transform:rotate(${j%2?3:-3}deg)">${k.label}</span>`).join('');
    if(c.khongnho) tags+=`<span class="n-tag" style="background:#fff;border-style:dashed;border-color:#3A447F;transform:rotate(-3deg)">Không nhớ rõ</span>`;
    return note(x,'big',{zone:'note:'+x.id,ring:'ring-sticker',tags,stamp:st==='pass'?'ĐI TIẾP':st==='drop'?'HÒM THƯ':'',stampDrop:st==='drop'});
  }).join('');
  let h=`<div class="unlock"><h3 class="g-title">Tab này xuất hiện ở đâu?</h3><p class="g-intro" style="margin-bottom:6px;max-width:72ch">Dưới đây có 4 bối cảnh (gọi là nhãn dán) cụ thể trong cuộc sống hằng ngày của mỗi người. Những biểu hiện bạn đã chọn xuất hiện ở trong những bối cảnh nào, hãy kéo thả nhãn dán đó lên từng biểu hiện nhé. <strong>Một biểu hiện có từ 2 nhãn dán trở lên sẽ đi tiếp.</strong></p><p class="mono" style="margin:0 0 16px;font-size:12.5px;color:var(--muted)">Mẹo: có thể bấm nhãn dán rồi bấm vào thẻ. Không nhớ rõ thì kéo thẻ vào hòm thư.</p>`+
    `<div class="stkbar"><div style="display:flex;gap:10px;align-items:stretch"><div style="flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:8px 6px;align-content:flex-start">${stickers}</div>`+
    `<div class="trash ring-note" data-zone="trash"><button type="button" data-act="place" data-v="trash" ${selNote?'':'disabled'} aria-label="Bỏ thẻ đang chọn vào hòm thư">${TRASH_IC}<span style="font-size:11.5px;font-weight:700;line-height:1.2;text-align:center">Hòm thư</span></button></div></div>`+
    (selNote?`<div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px"><span>Đang cầm: <strong>${esc(selNote.label)}</strong></span><button type="button" class="small-btn" data-act="peel" style="border-color:var(--navy);color:var(--navy)">Bóc hết nhãn dán</button></div>`:'')+
    (selStk?`<p style="margin:10px 0 0;font-size:13px;color:var(--red-dk);font-weight:600">Bấm vào thẻ để dán nhãn “${selStk.label}”</p>`:'')+
    `</div><div class="notes3">${notes}</div>`;
  if(d.ctxDropped.length) h+=mailbox(d.ctxDropped,'Một biểu hiện chỉ xuất hiện ở một bối cảnh chưa đủ để xem là dấu hiệu ADHD. Theo ICD-11 của WHO, biểu hiện ADHD cần lan tỏa qua nhiều tình huống.','WHO (2024), ICD-11 CDDR, mục 6A05.');
  return h+`</div>`;
}

function result(d,endedAt){
  let t,b;
  if(endedAt==='ctx'){t='Mọi thẻ đã vào hòm thư ở bước bối cảnh';b='Những trải nghiệm bạn chọn chủ yếu xuất hiện ở một bối cảnh hoặc một tình huống cụ thể. Ai cũng có lúc xao nhãng hay quên; riêng điều đó chưa đủ để xem là dấu hiệu ADHD. Nếu vẫn băn khoăn, chuyên gia là người phù hợp để trò chuyện.'}
  else if(endedAt==='dur'){t='Mọi thẻ đã vào hòm thư ở bước thời gian';b='Một số trải nghiệm xuất hiện ở nhiều nơi nhưng chưa kéo dài trên 6 tháng. Thay đổi ngắn hạn thường gắn với hoàn cảnh như mùa thi, áp lực hay thiếu ngủ. Hãy tiếp tục quan sát, và tìm đến chuyên gia nếu khó khăn kéo dài.'}
  else if(S.level==='ro'){t='Những tín hiệu này đáng được lắng nghe kỹ hơn';b='Một số trải nghiệm kéo dài trên 6 tháng, xuất hiện ở nhiều bối cảnh và ảnh hưởng rõ rệt đến bạn. Điều này không có nghĩa là bạn có ADHD: thiếu ngủ, lo âu, trầm cảm cũng có biểu hiện tương tự, và chỉ chuyên gia mới đánh giá, chẩn đoán được. Trò chuyện với một chuyên gia là bước tiếp theo hợp lý.'}
  else{t='Bạn đã nhìn sâu hơn vào những tab của mình';b='Một số trải nghiệm đi đến cuối hành trình, nhưng mức ảnh hưởng bạn cảm nhận chưa rõ rệt. Theo ICD-11, mức ảnh hưởng đến học tập, công việc và các mối quan hệ là một phần quan trọng khi xem xét. Nếu vẫn thắc mắc, đừng ngại tìm đến chuyên gia.'}
  const finalCount=endedAt==='full'?d.afterDur.length:0, finalNames=endedAt==='full'&&d.afterDur.length?names(d.afterDur):'không có';
  return `<div class="unlock"><div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;color:var(--red)">${LOCK_IC}<h3 class="g-title" style="font-size:clamp(30px,4vw,40px)">${t}</h3></div>`+
    `<p style="margin:12px 0 0;max-width:70ch;font-size:17px">${b}</p>`+
    `<div class="stats"><div class="stat"><b>${d.picked.length}</b><span>thẻ bạn đã mở ở thử thách 1</span></div><div class="stat drop"><b>${d.ctxDropped.length}</b><span>thẻ vào hòm thư vì chỉ xuất hiện ở dưới 2 môi trường</span></div><div class="stat drop"><b>${d.durDropped.length}</b><span>thẻ vào hòm thư vì chưa kéo dài trên 6 tháng</span></div><div class="stat end"><b>${finalCount}</b><span>thẻ đi đến cuối hành trình: ${esc(finalNames)}</span></div></div>`+
    `<blockquote style="margin:28px 0 0;padding:22px 24px;border:3px dashed var(--red);border-radius:8px;background:var(--cream)"><p style="margin:0;font-family:var(--f-head);font-weight:700;font-size:clamp(24px,3vw,32px);line-height:1.15;color:var(--navy)">“Đừng vội tự gắn nhãn. Hãy nhìn vào bối cảnh, thời gian và mức độ ảnh hưởng để hiểu đúng hơn.”</p></blockquote>`+
    `<div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:24px"><div style="flex:1 1 320px;min-width:0;display:flex;flex-direction:column;gap:10px;align-items:flex-start">`+((CONFIG.hideSections||[]).indexOf('refocus')<0?`<p style="margin:0;font-weight:700;color:var(--navy)">Đi tiếp từ đây</p>`+
    `<a href="#refocus" data-act="gb" data-v="hotro" class="btn btn-navy lift" style="min-height:48px;padding:10px 18px;border-radius:12px">Khi nào nên gặp chuyên gia?</a>`+
    `<a href="#refocus" data-act="gb" data-v="hieulam" class="btn lift" style="min-height:48px;padding:10px 18px;border-radius:12px;background:#fff;color:var(--navy)">Giải mã những hiểu lầm phổ biến</a>`:'')+
    `<button type="button" data-act="restart" style="min-height:44px;padding:8px 4px;background:none;border:0;color:var(--navy);font-weight:600;text-decoration:underline;text-underline-offset:4px;cursor:pointer">Chơi lại từ đầu</button></div>`+
    `<div style="flex:1 1 360px;min-width:0"><label for="feedback" style="display:block;font-weight:700;color:var(--navy)">Nếu có thắc mắc hoặc muốn chia sẻ, hãy ghi cho RE:SET biết nhé</label><textarea id="feedback" rows="4" placeholder="Điều mình còn thắc mắc là…" style="margin-top:8px"></textarea>`+
    `<div style="margin-top:8px;display:flex;flex-wrap:wrap;align-items:center;gap:12px"><button type="button" id="send" class="btn btn-navy lift" data-act="send" style="min-height:48px;padding:10px 20px;border-radius:12px" ${S.fb.trim()&&!S.sent?'':'disabled'}>Gửi cho RE:SET</button>`+
    `<span id="sent-msg" style="font-size:14px;font-weight:600;color:var(--navy)" ${S.sent?'':'hidden'}>${CONFIG.sheetEndpoint?'Đã gửi. Cảm ơn bạn đã chia sẻ!':'Đã ghi nhận. Cảm ơn bạn đã chia sẻ!'}</span></div></div></div></div>`;
}

function nextInfo(d){
  const s=S;let ok=false,hint='',label='';
  if(s.step===1){ok=d.picked.length>0;hint=ok?'Folder đang có '+d.picked.length+' thẻ':'Gỡ ít nhất một thẻ khỏi tường';label='Mở khóa thử thách 2'}
  if(s.step===2){const left=d.picked.filter(x=>!s.folder[x.id]).length;ok=left===0;hint=ok?'Đã xếp xong':'Còn '+left+' thẻ trong folder';label='Mở khóa thử thách 3'}
  if(s.step===3){const left=d.picked.filter(x=>!d.ctxAny(x.id)).length;ok=left===0;hint=ok?(d.afterCtx.length?d.afterCtx.length+' thẻ đi tiếp':'Không còn thẻ nào đi tiếp'):'Còn '+left+' thẻ chưa có nhãn dán';label=d.afterCtx.length||!ok?'Mở khóa thử thách 4':'Xem kết quả'}
  if(s.step===4){const left=d.afterCtx.filter(x=>!s.dur[x.id]).length;ok=left===0;hint=ok?(d.afterDur.length?d.afterDur.length+' thẻ đi tiếp':'Không còn thẻ nào đi tiếp'):'Còn '+left+' thẻ chưa đặt vào đồng hồ';label=d.afterDur.length||!ok?'Mở khóa thử thách 5':'Xem kết quả'}
  if(s.step===5){const left=d.afterDur.filter(x=>!s.imp[x.id]).length;ok=left===0&&!!s.level;hint=left?'Còn '+left+' thẻ chưa đặt':!s.level?'Chọn mức độ ảnh hưởng':'Sẵn sàng mở khóa';label='Xem kết quả hành trình'}
  return {ok,hint,label};
}

/* ----- game actions ----- */
function goTo(n){S.step=n;S.maxStep=Math.max(S.maxStep,Math.min(n,5));S.sel=null;renderGame();scrollGame()}
function scrollGame(){const g=$('#game');const r=g.getBoundingClientRect();if(r.top<0||r.top>innerHeight*0.6)R.smooth.toElement(g)}
function tap(kind,id){
  if(kind==='note'){
    if(S.step===1){S.picked[id]=!S.picked[id];S.sel=null;return renderGame()}
    if(S.step===3&&S.sel&&S.sel.kind==='sticker') return drop('sticker',S.sel.id,'note:'+id);
  }
  const same=S.sel&&S.sel.kind===kind&&S.sel.id===id;
  S.sel=same?null:{kind,id};renderGame();
}
function drop(kind,id,zone){
  const cut=zone.indexOf(':'), zt=cut<0?zone:zone.slice(0,cut), zv=cut<0?'':zone.slice(cut+1);
  S.sel=null;
  if(kind==='note'){
    if(S.step===1){if(zt==='hand')S.picked[id]=true;if(zt==='wall')S.picked[id]=false}
    else if(S.step===2||S.step===4||S.step===5){
      const key=S.step===2?'folder':S.step===4?'dur':'imp', want=S.step===2?'folder':S.step===4?'clock':'impact';
      if(zt===want)S[key][id]=zv; else if(zt==='tray')delete S[key][id];
    } else if(S.step===3&&zt==='trash') S.ctx[id]={khongnho:true};
  } else if(kind==='sticker'&&zt==='note'&&S.step===3){
    const cur=S.ctx[zv]||{}, nx={};ENV.forEach(k=>{if(cur[k])nx[k]=true});nx[id]=true;S.ctx[zv]=nx;
  }
  renderGame();
}
function next(){const d=D();
  if(S.step===3&&d.afterCtx.length===0){S.step=6;S.sel=null;renderGame();return scrollGame()}
  if(S.step===4&&d.afterDur.length===0){S.step=6;S.sel=null;renderGame();return scrollGame()}
  goTo(S.step+1);
}
function back(){if(S.step===6){S.step=S.maxStep}else S.step=Math.max(0,S.step-1);S.sel=null;renderGame();scrollGame()}
/* lượt chơi đang dở thì vào thẳng màn 1, chưa có thì hiện form người chơi */
function begin(){if(S.play)return goTo(1);S.reg=true;renderGame();scrollGame()}
/* chơi lại = lượt mới; xoá thông tin người chơi trước (máy dùng chung ở booth) */
function restart(){Object.assign(S,{step:0,maxStep:0,picked:{},folder:{},ctx:{},dur:{},imp:{},level:null,sel:null,fb:'',sent:false,
  reg:true,play:null,player:{name:'',age:'',email:'',src:'',other:''}});renderGame();scrollGame()}
function send(){
  if(!S.fb.trim())return;
  const b=$('#send');if(b)b.disabled=true;
  R.track.feedback(S.fb.trim(),ok=>{
    if(ok){S.sent=true;return renderGame()}
    const m=$('#sent-msg');m.hidden=false;m.textContent='Chưa gửi được. Kiểm tra kết nối mạng rồi thử lại nhé.';if(b)b.disabled=false;
  });
}

/* ----- drag & drop (pointer events; DOM is only re-rendered on drop) ----- */
const game=$('#game');
let drag=null, hotEl=null;
function zoneAt(x,y,self){
  const els=document.elementsFromPoint?document.elementsFromPoint(x,y):[];
  for(const el of els){if(self.contains(el))continue;const z=el.closest&&el.closest('[data-zone]');if(z&&!self.contains(z))return z}
  return null;
}
game.addEventListener('pointerdown',e=>{
  const el=e.target.closest('[data-drag]');if(!el)return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  try{el.setPointerCapture(e.pointerId)}catch(err){}
  drag={kind:el.dataset.drag,id:el.dataset.id,sx:e.clientX,sy:e.clientY,moved:false,el};
});
game.addEventListener('pointermove',e=>{
  if(!drag)return;
  const dx=e.clientX-drag.sx, dy=e.clientY-drag.sy;
  if(!drag.moved){
    if(Math.abs(dx)+Math.abs(dy)<8)return;
    drag.moved=true;
    const el=drag.el;el.classList.add('dragging');el.classList.remove('sel');
    if(S.sel){S.sel=null;game.querySelectorAll('.sel').forEach(n=>n.classList.remove('sel'))}
    game.dataset.carry=drag.kind;
    const sw=el.closest('.sway');if(sw)sw.style.animationPlayState='paused';
    const slot=el.closest('.hangslot');if(slot){slot.style.zIndex=50;const c=slot.querySelector('.cast');if(c)c.style.opacity=0}
    const tl=el.closest('.tilt');if(tl){tl.classList.remove('tilt')}
    const bar=el.closest('.stkbar');if(bar)bar.style.zIndex=70;
  }
  const r=drag.kind==='sticker'?-6:-4, sc=drag.kind==='sticker'?1.08:1.06;
  drag.el.style.transform=`translate(${dx}px,${dy}px) rotate(${r}deg) scale(${sc})`;
  const z=zoneAt(e.clientX,e.clientY,drag.el);
  if(z!==hotEl){if(hotEl)hotEl.classList.remove('hot');hotEl=z;if(z)z.classList.add('hot')}
});
function endDrag(e){
  if(!drag)return;const d=drag;drag=null;
  try{d.el.releasePointerCapture(e.pointerId)}catch(err){}
  if(hotEl){hotEl.classList.remove('hot')}
  const z=e.type==='pointercancel'?null:hotEl;hotEl=null;
  if(!d.moved){if(e.type!=='pointercancel')tap(d.kind,d.id);return}
  if(z)drop(d.kind,d.id,z.dataset.zone); else renderGame();
}
game.addEventListener('pointerup',endDrag);
game.addEventListener('pointercancel',endDrag);
game.addEventListener('click',e=>{
  const dr=e.target.closest('[data-drag]');
  if(dr){if(e.detail===0)tap(dr.dataset.drag,dr.dataset.id);return}   /* keyboard activation */
});
/* road preview on hover (desktop) */
game.addEventListener('mouseover',e=>{const b=e.target.closest('.road-badge');if(b&&S.road!==+b.dataset.v){S.road=+b.dataset.v;renderGame()}});

/* tiến trình lưu từ trước khi có form người chơi → cho bắt đầu lại để có thông tin */
if(S.step>0&&!S.play){S.step=0;S.maxStep=0}

R.game={render:renderGame,goTo,begin,next,back,restart,drop,send,summary};

})(window.RESET);
