/* RE:SET – RE:NEWS: bộ lọc + danh sách bài viết ADHD 101. */
(function(R){
"use strict";
const {S,$}=R;
const {NEWS,NF}=R.data;

function renderNews(){
  $('#news-filters').innerHTML=NF.map(f=>`<button type="button" class="chip" data-act="news" data-v="${f.id}" aria-pressed="${S.news===f.id}" style="border-radius:999px;padding:8px 16px">${f.label}</button>`).join('');
  $('#news').innerHTML=NEWS.filter(n=>S.news==='all'||n.k===S.news).map((n,i)=>`<article class="unlock" style="animation-delay:${i*70}ms"><div class="cat">${n.c}</div><div class="nb"><h3>${n.t}</h3><p>${n.e}</p><a href="#refocus" data-act="${n.go[0]}" data-v="${n.go[1]}" style="align-self:flex-start;display:inline-flex;align-items:center;min-height:44px;font-weight:700;color:var(--red);text-underline-offset:4px">Đọc trong RE:FOCUS</a></div></article>`).join('');
  R.fx.reveal($('#news'),'article','scale');
}

R.news={render:renderNews};
})(window.RESET);
