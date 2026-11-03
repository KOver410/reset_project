/* ===== Cấu hình: sửa các dòng này trước khi deploy ===== */
const CONFIG = {
  facebookUrl: "https://www.facebook.com/reset.adhd.project",
  tiktokUrl: "https://www.tiktok.com/@reset.adhd.project",
  dataLibraryUrl: "",              // link "Kho dữ liệu RE:FOCUS" (Google Drive, Notion...)
  gaId: "G-0YF56YDQY4",                      // Google Analytics 4, vd: "G-XXXXXXXXXX" (README mục 4)
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbyQ9-MDOwW_dF5tKYdqn3upk2VN9kWbwRzZK6rpIDlzD9At2dbEH6vZ53DiVetwwq4gqA/exec",             // link Web app của Google Apps Script, vd: "https://script.google.com/macros/s/xxxx/exec" (README mục 4)
  sourceOptions: ["Facebook", "TikTok", "Bạn bè / người quen", "Booth sự kiện", "Thầy cô / nhà trường", "Khác"],  // lựa chọn "Bạn biết RE:SET qua đâu?"; giữ "Khác" ở cuối để người chơi ghi rõ
  hideSections: ["refocus", "renews"],  // ẩn phần trên trang (kèm link menu/nút trỏ tới): "refocus" = RE:FOCUS, "renews" = RE:NEWS. Để [] để hiện lại
  smoothScroll: true,              // cuộn mượt bằng chuột/touchpad
  motion: "always"                 // "always": luôn chạy hiệu ứng; "auto": tắt hiệu ứng nếu máy người xem bật "giảm chuyển động" (tắt Animation effects trên Windows)
};
