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
js/smooth-scroll.js    ← cuộn mượt (quán tính chuột/touchpad, trượt tới link neo)
js/effects.js          ← reveal khi cuộn, parallax, thanh tiến trình, menu tự đánh dấu, nút lên đầu trang
js/main.js             ← khởi động
assets/                ← logo
```

Vẫn là web tĩnh, không cần build — mở thẳng `index.html` hoặc deploy cả thư mục.

**Hiệu ứng cuộn:** cuộn chuột có quán tính, link menu trượt mượt tới mục, các khối hiện dần khi cuộn tới, sợi len ở hero vẽ dần + parallax, menu gạch chân mục đang xem, thanh tiến trình đỏ trên cùng, nút ↑ có vòng tiến trình. Mặc định (`motion: "always"` trong `js/config.js`) hiệu ứng luôn chạy, kể cả khi máy người xem tắt *Animation effects*; đổi thành `"auto"` để tôn trọng cài đặt *giảm chuyển động* của hệ điều hành. Muốn tắt riêng cuộn quán tính: `smoothScroll: false`.

## 1. Sửa cấu hình (trước khi deploy)

Mở `js/config.js`:

| Mục | Ý nghĩa |
|---|---|
| `facebookUrl` | Link fanpage Facebook của RE:SET |
| `tiktokUrl` | Đã điền sẵn `@reset.adhd.project` |
| `dataLibraryUrl` | Link "Kho dữ liệu RE:FOCUS" (Drive/Notion) — cũng dùng cho QR in trên guidebook |
| `feedbackEndpoint` | Để nhận góp ý cuối minigame: tạo form miễn phí tại formspree.io, dán link dạng `https://formspree.io/f/xxxx` |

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

## Ghi chú
- Tiến trình chơi lưu trên trình duyệt người chơi (localStorage), không gửi đi đâu.
- Đo lường mục tiêu (1.000 lượt tiếp cận, 200 người hoàn thành…): bật *Analytics* của Netlify/Vercel, hoặc gắn Google Analytics vào `<head>`.
