# Thiết kế: thêm "hạn của việc" cho app Todo

Họ tên: Nguyễn Dương Phương Trang
Lớp: CNTT2

Đọc `HOP_DONG_V2.md` trước. Điền cả bốn mục. Mục 1 và 2 viết **trước khi giao bất cứ việc gì** cho agent.

## 1. Khung tổng cho cả tính năng

Khung này nói về tính năng nhìn từ xa (chưa tách bước). Tiêu chí hoàn thành 6 đến 10 gạch, mỗi gạch là một lệnh cộng kết quả mong đợi, phải có cả dữ liệu cũ và các trường hợp lỗi.

```text
Mục tiêu: Bổ sung tính năng "hạn của việc" cho app Todo theo HOP_DONG_V2.md, gồm thêm hạn cho `add --han`, hiển thị hạn ở `list`, và thêm lệnh `due [<ngày>]`.

Bối cảnh: App Todo chạy bằng Node 22 trong terminal qua `todo.js` ở thư mục gốc của dự án, hiện có ba lệnh `add`, `list`, `done` và lưu dữ liệu trong `todos.json` cùng thư mục. Hệ thống đã có dữ liệu cũ ở `mau_du_lieu/todos_cu.json` (các việc chưa có trường `due`). Ngày hợp lệ dùng định dạng `YYYY-MM-DD` và phải có thật trên lịch; khi lỗi app in một dòng ra stderr, thoát mã 1 và giữ nguyên dữ liệu.

Ràng buộc: Chỉ sửa `todo.js`. Chỉ dùng mô-đun có sẵn của Node, không cài gói npm. Giữ nguyên ba lệnh cũ (`add` không `--han`, `list` với việc không hạn và dữ liệu cũ, `done`) và không gắn trường `due` cho việc không hạn. Lệnh `due` chỉ đọc dữ liệu, không được ghi vào `todos.json`.

Tiêu chí hoàn thành:
- Thêm việc có hạn nhiều từ không nháy: `node todo.js add Gửi lịch demo --han 2026-12-21` in `Đã thêm #1: Gửi lịch demo (hạn 2026-12-21)` và lưu `due: "2026-12-21"` trong `todos.json`.
- Thêm việc không hạn: `node todo.js add Việc thường` in `Đã thêm #2: Việc thường` và việc đó không có trường `due` trong `todos.json`.
- Ngày sai hoặc thiếu giá trị sau `--han`: `node todo.js add A --han 2026-02-30` (và `20-12-2026`, hoặc thiếu ngày sau `--han`) in một dòng nêu lý do, thoát mã 1 và giữ nguyên `todos.json`.
- Hiển thị hạn và giữ tương thích dữ liệu cũ: `node todo.js list` in `#1 [ ] Gửi lịch demo (hạn 2026-12-21)` cho việc có hạn, giữ nguyên `#2 [ ] Việc thường`, và đọc đúng `mau_du_lieu/todos_cu.json` không sập.
- Đánh dấu xong việc có hạn: `node todo.js done 1` in `Đã xong #1: Gửi lịch demo`, sau đó `node todo.js list` vẫn hiện `#1 [x] Gửi lịch demo (hạn 2026-12-21)`.
- Lọc việc đến hạn và quá hạn: `node todo.js due 2026-12-20` chỉ in các việc chưa xong có hạn `<= 2026-12-20`, xếp theo hạn tăng rồi đến số nhỏ trước, và gắn `, quá hạn` cho việc có hạn `< 2026-12-20`.
- Mặc định hôm nay và không có việc đến hạn: `node todo.js due` dùng ngày hôm nay của máy; khi không có việc thỏa điều kiện (`node todo.js due 2026-12-01`), in `Không có việc đến hạn.` và thoát mã 0.
- Lỗi ngày ở `due` và chỉ đọc dữ liệu: `node todo.js due 2026-13-40` in một dòng nêu lý do, thoát mã 1; sau mọi lệnh `due`, nội dung `todos.json` không đổi.
```

## 2. Chia thành ba bước

Mỗi bước phải: (a) làm xong thì app **vẫn chạy được** và kiểm được ngay, (b) nhỏ đủ để đọc hết diff trong vài phút, (c) có lệnh kiểm riêng. Bước sau dựa trên bước trước.

| Bước | Việc làm | Lệnh kiểm (nêu kết quả mong đợi) | Vì sao đặt ở thứ tự này |
|---|---|---|---|
| 1 | Hỗ trợ `--han <YYYY-MM-DD>` ở cuối lệnh `add`, kiểm tra ngày hợp lệ có thật và lưu trường `due` vào `todos.json` (việc không `--han` giữ nguyên không có `due`). | `node kiem_tra.js 1` đạt 10/10; `node todo.js add "Họp" --han 2026-12-20` in `Đã thêm #1: Họp (hạn 2026-12-20)`; `node todo.js add A --han 2026-02-30` thoát mã 1. | Cần có dữ liệu mang trường `due` chuẩn xác trước thì `list` và `due` ở các bước sau mới có dữ liệu thật để đọc và kiểm. |
| 2 | Cập nhật `list` in thêm `(hạn <ngày>)` cho việc có `due` (kể cả đã xong `[x]`), giữ nguyên việc không có `due` và dữ liệu cũ `todos_cu.json`. | `node kiem_tra.js 2` đạt 14/14; `node todo.js list` in `#1 [ ] Họp (hạn 2026-12-20)` và giữ nguyên định dạng trên `mau_du_lieu/todos_cu.json`. | Sau khi `add` lưu được `due`, nâng cấp `list` giúp quan sát trực tiếp hạn trên terminal và đảm bảo không phá dữ liệu cũ trước khi viết lệnh truy vấn mới. |
| 3 | Thêm lệnh `due [<ngày>]` lọc việc chưa xong có hạn `<= <ngày>` (mặc định hôm nay theo giờ máy), xếp tăng theo hạn rồi theo số, gắn `, quá hạn` nếu `< <ngày>`, chỉ đọc dữ liệu. | `node kiem_tra.js 3` đạt 20/20; `node todo.js due 2026-12-20` in đúng thứ tự và nhãn quá hạn; `node todo.js due 2026-13-40` thoát mã 1; `todos.json` không đổi. | `due` phụ thuộc vào dữ liệu `due` từ Bước 1 và quy ước định dạng của Bước 2, tách cuối cùng để tập trung kiểm lọc, sắp xếp và quá hạn. |

