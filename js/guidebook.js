/* RE:SET – Cẩm nang RE:FOCUS: tab, accordion, lật thẻ, phiếu chuẩn bị. */
(function(R){
"use strict";
const {S,save,$,esc}=R;
const {GB,BRAIN,TYPES,MYTHS,PREP}=R.data;

function renderGB(){
  $('#gb-tabs').innerHTML=GB.map(t=>`<button type="button" role="tab" class="gb-tab" id="tab-${t.id}" aria-controls="gb-panel" aria-selected="${S.gb===t.id}" tabindex="${S.gb===t.id?0:-1}" data-act="gb" data-v="${t.id}">${t.label}</button>`).join('');
  $('#gb-panel').setAttribute('aria-labelledby','tab-'+S.gb);
  let h='';
  if(S.gb==='tongquan'){
    h=`<div class="unlock row-wrap"><div style="flex:1 1 420px"><h3 class="h-3">ADHD là gì?</h3><p style="margin:10px 0 0;max-width:62ch">ADHD (rối loạn tăng động giảm chú ý) là một rối loạn phát triển thần kinh, biểu hiện qua những khó khăn dai dẳng trong chú ý và/hoặc tăng động – bốc đồng, vượt quá mức phù hợp với độ tuổi và mức phát triển của một người.</p><p style="margin:12px 0 0;max-width:62ch">ADHD thường biểu hiện ở hai nhóm chính: giảm chú ý và tăng động – bốc đồng. Một người có thể nổi bật ở một nhóm, hoặc có biểu hiện rõ ở cả hai.</p>`+
      `<h4 style="margin:28px 0 12px;font-family:var(--f-head);font-weight:700;font-size:24px;color:var(--red)">Tiêu chí theo ICD-11 của WHO</h4><div class="crit"><div><b>Trước 12 tuổi</b>Các biểu hiện bắt đầu từ thời thơ ấu.</div><div><b>Ít nhất 6 tháng</b>Kéo dài dai dẳng, không thoáng qua.</div><div><b>Nhiều môi trường</b>Ở nhà, ở trường, nơi làm việc, với bạn bè.</div><div><b>Ảnh hưởng đáng kể</b>Đến học tập, công việc hoặc đời sống.</div><div><b>Không do nguyên nhân khác</b>Không được giải thích tốt hơn bởi một rối loạn khác.</div></div></div>`+
      `<div style="flex:1 1 380px"><h3 class="h-3">Định hình lại góc nhìn</h3><p style="margin:10px 0 16px">ADHD không phải là “lười biếng” hay “thiếu ý chí”. Đó là khác biệt trong cách não bộ vận hành:</p><div style="display:flex;flex-direction:column;gap:8px">`+
      BRAIN.map((b,i)=>{const o=S.brain===i;return `<div class="acc"><button type="button" data-act="brain" data-v="${i}" aria-expanded="${o}"><span>${b.t}</span><span class="mono" aria-hidden="true" style="font-size:20px;line-height:1">${o?'–':'+'}</span></button>${o?`<p class="unlock">${b.d}</p>`:''}</div>`}).join('')+`</div></div></div>`;
  } else if(S.gb==='phanloai'){
    const t=TYPES.find(x=>x.id===S.type)||TYPES[0];
    h=`<div class="unlock"><h3 class="h-3">Ba dạng chính của ADHD</h3><p style="margin:8px 0 18px;max-width:62ch">Mỗi dạng có những đặc trưng hành vi khác nhau. Chọn một dạng để xem biểu hiện cốt lõi.</p><div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px">`+
      TYPES.map(x=>`<button type="button" class="chip" data-act="type" data-v="${x.id}" aria-pressed="${x.id===t.id}" style="font-family:var(--f-head);font-weight:700;font-size:20px;padding:8px 18px">${x.label}</button>`).join('')+
      `</div><div class="unlock row-wrap" style="gap:28px"><div style="flex:1 1 300px"><p class="mono" style="margin:0;font-size:13px;color:var(--muted)">${t.en}</p><p style="margin:2px 0 0;font-family:var(--f-head);font-weight:800;font-size:44px;line-height:1;text-transform:uppercase;color:var(--red)">${t.label}</p><p style="margin:14px 0 0;max-width:46ch">${t.desc}</p></div>`+
      `<ul class="bullets">${t.b.map(x=>`<li><span>${x}</span></li>`).join('')}</ul></div><p style="margin:22px 0 0;font-size:15px;color:var(--muted)">Lưu ý: biểu hiện có thể thay đổi và chuyển dịch theo thời gian phát triển của mỗi người.</p></div>`;
  } else if(S.gb==='hieulam'){
    h=`<div class="unlock"><h3 class="h-3">Hiểu lầm và thực tế</h3><p style="margin:8px 0 20px;max-width:62ch">Lật từng thẻ để xem khoa học nói gì về những điều thường được chia sẻ trên mạng.</p><div class="myths">`+
      MYTHS.map((m,i)=>{const o=!!S.myth[i];return `<div class="myth${o?' open':''}">`+(o?`<p class="mono" style="margin:0;font-size:12.5px;font-weight:700;color:var(--sky)">Thực tế khoa học</p><p class="unlock" style="margin:6px 0 0;font-size:15px;line-height:1.55">${m.f}</p>`:`<p class="mono" style="margin:0;font-size:12.5px;font-weight:700;color:var(--red)">Hiểu lầm</p><p style="margin:6px 0 0;font-family:var(--f-head);font-weight:700;font-size:28px;line-height:1.1;color:var(--navy)">“${m.m}”</p>`)+
        `<button type="button" data-act="myth" data-v="${i}" aria-expanded="${o}">${o?'Xem lại hiểu lầm':'Lật thẻ xem thực tế'}</button></div>`}).join('')+`</div></div>`;
  } else if(S.gb==='hotro'){
    const pc=PREP.filter((_,i)=>S.prep[i]).length;
    h=`<div class="unlock" style="display:flex;flex-direction:column;gap:36px"><div><h3 class="h-3">Khi nào nên gặp chuyên gia?</h3><p style="margin:8px 0 16px;max-width:62ch">Bạn không cần tin chắc mình có ADHD mới đi khám. Hãy cân nhắc đặt lịch hẹn khi các khó khăn:</p>`+
      `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px"><div class="box-w"><b>Kéo dài và lặp lại</b>Không phải biến động cảm xúc nhất thời trong vài ngày.</div><div class="box-w"><b>Xảy ra ở nhiều bối cảnh</b>Xuất hiện ở nơi làm việc, trường học và đời sống gia đình.</div><div class="box-w"><b>Gây suy giảm chức năng</b>Khiến hiệu suất tụt dốc, ảnh hưởng nghiêm trọng đến các mối quan hệ.</div><div class="box-w"><b>Không cải thiện</b>Vẫn tiếp diễn dù bạn đã chủ động đổi cách quản lý hay lối sống.</div></div></div>`+
      `<div class="row-wrap" style="gap:32px"><div style="flex:1 1 420px"><h3 class="h-3" style="margin-bottom:14px">Quy trình đánh giá lâm sàng</h3><ol class="flow">`+
      [['Khám lâm sàng hiện tại','rà soát các triệu chứng và mức độ cản trở sinh hoạt thường nhật.'],['Khai thác bệnh sử phát triển','xem các dấu hiệu tương tự có từng xuất hiện trước 12 tuổi hay không.'],['Đánh giá đa chiều','kiểm tra mức độ ảnh hưởng qua các môi trường khác nhau.'],['Thang đo chuẩn hóa','áp dụng bảng kiểm, bài test tâm lý được công nhận quốc tế.'],['Chẩn đoán phân biệt','loại trừ các nguyên nhân có biểu hiện tương tự như rối loạn lo âu, trầm cảm, thiếu ngủ, bệnh lý tuyến giáp.'],['Kết luận chuyên môn','đưa ra kết luận tổng thể và xây dựng hướng can thiệp phù hợp.']].map((x,i)=>`<li><span>${i+1}</span><span><strong>${x[0]}:</strong> ${x[1]}</span></li>`).join('')+
      `</ol></div><div style="flex:1 1 360px;display:flex;flex-direction:column;gap:14px"><h3 class="h-3">Ai có thể hỗ trợ bạn?</h3><div class="box-s"><b>Bác sĩ tâm thần</b>Bác sĩ đa khoa định hướng tâm thần, hoặc bác sĩ chuyên khoa tâm thần I, II. Đánh giá, chẩn đoán và kê thuốc.</div><div class="box-s"><b>Nhà tâm lý lâm sàng, nhà tham vấn, nhân viên công tác xã hội lâm sàng</b>Có bằng thạc sĩ trở lên. Đánh giá, thực hiện liệu pháp tâm lý và huấn luyện kỹ năng quản lý ADHD cho người bệnh và gia đình.</div><p style="margin:0;font-size:14.5px"><strong>Điều trị:</strong> WHO khuyến nghị phối hợp thuốc do bác sĩ tâm thần kê với các can thiệp tâm lý xã hội, như liệu pháp nhận thức hành vi (CBT) và kỹ năng quản lý ADHD cho người bệnh và gia đình.</p></div></div>`+
      `<div><div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px"><h3 class="h-3">Phiếu chuẩn bị trước buổi khám</h3><span class="mono" style="font-size:14px;font-weight:700;color:var(--red)">Đã chuẩn bị ${pc}/5</span></div><p style="margin:6px 0 14px;max-width:62ch">Ghi chú trước những câu hỏi này để buổi làm việc với chuyên gia hiệu quả hơn. Đánh dấu khi bạn đã có câu trả lời.</p><div style="display:flex;flex-direction:column;gap:8px">`+
      PREP.map((p,i)=>{const on=!!S.prep[i];return `<button type="button" class="prep" data-act="prep" data-v="${i}" aria-pressed="${on}"><span class="box">${on?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"></path></svg>':''}</span><span style="display:flex;flex-direction:column;gap:2px"><span style="font-weight:700;color:var(--navy)">${p.l}</span><span style="font-size:14.5px">${p.q}</span></span></button>`}).join('')+`</div></div></div>`;
  } else {
    const lib=CONFIG.dataLibraryUrl;
    h=`<div class="unlock"><h3 class="h-3">Nguồn tham khảo uy tín</h3><p style="margin:8px 0 18px;max-width:62ch">Ưu tiên thông tin y khoa dựa trên bằng chứng khoa học từ các tổ chức chuyên môn.</p><div class="src">`+
      `<a class="lift" target="_blank" rel="noopener" href="https://www.who.int/standards/classifications/classification-of-diseases"><b>WHO – ICD-11</b>Tổ chức Y tế Thế giới. Bảng phân loại bệnh quốc tế và mô tả lâm sàng, yêu cầu chẩn đoán (CDDR).</a>`+
      `<a class="lift" target="_blank" rel="noopener" href="https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd"><b>NIMH</b>Viện Sức khỏe Tâm thần Quốc gia Hoa Kỳ. Chuyên sâu về cơ chế, triệu chứng và các phương pháp trị liệu.</a>`+
      `<a class="lift" target="_blank" rel="noopener" href="https://www.cdc.gov/adhd/"><b>CDC</b>Trung tâm Kiểm soát và Phòng ngừa Dịch bệnh Hoa Kỳ. Tài liệu về chẩn đoán, hỗ trợ học đường và sinh hoạt.</a>`+
      `<a class="lift dark" ${lib?`target="_blank" rel="noopener" href="${esc(lib)}"`:'href="#refocus"'}><b>Kho dữ liệu RE:FOCUS</b>Tài liệu nghiên cứu gốc, hướng dẫn thực hành lâm sàng và nghiên cứu thần kinh học liên quan.${lib?'':' (Sắp cập nhật)'}</a>`+
      `</div><p style="margin:22px 0 0;font-size:14.5px;max-width:72ch;color:var(--muted)">Nội dung nhằm cung cấp thông tin và định hướng tìm hiểu, không thay thế cho quá trình đánh giá hoặc chẩn đoán chuyên môn.</p></div>`;
  }
  $('#gb-panel').innerHTML=h;
  R.fx.reveal($('#gb-panel'),'h3,h4,.crit>div,.acc,.bullets li,.myth,.box-w,.box-s,.flow li,.prep,.src a');
}
$('#gb-tabs').addEventListener('keydown',e=>{
  const i=GB.findIndex(t=>t.id===S.gb);let j=-1;
  if(e.key==='ArrowRight')j=(i+1)%GB.length;if(e.key==='ArrowLeft')j=(i-1+GB.length)%GB.length;
  if(j>=0){e.preventDefault();S.gb=GB[j].id;save();renderGB();$('#tab-'+S.gb).focus()}
});

R.guide={render:renderGB};
})(window.RESET);
