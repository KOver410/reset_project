# RE:SET – Landing page

Trang web tĩnh (HTML/CSS/JS thuần, không cần build). Gồm: Hero + đám mây từ khóa, minigame "Mở khóa hệ thống" (5 màn, kéo thả), cẩm nang RE:FOCUS, RE:NEWS, Về RE:SET.

```
index.html             ← khung HTML
css/style.css          ← giao diện
css/motion.css         ← hiệu ứng chuyển động, cuộn
js/config.js           ← CẤU HÌNH (sửa file này)
js/core.js             ← tiện ích + trạng thái (localStorage)
js/data.js             ← toàn bộ nội dung chữ: đám mây từ khóa, minigame, cẩm nang, bài viết
js/hero.js             ← đám mây từ khóa
js/game.js             ← minigame 5 màn + kéo thả
js/guidebook.js        ← cẩm nang RE:FOCUS
js/news.js             ← RE:NEWS
js/track.js            ← thu thập dữ liệu: Google Analytics 4 + Google Sheets (mục 4)
js/smooth-scroll.js    ← cuộn mượt (quán tính chuột/touchpad, trượt tới link neo)
js/effects.js          ← reveal khi cuộn, parallax, thanh tiến trình, menu tự đánh dấu, nút lên đầu trang
js/main.js             ← khởi động
assets/                ← logo
google-apps-script/    ← code dán vào Google Apps Script để ghi dữ liệu vào Google Sheet (mục 4)
```

Vẫn là web tĩnh, không cần build — mở thẳng `index.html` hoặc deploy cả thư mục.

**Hiệu ứng cuộn:** cuộn chuột có quán tính, link menu trượt mượt tới mục, các khối hiện dần khi cuộn tới, sợi len ở hero vẽ dần + parallax, menu gạch chân mục đang xem, thanh tiến trình đỏ trên cùng, nút ↑ có vòng tiến trình. Mặc định (`motion: "always"` trong `js/config.js`) hiệu ứng luôn chạy, kể cả khi máy người xem tắt *Animation effects*; đổi thành `"auto"` để tôn trọng cài đặt *giảm chuyển động* của hệ điều hành. Muốn tắt riêng cuộn quán tính: `smoothScroll: false`.

## 1. Sửa cấu hình (trước khi deploy)

Mở `js/config.js`:

| Mục | Ý nghĩa |
|---|---|
| `facebookUrl` | Đã điền sẵn `facebook.com/reset.adhd.project` |
| `tiktokUrl` | Đã điền sẵn `@reset.adhd.project` |
| `dataLibraryUrl` | Link "Kho dữ liệu RE:FOCUS" (Drive/Notion) — cũng dùng cho QR in trên guidebook |
| `gaId` | Mã Google Analytics 4 dạng `G-XXXXXXXXXX` (mục 4B) |
| `sheetEndpoint` | Link Web app của Google Apps Script dạng `https://script.google.com/macros/s/…/exec` (mục 4A) |
| `sourceOptions` | Các lựa chọn "Bạn biết RE:SET qua đâu?" trong form người chơi. Giữ `"Khác"` ở cuối để người chơi ghi rõ |

Để trống thì trang vẫn chạy bình thường.

## 2. Deploy — chọn 1 cách

### A. Netlify Drop (dễ nhất, ~1 phút, miễn phí)
1. Vào https://app.netlify.com/drop (đăng nhập bằng Google/GitHub).
2. Kéo **cả thư mục** này (chứa `index.html`) thả vào trang.
3. Nhận link `https://<ten-ngau-nhien>.netlify.app` → *Site configuration › Change site name* để đổi thành ví dụ `reset-adhd.netlify.app`.
4. Cập nhật: vào site › *Deploys* › kéo thả lại thư mục mới.

### B. Vercel
1. https://vercel.com/new → *Upload* (hoặc import repo GitHub chứa thư mục này).
2. Framework: **Other**, không cần build command. Deploy.

### C. GitHub Pages
1. Tạo repo, upload `index.html` + `css/` + `js/` + `assets/`.
2. *Settings › Pages › Branch: main / root* → Save. Link: `https://<user>.github.io/<repo>/`.