## 3. Cách giao cho Antigravity cho từng bước

Với mỗi bước chọn **chế độ** (Fast hay Planning) và **mức hỏi trước** (xin duyệt từng lệnh, duyệt từng thay đổi tệp), kèm lý do ngắn. Bước nào dễ lệch hơn thì cần duyệt kỹ hơn.

| Bước | Chế độ | Mức hỏi trước | Lý do |
|---|---|---|---|
| 1 | Fast | Xin duyệt từng lệnh terminal và từng thay đổi tệp | Phạm vi gọn trong hàm `add` và hàm kiểm ngày, nhưng dễ lỗi ở ngày giả (`2026-02-30`) và tách `--han` ở cuối nên cần đọc kỹ diff trước khi Accept. |
| 2 | Fast | Xin duyệt từng lệnh terminal và từng thay đổi tệp | Chỉ sửa vài dòng ở `list` và kiểm tra tính tương thích `todos_cu.json`; Fast cho kết quả nhanh và vẫn kiểm soát chặt diff. |
| 3 | Planning | Xin duyệt từng lệnh terminal và từng thay đổi tệp | Lệnh `due` có nhiều điều kiện ghép (chưa xong, có hạn, `<=` vs `<`, sắp xếp 2 tiêu chí, ngày hôm nay theo giờ địa phương, chỉ đọc); dùng Planning để chốt hướng trước khi sửa. |

## 4. Rủi ro đoán trước

Ghi **ít nhất 4 chỗ** bạn đoán agent dễ làm sai hoặc làm thừa trong tính năng này, và cách bạn sẽ phát hiện từng chỗ (lệnh nào, thấy gì). Cuối bài, bạn so với thực tế ở `TONG_KET.md`.

| Chỗ dễ sai | Vì sao tôi đoán vậy | Cách phát hiện (lệnh và kết quả) |
|---|---|---|
| Kiểm ngày bằng `new Date(s)` làm lọt ngày không có thật như `2026-02-30` | JavaScript tự cuộn `2026-02-30` thành `2026-03-02` thay vì trả `Invalid Date` nếu không so ngược năm/tháng/ngày. | Chạy `node todo.js add "A" --han 2026-02-30` (hoặc `node kiem_tra.js 1`): phải in 1 dòng lỗi, thoát mã 1 và `todos.json` không đổi. |
| Lấy ngày hôm nay bằng `toISOString().slice(0, 10)` bị lệch ngày theo múi giờ UTC | Giờ địa phương Việt Nam là UTC+7; từ 00:00 đến 06:59 sáng, ngày UTC vẫn là hôm qua nên `due` không tham số sẽ sai ngày. | Chạy `node kiem_tra.js 3` (tình huống `due không đưa ngày`) và đối chiếu ngày tạo việc với `new Date()` địa phương. |
| Gắn `due: null` hoặc làm thay đổi định dạng in dữ liệu cũ ở `list` | Agent có thể chuẩn hóa object task luôn có khóa `due` hoặc nối thêm chuỗi `undefined` khi `t.due` không tồn tại. | Kiểm tra `todos.json` sau `node todo.js add "B"` (không được có khóa `"due"`) và chạy `node todo.js list` trên `todos_cu.json` so với `ban_luu_b2.txt`. |
| Lệnh `due` gắn nhầm `, quá hạn` cho việc đúng hạn (`<=` thay vì `<`), hoặc không xử lý tên nhiều từ không nháy trước `--han` | Nhầm giữa điều kiện lọc (`<= targetDate`) và điều kiện quá hạn (`< targetDate`), hoặc chỉ lấy `args[0]` làm tên việc. | Chạy `node todo.js due 2026-12-20` với việc có hạn `2026-12-20` (không được có `, quá hạn`) và `node todo.js add Gửi lịch demo --han 2026-12-21` (tên phải đủ 3 từ). |
| Agent tự thêm tệp ngoài phạm vi (như `README.md`) hoặc dùng gói ngoài | Thói quen bổ sung tài liệu hướng dẫn khi thêm cờ và lệnh mới. | Chạy `git status --short` và `git diff --stat`: chỉ được phép thấy `todo.js` thay đổi. |
