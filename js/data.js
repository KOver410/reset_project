/* RE:SET – Nội dung tĩnh: đám mây từ khóa, minigame, cẩm nang, bài viết. Sửa chữ ở đây. */
(function(R){
"use strict";

/* ----- HERO: đám mây từ khóa ----- */
const NOTES={
  dadang:'“Đa dạng thần kinh” là cách nhìn nhấn mạnh sự khác biệt của não bộ thay vì khiếm khuyết. Dù gọi bằng cách nào, khi khó khăn gây ảnh hưởng, việc đánh giá vẫn cần chuyên gia.',
  muthoigian:'Người có ADHD có thể cảm nhận thời gian mơ hồ, thay đổi theo mức độ hứng thú, nên khó ước lượng và quản lý hạn chót. Riêng việc hay trễ giờ thì chưa nói lên điều gì.',
  trihoan:'Ai cũng có lúc trì hoãn. Với ADHD, khó khăn khi bắt đầu công việc diễn ra dai dẳng, ở nhiều bối cảnh và gây ảnh hưởng rõ rệt, chứ không chỉ trước một deadline khó.',
  teliet:'Ai cũng có lúc “đứng hình” trước quá nhiều lựa chọn. Khó khăn trong sắp xếp, ưu tiên và bắt đầu có thể gặp ở người có ADHD, nhưng cảm giác này một mình không nói lên điều gì.',
  bocdong:'Ở người có ADHD, cơ chế “phanh” phản ứng kém hiệu quả hơn nên dễ nói hoặc làm trước khi kịp cân nhắc. Một vài lần bốc đồng thì ai cũng từng có.',
  luoi:'ADHD không phải lười biếng hay thiếu ý chí. Đó là khác biệt phát triển thần kinh trong cách não tạo động lực và điều hòa sự chú ý, không phản ánh sự nỗ lực của một người.',
  khongchuy:'ADHD không phải là “không chú ý” hoàn toàn, mà là khó điều hòa sự chú ý: dễ phân tâm khi chán, nhưng có thể tập trung sâu khi hứng thú.',
  tangdong:'ADHD không chỉ là tăng động. Có người nổi bật ở nhóm giảm chú ý, gần như không bồn chồn ra bên ngoài, nên dễ bị bỏ qua.',
  kietsuc:'Kiệt sức có thể đến từ nhiều nguyên nhân: thiếu ngủ, lo âu, trầm cảm, áp lực công việc. Vì vậy chẩn đoán phân biệt là một bước bắt buộc trong đánh giá.',
  dopamine:'Các giải thích kiểu “thiếu dopamine” trên mạng thường bị đơn giản hóa. Điều được mô tả rõ hơn là: não khó tạo động lực cho việc có phần thưởng ở xa, nhưng phản ứng mạnh với điều mới lạ hoặc phần thưởng tức thì.',
  '5tab':'Mở nhiều tab cùng lúc là thói quen rất phổ biến. Điều đáng quan tâm là khó khăn điều hòa chú ý có kéo dài, lan tỏa ra nhiều bối cảnh và gây cản trở hay không.',
  nambep:'Những ngày chỉ muốn nằm im có thể đến từ mệt mỏi, thiếu ngủ, áp lực hay tâm trạng đi xuống. Nếu kéo dài, đó là tín hiệu nên trò chuyện với chuyên gia, chứ không phải bằng chứng của ADHD.',
  taptrung:'Người có ADHD vẫn có thể tập trung, thậm chí “siêu tập trung” (hyperfocus) khi gặp điều mình thích. Khó khăn nằm ở việc điều hướng sự chú ý theo ý muốn.',
  kiennhan:'Khó chờ đến lượt, sốt ruột khi phải đợi có thể là biểu hiện của nhóm tăng động – bốc đồng, nhưng chỉ có ý nghĩa khi dai dẳng, ở nhiều bối cảnh và gây ảnh hưởng rõ rệt.',
  tuchandoan:'Không bài test online nào thay thế được quy trình chẩn đoán lâm sàng. Kể cả một bài test đã được kiểm chứng cũng chỉ cho thấy nghi ngờ; kết luận cần đến chuyên gia.',
  quatai:'Cảm giác quá tải khi việc dồn dập rất phổ biến. Khi đánh giá, chuyên gia sẽ xem nó kéo dài bao lâu, xuất hiện ở đâu và ảnh hưởng đến bạn thế nào.',
  buongtha:'ADHD không phải là buông thả hay thiếu kỷ luật. Đó là khác biệt phát triển thần kinh, không phản ánh tư cách hay sự nỗ lực của một người.',
  luongcuc:'Rối loạn lưỡng cực là một tình trạng khác, đôi khi bị nhắc lẫn với ADHD trên mạng. Phân biệt các tình trạng này là việc của chuyên gia qua đánh giá lâm sàng.',
  loau:'Lo âu và trầm cảm có thể gây khó tập trung, mệt mỏi giống ADHD, và cũng có thể đi kèm ADHD. Vì vậy chẩn đoán phân biệt là một bước bắt buộc trong đánh giá.',
  truoc12:'Theo ICD-11, các biểu hiện ADHD bắt đầu từ trước 12 tuổi, kể cả khi đến tuổi trưởng thành mới được nhận ra.'
};
const HOT=[
  ['tuchandoan','Tự chẩn đoán',[13.41,35.64,73.75,32.87]],['trihoan','Trì hoãn',[20.11,15.45,43.07,21.78]],
  ['muthoigian','Mù thời gian',[44.66,67.72,43.18,15.64]],['tangdong','Tăng động',[7.73,74.06,35.8,18.61]],
  ['truoc12','Trước 12 tuổi',[63.52,22.97,35.8,14.06]],['kietsuc','Kiệt sức',[88.75,38.22,7.95,37.23]],
  ['5tab','5 tab 1 lúc',[49.66,81.78,23.98,10.5]],['bocdong','Bốc đồng',[5.23,38.02,6.25,34.06]],
  ['khongchuy','Không chú ý',[28.07,7.72,24.55,9.31]],['quatai','Quá tải',[14.32,12.28,5.91,24.36]],
  ['nambep','Nằm bẹp trên giường',[57.39,2.97,33.75,11.09]],['dopamine','Dopamine',[95.8,36.44,3.98,28.51]],
  ['dadang','Đa dạng thần kinh',[69.2,14.06,28.52,10.1]],['taptrung','Tập trung',[75.45,81.78,17.05,9.9]],
  ['buongtha','Buông thả',[0.23,51.68,4.66,28.71]],['kiennhan','Kiên nhẫn',[1.02,22.77,4.77,26.14]],
  ['luoi','Lười',[42.73,84.36,4.66,13.07]],['luongcuc','Rối loạn lưỡng cực',[47.05,90.69,26.14,8.91]],
  ['loau','Rối loạn lo âu và trầm cảm',[7.39,91.29,33.07,8.12]],['teliet','Tê liệt trước quá nhiều lựa chọn',[8.3,0.4,37.5,7.92]]
];

/* ----- MINIGAME ----- */
const SYMS=[{id:'xaonhang',label:'Dễ xao nhãng'},{id:'hayquen',label:'Hay quên'},{id:'batdau',label:'Khó bắt đầu công việc'},{id:'duytri',label:'Khó duy trì công việc'},{id:'chuyenviec',label:'Dễ chuyển việc'},{id:'bonchon',label:'Bồn chồn'},{id:'choluot',label:'Khó chờ đến lượt'},{id:'thoigian',label:'Khó quản lý thời gian'}];
const FOLDERS=['FOCUS','TASK','TIME','EMOTION'];
/* dòng mô tả nhỏ, in nghiêng dưới tên từng thư mục ở màn 2 */
const FOLDER_SUB={FOCUS:'ảnh hưởng tới sự tập trung',TASK:'ảnh hưởng đến hoàn thành nhiệm vụ',TIME:'ảnh hưởng tới quản lý thời gian',EMOTION:'ảnh hưởng đến cảm xúc'};
const STK=[{id:'gd',label:'Gia đình',bg:'#F6C6BF'},{id:'xh',label:'Xã hội',bg:'#B9D2F0'},{id:'ht',label:'Học tập / Công việc',bg:'#F5DC85'},{id:'cuthe',label:'Tình huống cụ thể',bg:'#CFE6D4'}];
const ENV=['gd','xh','ht','cuthe'];
const DUR=[{id:'moi',label:'Mới xuất hiện'},{id:'thinhthoang',label:'Thỉnh thoảng'},{id:'khongnho',label:'Không nhớ rõ'},{id:'tren6',label:'Trên 6 tháng'}];
const IMPACT=['Học tập','Công việc','Mối quan hệ','Sinh hoạt hằng ngày','Quản lý thời gian','Khác'];
const LEVELS=[{id:'it',label:'Không đáng kể'},{id:'vua',label:'Có, nhưng mình vẫn xoay xở được'},{id:'ro',label:'Rõ rệt, cản trở nhiều việc'}];
const ROAD=[
  {t:'Tab nào đang mở?',d:'Gỡ thẻ khỏi tường',doL:'Gỡ khỏi tường những tấm thẻ có trải nghiệm bạn từng gặp, rồi bỏ vào folder của bạn.',learn:'Ai cũng có lúc xao nhãng, hay quên hay trì hoãn. Nhận ra một biểu hiện mới chỉ là điểm bắt đầu.'},
  {t:'Thuộc về đâu?',d:'Xếp vào 4 thư mục',doL:'Xếp từng thẻ vào FOCUS (sự tập trung), TASK (hoàn thành nhiệm vụ), TIME (quản lý thời gian) hoặc EMOTION (cảm xúc) theo cảm nhận của bạn.',learn:'Những khó khăn hay gặp xoay quanh sự chú ý, công việc, thời gian và cảm xúc.'},
  {t:'Xuất hiện ở đâu?',d:'Dán nhãn bối cảnh',doL:'Dán nhãn dán bối cảnh lên thẻ: gia đình, xã hội, học tập / công việc, tình huống cụ thể.',learn:'Theo ICD-11, biểu hiện ADHD cần xuất hiện ở nhiều bối cảnh, không chỉ một nơi.'},
  {t:'Mở bao lâu?',d:'Đặt lên đồng hồ',doL:'Đặt từng thẻ lên chiếc đồng hồ đúng với thời gian bạn gặp nó.',learn:'Biểu hiện cần dai dẳng, kéo dài từ 6 tháng trở lên, chứ không chỉ một mùa thi.'},
  {t:'Ảnh hưởng đến đâu?',d:'Chọn nơi bị ảnh hưởng',doL:'Kéo thẻ vào phần cuộc sống bị ảnh hưởng nhiều nhất và chọn mức độ.',learn:'Biểu hiện chỉ có ý nghĩa khi gây ảnh hưởng rõ rệt đến học tập, công việc hay các mối quan hệ.'},
  {t:'Mở khóa!',d:'Nhận thông điệp',doL:'Xem lại hành trình của những tấm thẻ và nhận hướng đi tiếp phù hợp.',learn:'Đừng vội tự gắn nhãn. Hãy nhìn vào bối cảnh, thời gian và mức độ ảnh hưởng để hiểu đúng hơn.'}
];
const ICONS=[
  '<rect x="6" y="8" width="12" height="14" rx="1"></rect><path d="M12 2v6"></path><circle cx="12" cy="2.5" r="1.2"></circle><path d="M9 13h6M9 17h4"></path>',
  '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>',
  '<path d="M20 12a8 8 0 1 1-8-8"></path><path d="M12 4v5a3 3 0 0 0 3 3h5"></path><path d="M12 4l8 8"></path>',
  '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
  '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.3"></circle>',
  '<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 7.5-2"></path><path d="M12 15v2"></path>'
];

/* ----- RE:FOCUS (cẩm nang) ----- */
const GB=[{id:'tongquan',label:'Tổng quan'},{id:'phanloai',label:'Phân loại'},{id:'hieulam',label:'Hiểu lầm & thực tế'},{id:'hotro',label:'Tìm hỗ trợ'},{id:'nguon',label:'Nguồn tham khảo'}];
const BRAIN=[
  {t:'Khó tạo động lực theo ý muốn',d:'Não khó khởi động động lực cho những việc có phần thưởng ở xa, lặp lại hoặc nhàm chán, nhưng lại phản ứng mạnh với điều mới lạ hoặc phần thưởng tức thì.'},
  {t:'Khó điều hòa chú ý',d:'Khó phân bổ sự tập trung theo ý muốn: dễ phân tâm khi chán, nhưng có thể tập trung khi hứng thú. Một phần lý do nằm ở mạng lưới chế độ mặc định (default mode network), vùng não hoạt động khi ta không tập trung vào việc cụ thể bên ngoài. Ở người có ADHD, mạng lưới này không “tắt” gọn khi cần tập trung.'},
  {t:'Khó giữ thông tin trong đầu',d:'Bộ phận điều hành trung tâm, “nhạc trưởng” của trí nhớ làm việc, hoạt động kém hiệu quả hơn. Vì vậy bị ngắt quãng là quên việc đang định làm, dễ bỏ sót chi tiết, khó giữ nhiều bước hướng dẫn cùng lúc.'},
  {t:'Khó kiểm soát xung động',d:'Cơ chế “phanh hãm” phản ứng ít hiệu quả hơn, nên dễ hành động hoặc nói trước khi kịp cân nhắc.'},
  {t:'Khó cảm nhận thời gian',d:'Cảm nhận về thời gian mơ hồ và không ổn định, thay đổi theo mức độ tập trung và hứng thú; khó ước lượng thời gian, lập kế hoạch và quản lý hạn chót.'}
];
const TYPES=[
  {id:'inatt',label:'Giảm chú ý',en:'Inattentive type',desc:'Chủ yếu là khó khăn về tập trung và xử lý thông tin; ít bộc lộ hành vi tăng động hay bốc đồng. Dạng này thường được ghi nhận ở nữ giới nhiều hơn.',b:['Dễ phân tâm bởi kích thích bên ngoài, nhanh chán, hay bỏ sót chi tiết.','Khó tập trung vào một nhiệm vụ cố định như đọc sách, làm bài tập.','Xử lý và tiếp thu thông tin mới chậm hơn; dễ gặp sự cố khi nghe chỉ dẫn.','Trông như đang mơ mộng, có vẻ không chú ý khi người khác nói chuyện.','Hay làm mất đồ dùng cần thiết như sách vở, bút, tài liệu; khó sắp xếp suy nghĩ.']},
  {id:'hyper',label:'Tăng động – bốc đồng',en:'Hyperactive-Impulsive type',desc:'Nổi bật bởi sự hiếu động quá mức và hành vi bốc đồng; dấu hiệu thiếu chú ý thường mờ nhạt hơn. Dạng này phổ biến ở nam giới hơn.',b:['Luôn bồn chồn, cựa quậy tay chân, rất khó ngồi yên một chỗ.','Nói liên tục; hay táy máy đồ vật xung quanh kể cả khi không phù hợp.','Khó tham gia hoạt động đòi hỏi sự tĩnh lặng; thiếu kiên nhẫn, luôn muốn di chuyển.','Hành động bột phát mà không lường trước hậu quả.','Hay buột miệng nói chen ngang hoặc nhận xét chưa phù hợp với hoàn cảnh.']},
  {id:'comb',label:'Kết hợp',en:'Combined type',desc:'Biểu hiện đồng thời cả hai nhóm triệu chứng: vừa giảm chú ý, vừa tăng động và bốc đồng.',b:['Biểu hiện thiếu tập trung lẫn tăng động diễn ra thường xuyên, rõ nét.','Ảnh hưởng rõ rệt đến nhiều môi trường: gia đình, trường học, nơi làm việc và các mối quan hệ.','Là dạng phổ biến nhất ở trẻ em, gặp ở bé trai nhiều hơn bé gái.']}
];
const MYTHS=[
  {m:'ADHD chỉ xảy ra ở trẻ em.',f:'ADHD là rối loạn phát triển thần kinh kéo dài suốt đời; nhiều triệu chứng vẫn tiếp diễn ở tuổi trưởng thành nhưng kín đáo hơn. Nhiều trường hợp chỉ được phát hiện khi trưởng thành, sau khi những cấu trúc hỗ trợ bên ngoài như lịch học, lời nhắc của phụ huynh dần biến mất.'},
  {m:'Người ADHD hoàn toàn không thể tập trung.',f:'Họ gặp khó khăn trong việc điều hòa sự chú ý. Khi gặp chủ đề yêu thích, họ có thể rơi vào trạng thái “siêu tập trung” (hyperfocus).'},
  {m:'ADHD là do lười biếng, thiếu ý chí.',f:'Đây là khác biệt về cách não bộ vận hành, không phản ánh tư cách đạo đức hay sự nỗ lực của một người.'},
  {m:'Làm một bài test trên mạng là biết mình có ADHD hay không.',f:'Không bài kiểm tra online nào thay thế được quy trình chẩn đoán lâm sàng của chuyên gia. Hãy xem bài test có được nghiên cứu kiểm chứng không; kể cả có, nó cũng chỉ cho thấy nghi ngờ, không thể kết luận cho đến khi gặp chuyên gia.'}
];
const PREP=[
  {l:'Vấn đề cốt lõi',q:'Những trở ngại lớn nhất tôi đang gặp phải là gì?'},
  {l:'Thời gian khởi phát',q:'Các dấu hiệu bắt đầu từ khi nào? Thời đi học tôi có gặp tình trạng tương tự không?'},
  {l:'Môi trường tác động',q:'Khó khăn bộc lộ rõ nhất ở đâu: nhà, trường học hay nơi làm việc?'},
  {l:'Mức độ ảnh hưởng',q:'Nó tác động cụ thể ra sao đến công việc, học tập và các mối quan hệ?'},
  {l:'Các nỗ lực tự thân',q:'Tôi đã thử những giải pháp nào (lập kế hoạch, dùng ứng dụng…) và kết quả ra sao?'}
];

/* ----- RE:NEWS ----- */
const NEWS=[
  {c:'ADHD 101',k:'101',t:'Biểu hiện, đánh giá và chẩn đoán: ba bước không thể gộp làm một',e:'Nhận ra một biểu hiện mới chỉ là điểm bắt đầu. Đánh giá và chẩn đoán là việc của chuyên gia, qua nhiều bước phối hợp.',go:['gb','hotro']},
  {c:'ADHD 101',k:'101',t:'Vì sao người có ADHD vẫn có thể “siêu tập trung”?',e:'ADHD là khó khăn trong điều hòa chú ý, không phải mất hoàn toàn khả năng tập trung.',go:['gb','hieulam']},
  {c:'Giải mã hiểu lầm',k:'myth',t:'Làm bài test ADHD trên mạng: nên hiểu kết quả thế nào?',e:'Một bài test online, kể cả đã được kiểm chứng, chỉ cho thấy nghi ngờ. Nó không thay thế được đánh giá lâm sàng.',go:['gb','hieulam']},
  {c:'Giải mã hiểu lầm',k:'myth',t:'ADHD không biến mất khi bạn lớn lên',e:'Nhiều trường hợp chỉ được nhận ra ở tuổi trưởng thành, khi những cấu trúc hỗ trợ bên ngoài dần không còn.',go:['gb','hieulam']},
  {c:'Tìm hỗ trợ',k:'help',t:'Chuẩn bị gì trước buổi gặp bác sĩ hoặc nhà tâm lý?',e:'Năm câu hỏi giúp buổi làm việc với chuyên gia rõ ràng và hiệu quả hơn.',go:['gb','hotro']},
  {c:'Tìm hỗ trợ',k:'help',t:'Bác sĩ tâm thần và nhà tâm lý lâm sàng khác nhau thế nào?',e:'Ai chẩn đoán, ai kê thuốc, ai đồng hành trị liệu: hiểu đúng để tìm đúng người.',go:['gb','hotro']}
];
const NF=[{id:'all',label:'Tất cả'},{id:'101',label:'ADHD 101'},{id:'myth',label:'Giải mã hiểu lầm'},{id:'help',label:'Tìm hỗ trợ'}];

R.data={NOTES,HOT,SYMS,FOLDERS,FOLDER_SUB,STK,ENV,DUR,IMPACT,LEVELS,ROAD,ICONS,GB,BRAIN,TYPES,MYTHS,PREP,NEWS,NF};
})(window.RESET);