### Tên miền riêng (tuỳ chọn)
Mua domain (vd. `reset-adhd.vn`) rồi thêm trong *Domain settings* của Netlify/Vercel, làm theo hướng dẫn DNS.

## 3. QR cho booth & guidebook
Sau khi có link, tạo QR (vd. bằng chính Canva hoặc qr-code-generator.com). Có thể trỏ thẳng tới minigame: `https://<link>/#minigame`, cẩm nang: `#refocus`.

Gắn thêm `?utm_source=...` vào link QR để biết người xem đến từ đâu, ví dụ `https://<link>/?utm_source=qr_booth#minigame` hoặc `?utm_source=qr_guidebook#refocus`. Giá trị này hiện ở cột *Nguồn truy cập* trong Google Sheet và mục *Traffic acquisition* trong GA4.

## 4. Thu thập dữ liệu

Trước khi vào màn 1, người chơi điền form: **họ tên, tuổi, biết RE:SET qua đâu** (bắt buộc), **email** (không bắt buộc) và tích ô đồng ý lưu thông tin. Bấm *Chơi lại từ đầu* sẽ mở lượt chơi mới và xoá thông tin của người trước (phòng khi ở booth nhiều người dùng chung một máy).

Dữ liệu được gửi về hai nơi:

| Nơi nhận | Dữ liệu | Dùng để |
|---|---|---|
| **Google Sheet** (qua Apps Script) | Từng lượt truy cập, từng người chơi, từng chặng, kết quả và cảm nhận | Xem chi tiết từng người, lọc, xuất Excel |
| **Google Analytics 4** | Số người truy cập, nguồn đến, thiết bị, số người qua từng chặng. **Không** gửi tên hay email | Biểu đồ tổng quan, tỉ lệ rơi rớt qua các chặng |

Nếu để trống `sheetEndpoint` và `gaId`, trang vẫn chạy bình thường, chỉ là không gửi dữ liệu đi đâu.

### Google Sheet sẽ có 4 trang tính

| Trang tính | Mỗi dòng là | Các cột chính |
|---|---|---|
| `LuotTruyCap` | 1 lượt truy cập (1 lần mở web) | Mã người xem, lần truy cập thứ mấy, thiết bị, nguồn truy cập, **số phần đã xem** (tính các phần xem từ 3 giây trở lên), tổng thời gian, **số giây ở từng phần**: Trang đầu, Minigame, từng tab RE:FOCUS, RE:NEWS, Về RE:SET |
| `NguoiChoi` | 1 lượt chơi | Họ tên, tuổi, email, biết dự án qua, thiết bị, **số chặng đã qua**, hoàn thành hay chưa (nhờ vậy thấy được ai bỏ dở ở chặng nào) |
| `ChangChoi` | 1 chặng của 1 lượt chơi | Chặng 1–5, giờ vào, giờ qua chặng, **số giây chơi**, các lựa chọn ở chặng đó, kết quả (thẻ đi tiếp hay vào hòm thư) |
| `KetQua` | 1 lượt chơi đã xong | Kết thúc ở đâu, tổng thời gian, thẻ đã chọn, thẻ đi hết hành trình, mức độ ảnh hưởng, **cảm nhận** |

Các trang tính nối với nhau qua cột *Mã lượt chơi*. Cột *Mã người xem* (giống nhau ở `LuotTruyCap` và `NguoiChoi`) cho biết một người đã quay lại web bao nhiêu lần.

Cách tính thời gian: chỉ tính khi tab trình duyệt đang mở. Thời gian xem trang dừng đếm nếu người xem không cuộn, chạm hay gõ phím quá 2 phút. Thời gian một chặng chỉ đếm khi khung minigame đang hiện trên màn hình. Dữ liệu lượt truy cập được gửi khi người xem chuyển tab hoặc đóng trang.

### A. Google Sheet + Apps Script (khoảng 10 phút)

