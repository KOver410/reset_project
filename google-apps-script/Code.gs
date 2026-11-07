/**
 * RE:SET – nhận dữ liệu từ website và ghi vào Google Sheet.
 * Cách cài: README.md mục 4. Dán toàn bộ file này vào Extensions › Apps Script của Google Sheet, rồi Deploy › Web app.
 *
 * Mỗi request: { items: [ { type: "visit" | "player" | "stage" | "result", data: { "<tên cột>": giá trị } } ] }
 * Dòng đã có (cùng khoá) thì cập nhật các cột được gửi, chưa có thì thêm dòng mới.
 */

const SHEETS = {
  visit: {
    name: 'LuotTruyCap',
    key: ['Mã lượt truy cập'],
    dates: ['Bắt đầu'],
    extra: /^RE:FOCUS – .{1,60} \(giây\)$/,   // tab con RE:FOCUS mới được tự thêm cột
    cols: ['Cập nhật lúc', 'Mã lượt truy cập', 'Mã người xem', 'Lần truy cập thứ', 'Bắt đầu', 'Thiết bị', 'Nguồn truy cập',
      'Số phần đã xem', 'Tổng thời gian (giây)', 'Trang đầu (giây)', 'Minigame (giây)', 'Mạng xã hội nói gì (giây)', 'Hành trình (giây)',
      'RE:FOCUS – Tổng quan (giây)', 'RE:FOCUS – Phân loại (giây)', 'RE:FOCUS – Hiểu lầm & thực tế (giây)',
      'RE:FOCUS – Tìm hỗ trợ (giây)', 'RE:FOCUS – Nguồn tham khảo (giây)', 'RE:NEWS (giây)', 'Về RE:SET (giây)'],
  },
  player: {
    name: 'NguoiChoi',
    key: ['Mã lượt chơi'],
    dates: ['Thời gian đăng ký'],
    cols: ['Cập nhật lúc', 'Mã lượt chơi', 'Mã người xem', 'Thời gian đăng ký', 'Họ tên', 'Tuổi', 'Email', 'Biết dự án qua',
      'Thiết bị', 'Số chặng đã qua', 'Hoàn thành'],
  },
  stage: {
    name: 'ChangChoi',
    key: ['Mã lượt chơi', 'Chặng'],
    dates: ['Vào chặng lúc', 'Qua chặng lúc'],
    cols: ['Cập nhật lúc', 'Mã lượt chơi', 'Họ tên', 'Chặng', 'Tên chặng', 'Vào chặng lúc', 'Qua chặng lúc',
      'Thời gian chơi (giây)', 'Lựa chọn', 'Kết quả chặng'],
  },
  result: {
    name: 'KetQua',
    key: ['Mã lượt chơi'],
    dates: ['Hoàn thành lúc'],
    cols: ['Cập nhật lúc', 'Mã lượt chơi', 'Họ tên', 'Tuổi', 'Biết dự án qua', 'Hoàn thành lúc', 'Kết thúc ở',
      'Số chặng đã chơi', 'Tổng thời gian (giây)', 'Thẻ đã chọn', 'Thẻ đi hết hành trình', 'Mức độ ảnh hưởng', 'Cảm nhận'],
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const body = JSON.parse(e.postData.contents);
    (Array.isArray(body && body.items) ? body.items : []).slice(0, 10).forEach(function (it) {
      const def = SHEETS[it && it.type];
      if (def && it.data) upsert(def, it.data);
    });
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/* mở link Web app trên trình duyệt để kiểm tra đã deploy đúng */
function doGet() {
  return json({ ok: true, app: 'RE:SET' });
}

/* chạy thử 1 lần trong trình soạn Apps Script (nút Run) để cấp quyền và tạo sẵn 4 trang tính */
function setup() {
  Object.keys(SHEETS).forEach(function (k) { sheetOf(SHEETS[k]); });
}

function upsert(def, data) {
  const sh = sheetOf(def);
  const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];

  const row = { 'Cập nhật lúc': new Date() };
  Object.keys(data).forEach(function (c) {
    if (def.cols.indexOf(c) < 0 && !(def.extra && def.extra.test(c))) return;
    row[c] = clean(c, data[c], def);
    if (head.indexOf(c) < 0) {
      head.push(c);
      sh.getRange(1, head.length).setValue(c).setFontWeight('bold');
    }
  });
  if (def.key.some(function (k) { return row[k] === undefined || row[k] === ''; })) return;

  const r = findRow(sh, head, def.key, row);
  if (r > 0) {
    const line = sh.getRange(r, 1, 1, head.length).getValues()[0];
    head.forEach(function (h, i) { if (h in row) line[i] = row[h]; });
    sh.getRange(r, 1, 1, head.length).setValues([line]);
  } else {
    sh.appendRow(head.map(function (h) { return h in row ? row[h] : ''; }));
  }
}

function findRow(sh, head, keys, row) {
  const n = sh.getLastRow() - 1;
  if (n < 1) return -1;
  const cols = keys.map(function (k) { return head.indexOf(k); });
  const want = keys.map(function (k) { return String(row[k]); });
  const vals = sh.getRange(2, 1, n, head.length).getValues();
  for (let i = n - 1; i >= 0; i--) {
    if (cols.every(function (c, j) { return String(vals[i][c]) === want[j]; })) return i + 2;
  }
  return -1;
}

function sheetOf(def) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(def.name);
  if (!sh) {
    sh = ss.insertSheet(def.name);
    sh.getRange(1, 1, 1, def.cols.length).setValues([def.cols]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

/* thời gian (ms) → Date; chữ: cắt ngắn và chặn công thức (=, +, -, @) để tránh chèn công thức vào Sheet */
function clean(col, v, def) {
  if (def.dates.indexOf(col) >= 0 && typeof v === 'number') return new Date(v);
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  let s = String(v == null ? '' : v).slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
