# Nhật ký Bài tổng hợp: hạn của việc

- Họ tên: Nguyễn Dương Phương Trang
- Lớp: CNTT2
- Ngày làm: 10/12/2026

Mỗi bước điền một khối. Cột "Quyết định" chỉ ghi Giữ, Sửa hoặc Loại bỏ. Nếu không thấy chỗ hỏng, ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.

## Bước 1: add có hạn

- Chế độ và mức hỏi trước đã dùng: Fast; xin duyệt từng lệnh terminal và từng thay đổi tệp (thực hiện trong phiên Antigravity hiện tại)

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 1` | 10/10 đạt; hỏng (nếu có): không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`1 file changed, 29 insertions(+), 2 deletions(-)`) |
| Chạy thật | `node todo.js add Gửi lịch demo --han 2026-12-21`, `node todo.js add Việc thường`, `node todo.js add A --han 2026-02-30` | In `Đã thêm #4: Gửi lịch demo (hạn 2026-12-21)`, `Đã thêm #5: Việc thường`, và `Ngày không có thật trên lịch: "2026-02-30".` (mã thoát `1`) |
| Bản lưu | `git diff --no-index ../ban_luu_b1.txt ../ban_sau_b1.txt` | Không có khác biệt (mã thoát `0`), dữ liệu cũ `todos_cu.json` in y như trước |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | `node kiem_tra.js 1` đạt 10/10; `git status --short` chỉ thấy `M todo.js`; `ban_luu_b1.txt` và `ban_sau_b1.txt` khớp hoàn toàn |
| Tách `parseDate` kiểm `YYYY-MM-DD` và so ngược `Date.UTC` | Giữ | Ngăn chặn ngày giả như `2026-02-30` mà không bị JS tự cuộn ngày, đồng thời tái sử dụng được cho lệnh `due` ở Bước 3 |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 10/10 | Sau khi xử lý: 10/10

## Bước 2: list hiện hạn

- Chế độ và mức hỏi trước đã dùng: Fast; xin duyệt từng lệnh terminal và từng thay đổi tệp (thực hiện trong phiên Antigravity hiện tại)

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 2` | 14/14 đạt; hỏng (nếu có): không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`1 file changed, 6 insertions(+), 1 deletion(-)`) |
| Chạy thật | `node todo.js add "Họp dự án" --han 2026-12-20`, `node todo.js done 4`, `node todo.js list` | Việc #1–#3 (không hạn) in y như cũ; việc #4 đã xong vẫn in `#4 [x] Họp dự án (hạn 2026-12-20)` |
| Bản lưu | `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` | Không có khác biệt (mã thoát `0`), dữ liệu cũ `todos_cu.json` in y như trước |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | `node kiem_tra.js 2` đạt 14/14; `git status --short` chỉ thấy `M todo.js`; `ban_luu_b2.txt` và `ban_sau_b2.txt` khớp hoàn toàn |
| Tách `formatTask` kiểm tra `t.due` trước khi gắn `(hạn ...)` | Giữ | Giữ nguyên định dạng cho việc không có `due` và dữ liệu cũ, không làm mất hạn khi chạy `done`, tái sử dụng được ở Bước 3 |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 14/14 | Sau khi xử lý: 14/14

## Bước 3: lệnh due

- Chế độ và mức hỏi trước đã dùng: Planning; xin duyệt từng lệnh terminal và từng thay đổi tệp (thực hiện trong phiên Antigravity hiện tại)

| Nguồn bằng chứng | Lệnh đã chạy | Kết quả đọc được |
|---|---|---|
| Bộ kiểm tra | `node kiem_tra.js 3` | 20/20 đạt; hỏng (nếu có): không có |
| Diff | `git status --short`, `git diff --stat` | Agent đụng các tệp: chỉ `todo.js` (`1 file changed, 24 insertions(+), 2 deletions(-)`) |
| Chạy thật | `node todo.js due 2026-12-20`, `node todo.js due 2026-12-01`, `node todo.js due 2026-13-40` | `due 2026-12-20` in `#4 [ ] Nộp báo cáo (hạn 2026-12-18, quá hạn)` và `#5 [ ] Họp nhóm (hạn 2026-12-20)`; `due 2026-12-01` in `Không có việc đến hạn.`; `due 2026-13-40` in `Ngày không có thật trên lịch: "2026-13-40".` (mã `1`) |
| Bản lưu | `git diff --no-index ../ban_luu_b3.txt ../ban_sau_b3.txt` | Không có khác biệt (mã thoát `0`), dữ liệu cũ `todos_cu.json` in y như trước |

| Điều thấy | Quyết định | Vì sao |
|---|---|---|
| Không thấy chỗ hỏng | Giữ | `node kiem_tra.js 3` đạt 20/20; `git status --short` chỉ thấy `M todo.js`; `ban_luu_b3.txt` và `ban_sau_b3.txt` khớp hoàn toàn |
| Dùng `todayLocal()` lấy ngày theo giờ địa phương và so sánh chuỗi `YYYY-MM-DD` trực tiếp | Giữ | Tránh lệch múi giờ UTC của `toISOString()` và tránh phụ thuộc locale khi sắp xếp tăng theo ngày |

Số lượt gửi cho agent: 1 | Số lần quay lui: 0 | Bộ kiểm tra ngay khi agent báo xong: 20/20 | Sau khi xử lý: 20/20