1. Vào https://sheets.new tạo một Google Sheet mới, đặt tên ví dụ `RE:SET – Dữ liệu`.
2. Vào *File › Settings*, chọn *Time zone* là `(GMT+07:00) Bangkok` (hoặc Hanoi/Ho Chi Minh), rồi *Save*.
3. Vào *Extensions › Apps Script*. Xoá hết code mẫu, dán **toàn bộ** nội dung file `google-apps-script/Code.gs`, rồi bấm 💾 Save.
4. Ở thanh trên cùng, chọn hàm `setup` rồi bấm **Run**. Google sẽ hỏi quyền: *Review permissions*, chọn tài khoản, *Advanced › Go to … (unsafe)*, rồi *Allow* (cảnh báo này hiện ra với mọi script tự viết). Quay lại Sheet sẽ thấy đủ 4 trang tính.
5. Bấm **Deploy › New deployment**. Ở bánh răng ⚙ chọn **Web app**, rồi chọn:
   - *Execute as*: **Me**
   - *Who has access*: **Anyone**
6. Bấm **Deploy** và copy **Web app URL** (đuôi `/exec`). Dán link này vào `sheetEndpoint` trong `js/config.js`.
7. Kiểm tra: mở link `/exec` trên trình duyệt, thấy `{"ok":true,"app":"RE:SET"}` là đúng. Sau đó tự chơi thử một lượt trên web rồi xem các dòng hiện ra trong Sheet.

Nếu sau này sửa `Code.gs`, hãy vào *Deploy › Manage deployments*, bấm ✏️, chọn *Version: New version* rồi *Deploy*. Làm vậy thì link `/exec` giữ nguyên, không phải sửa lại config.

> Ai có link `/exec` cũng gửi được dữ liệu vào Sheet, nên đừng đăng link này công khai ngoài website. Bản thân Sheet vẫn riêng tư: chỉ người được chia sẻ mới xem được. Trong Sheet có tên, tuổi, email và câu trả lời liên quan đến sức khỏe, nên hãy chỉ chia sẻ cho người trong nhóm cần dùng.

### B. Google Analytics 4 (khoảng 10 phút)

1. Vào https://analytics.google.com, chọn *Admin › Create › Property*. Đặt tên `RE:SET`, *Reporting time zone* là Vietnam, *Currency* là VND.
2. Chọn *Data streams › Web*, nhập link web (ví dụ `https://reset-adhd.vercel.app`), rồi *Create stream*. Copy **Measurement ID** (`G-XXXXXXXXXX`) và dán vào `gaId` trong `js/config.js`.
3. Để xem được các thông số riêng của web, vào *Admin › Custom definitions › Create custom dimension* (*Scope: Event*) và tạo lần lượt: `section`, `stage`, `heard_from`, `ended_at`, `level`. Sau đó sang tab *Custom metrics* tạo `seconds` (*Unit: Seconds*).
4. Kiểm tra: mở web, vào *Reports › Realtime* sẽ thấy chính mình. Các báo cáo khác thường cập nhật sau 24–48 giờ.

Các sự kiện web gửi lên GA4:

| Sự kiện | Khi nào | Thông số |
|---|---|---|
| `section_view` | Lần đầu xem một phần trong lượt truy cập | `section`: Trang đầu, Minigame, RE:FOCUS – (tên tab), RE:NEWS, Về RE:SET |
| `game_start` | Gửi form người chơi | `heard_from` |
| `game_stage_complete` | Qua một chặng | `stage` (1–5), `seconds` |
| `game_complete` | Tới màn kết quả | `ended_at` (`ctx` / `dur` / `full`), `level` |
| `feedback_sent` | Gửi cảm nhận | – |

Muốn xem số người rơi rớt qua từng chặng: vào *Explore › Funnel exploration*, đặt các bước `game_start` → `game_stage_complete` (stage = 1) → … (stage = 5) → `game_complete`.

## Ghi chú
- Tiến trình chơi vẫn lưu trên trình duyệt người chơi (localStorage) để tải lại trang không bị mất. Dữ liệu chỉ gửi đi khi đã điền `sheetEndpoint` / `gaId` (mục 4).
- Mục tiêu đo lường: **1.000 lượt tiếp cận** xem ở GA4 (*Reports › Engagement*) hoặc đếm số *Mã người xem* khác nhau trong `LuotTruyCap`; **200 người hoàn thành** là số dòng `Hoàn thành = Có` trong `NguoiChoi`.
