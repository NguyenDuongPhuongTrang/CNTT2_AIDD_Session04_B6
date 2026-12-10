# Lời giao cho từng bước

Họ tên: Nguyễn Dương Phương Trang
Lớp: CNTT2

Mỗi bước một khung bốn phần, nhỏ hơn khung tổng ở `THIET_KE.md`. Khung bước sau phải nói rõ bước trước đã xong những gì (đó là phần Bối cảnh của nó). Tiêu chí mỗi bước 3 đến 6 gạch. Commit khung của bước **trước khi giao** (`Yêu cầu bước K`); đã commit thì không sửa khối `text` đó nữa, câu sửa gửi thêm cho agent thì ghi vào nhật ký.

## Bước 1

```text
Mục tiêu: Cập nhật lệnh `add` trong `todo.js` để hỗ trợ tùy chọn `--han <YYYY-MM-DD>` ở cuối lệnh, kiểm tra ngày hợp lệ có thật trên lịch và lưu trường `due`.

Bối cảnh: App Todo chạy bằng Node 22 qua `todo.js` ở thư mục gốc, hiện có ba lệnh `add`, `list`, `done`, dữ liệu lưu trong `todos.json` (`{ nextId, tasks }`). Hiện mỗi việc gồm `id`, `title`, `done`. Khi lỗi, app in một dòng ra stderr qua `fail()` và thoát mã 1.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. `--han <ngày>` luôn nằm ở cuối lệnh, phần đứng trước là tên việc (có thể nhiều từ không nháy, không được rỗng). Việc không có `--han` phải chạy y như cũ và tuyệt đối không có trường `due` trong `todos.json`. Ngày phải đúng định dạng `YYYY-MM-DD` và có thật trên lịch. Ba lệnh cũ (`add` thường, `list`, `done`) giữ nguyên.

Tiêu chí hoàn thành:
- Thêm việc có hạn nhiều từ không dấu nháy: chạy `node todo.js add Gửi lịch demo --han 2026-12-21` in `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)` và lưu `due: "2026-12-21"` trong `todos.json`.
- Thêm việc không có `--han`: chạy `node todo.js add Việc thường` in đúng `Đã thêm #2: Việc thường` và object việc đó không có trường `due`.
- Ngày sai định dạng: chạy `node todo.js add A --han 20-12-2026` in một dòng nêu lý do, thoát mã 1 và giữ nguyên `todos.json`.
- Ngày không có thật trên lịch: chạy `node todo.js add A --han 2026-02-30` in một dòng nêu lý do, thoát mã 1 và giữ nguyên `todos.json`.
- Thiếu giá trị sau `--han`: chạy `node todo.js add A --han` in một dòng nêu lý do, thoát mã 1 và giữ nguyên `todos.json`.
```

## Bước 2

```text
Mục tiêu: Cập nhật lệnh `list` trong `todo.js` để hiển thị `(hạn <ngày>)` cho việc có trường `due`, đồng thời giữ tương thích hoàn toàn với việc không có hạn và dữ liệu cũ.

Bối cảnh: App Todo chạy bằng Node 22 qua `todo.js`. Ở Bước 1, lệnh `add` đã hỗ trợ `--han <YYYY-MM-DD>` và lưu trường `due` (chuỗi ngày) vào từng việc có hạn trong `todos.json`; việc không hạn và dữ liệu cũ (`mau_du_lieu/todos_cu.json`) không có trường `due`. Hiện `list` đang in `#<số> [ ] <tên>` hoặc `#<số> [x] <tên>`.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. Việc có hạn phải in `#<số> [ ] <tên> (hạn <ngày>)` (hoặc `[x]` nếu đã xong). Việc không có `due` và dữ liệu cũ phải in y như trước, không được in `(hạn undefined)` hay sập. Lệnh `done` không được làm mất trường `due`. Không sửa đổi `todos.json` khi chạy `list`.

Tiêu chí hoàn thành:
- Có việc #1 có hạn (`2026-12-20`) và #2 không hạn: chạy `node todo.js list` in `#1 [ ] A (hạn 2026-12-20)` và `#2 [ ] B`.
- Đánh dấu xong việc có hạn: chạy `node todo.js done 1`, trường `due` trong `todos.json` vẫn còn `"2026-12-20"` và `node todo.js list` in `#1 [x] A (hạn 2026-12-20)`.
- Dữ liệu cũ không có trường `due`: chép `mau_du_lieu/todos_cu.json` thành `todos.json` rồi chạy `node todo.js list` in đúng `#1 [ ] Đặt phòng họp`, `#2 [x] Gửi lịch demo`, `#3 [ ] Soát lại báo cáo tuần`.
- Chạy `node todo.js add "A" --han 2026-12-20` và `node todo.js add "B"` vẫn cho kết quả đúng như Bước 1.
```

## Bước 3

```text
Mục tiêu: Thêm lệnh `due [<ngày>]` vào `todo.js` để liệt kê các việc chưa xong có hạn đến hoặc quá `<ngày>` (mặc định là ngày hôm nay của máy).

Bối cảnh: App Todo chạy bằng Node 22 qua `todo.js`. Qua Bước 1 và Bước 2, app đã có hàm `parseDate` kiểm `YYYY-MM-DD` có thật trên lịch, lệnh `add --han` lưu trường `due`, và `list` hiển thị `(hạn <ngày>)` cho việc có `due` đồng thời tương thích dữ liệu cũ không có `due`.

Ràng buộc: Chỉ sửa `todo.js`. Không cài gói npm. Chỉ lọc các việc chưa xong (`!t.done`), có trường `due`, và `t.due <= targetDate`. Xếp theo `due` tăng dần, cùng `due` thì `id` nhỏ trước. Mỗi dòng in `#<số> [ ] <tên> (hạn <ngày>)`, riêng việc quá hạn (`t.due < targetDate`) in `#<số> [ ] <tên> (hạn <ngày>, quá hạn)`. Không truyền ngày thì dùng ngày hôm nay theo giờ địa phương của máy (không dùng UTC). `due` chỉ đọc, tuyệt đối không ghi đè hoặc tạo `todos.json`; giữ nguyên `add`, `list`, `done`.

Tiêu chí hoàn thành:
- Lọc, sắp xếp và quá hạn: có việc #1 hạn `2026-12-18`, #2 hạn `2026-12-20`, #3 không hạn, #4 hạn `2026-12-18`, #5 hạn `2026-12-30`, #6 đã xong hạn `2026-12-15`; chạy `node todo.js due 2026-12-20` in đúng 3 dòng theo thứ tự `#1 ... (hạn 2026-12-18, quá hạn)`, `#4 ... (hạn 2026-12-18, quá hạn)`, `#2 ... (hạn 2026-12-20)`.
- Loại bỏ việc đã xong và không hạn: chạy `node todo.js due 2026-12-31` không in việc #6 (đã xong) và không in việc #3 (không hạn).
- Không có việc đến hạn: chạy `node todo.js due 2026-12-01` in đúng `Không có việc đến hạn.` và thoát mã 0.
- Mặc định ngày hôm nay: thêm việc có hạn đúng ngày hôm nay của máy, chạy `node todo.js due` in việc đó với `(hạn <hôm_nay>)` (không có `, quá hạn`) và mã 0.
- Ngày sai ở `due`: chạy `node todo.js due 2026-13-40` và `node todo.js due abc` đều in một dòng nêu lý do và thoát mã 1.
- Chỉ đọc dữ liệu: sau khi chạy `node todo.js due 2026-12-31`, nội dung `todos.json` giữ nguyên hoàn toàn và `node todo.js list` vẫn chạy như Bước 2.
```
