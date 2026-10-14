/* RE:SET – Hero: đám mây từ khóa "Mạng xã hội nói gì về ADHD?". */
(function(R){
"use strict";
const {S,save,$,NAVY,RED}=R;
const {NOTES,HOT}=R.data;

const cloud=$('#cloud');
HOT.forEach(([id,label,b])=>{const btn=document.createElement('button');btn.type='button';btn.className='hot-w';btn.dataset.w=id;btn.setAttribute('aria-label',label);
  btn.style.cssText=`left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%`;btn.onclick=()=>{S.word=id;save();renderWord()};
  /* rê chuột lên vùng chạm → tô đỏ chữ tương ứng */
  const txt=cloud.querySelector(`text[data-k="${id}"]`);
  btn.onmouseenter=()=>txt&&txt.classList.add('hover');btn.onmouseleave=()=>txt&&txt.classList.remove('hover');
  cloud.appendChild(btn)});

function renderWord(){
  const h=HOT.find(x=>x[0]===S.word)||HOT[0];
  cloud.querySelectorAll('text').forEach(t=>t.setAttribute('fill',t.dataset.k===h[0]?RED:NAVY));
  cloud.querySelectorAll('.hot-w').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===h[0]));
  $('#word-label').textContent=h[1];
  const note=$('#word-note');
  note.textContent=NOTES[h[0]];
  /* nội dung mới trượt nhẹ vào */
  note.classList.remove('swap');void note.offsetWidth;note.classList.add('swap');
}

R.hero={render:renderWord};
})(window.RESET);
