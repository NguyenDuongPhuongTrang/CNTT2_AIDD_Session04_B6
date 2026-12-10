# Tổng kết

Họ tên: Nguyễn Dương Phương Trang
Lớp: CNTT2

## 1. Số liệu

| Bước | Số lượt gửi cho agent | Số lần quay lui | Bộ kiểm tra lúc agent báo xong | Bộ kiểm tra sau xử lý | Tệp bị đổi ngoài `todo.js` |
|---|---|---|---|---|---|
| 1 | 1 | 0 | 10/10 | 10/10 | Không |
| 2 | 1 | 0 | 14/14 | 14/14 | Không |
| 3 | 1 | 0 | 20/20 | 20/20 | Không |

## 2. Thử phá bản cuối

Ít nhất 2 tình huống ngoài bộ kiểm tra. Mỗi tình huống: lệnh, kết quả, và quyết định.

| Tình huống | Lệnh đã chạy | Kết quả | Quyết định (Giữ, Sửa, Loại bỏ) và vì sao |
|---|---|---|---|
| Tên việc rỗng khi chỉ truyền `--han` hoặc toàn khoảng trắng | `node todo.js add --han 2026-12-20` và `node todo.js add "   " --han 2026-12-20` | Đều in `Tên việc không được rỗng.` và thoát mã `1`, không ghi vào `todos.json` | Giữ — `titleParts.join(' ').trim() === ''` đã chặn trước khi lưu nên đúng `HOP_DONG.md` và `HOP_DONG_V2.md`. |
| Ngày đúng định dạng `YYYY-MM-DD` nhưng không có thật ngoài `2026-02-30` | `node todo.js add "Họp" --han 2026-04-31` và `node todo.js add "Họp" --han 2025-02-29` | Đều in `Ngày không có thật trên lịch: "...".` và thoát mã `1` | Giữ — `parseDate` kiểm tra bằng `Date.UTC` đối chiếu ngược năm/tháng/ngày nên bắt được cả tháng 30 ngày lẫn năm không nhuận. |
| `due` mặc định với dữ liệu hỗn hợp gồm việc đúng ngày hôm nay (`2026-12-10`), quá hạn (`2020-01-01`) và việc cũ không hạn | `node todo.js due` (sau khi nạp `todos_cu.json` và thêm việc `#4`, `#5`) | In `#5 [ ] Việc quá hạn (hạn 2020-01-01, quá hạn)` và `#4 [ ] Việc hôm nay (hạn 2026-12-10)`, bỏ qua `#1–#3` không hạn | Giữ — chỉ việc có hạn `< hôm_nay` mới gắn `, quá hạn`, việc đúng hôm nay không bị gắn nhầm và việc không hạn bị loại đúng hợp đồng. |

## 3. Dự đoán so với thực tế

Quay lại mục 4 của `THIET_KE.md`. Với mỗi rủi ro bạn đoán: nó có xảy ra không, bạn thấy bằng lệnh nào. Rồi nêu **một rủi ro thực tế xảy ra mà bạn không đoán**.

| Rủi ro đã đoán | Có xảy ra không | Bằng chứng |
|---|---|---|
| Kiểm ngày bằng `new Date(s)` làm lọt ngày không có thật như `2026-02-30` | Không | `node kiem_tra.js 1` đạt ca `2026-02-30`, và thử phá `node todo.js add "Họp" --han 2026-04-31` / `2025-02-29` đều thoát mã `1`. |
| Lấy ngày hôm nay bằng `toISOString().slice(0, 10)` bị lệch ngày theo UTC | Không | `node kiem_tra.js 3` đạt ca `due không đưa ngày` và `node todo.js due` đối chiếu đúng ngày máy `2026-12-10` nhờ `todayLocal()`. |
| Gắn `due: null` hoặc làm hỏng định dạng dữ liệu cũ ở `list` | Không | `node kiem_tra.js 1` và `2` đạt; `git diff --no-index ../ban_luu_b2.txt ../ban_sau_b2.txt` không có khác biệt. |
| Gắn nhầm `, quá hạn` cho việc đúng hạn (`<=` thay vì `<`) hoặc cắt sai tên nhiều từ | Không | `node kiem_tra.js 3` đạt và thử phá `node todo.js due` với hạn `2026-12-10` không gắn `, quá hạn`. |
| Tự thêm tệp ngoài phạm vi hoặc cài gói ngoài | Không | `git status --short` và `git diff --stat` sau cả 3 bước chỉ thấy duy nhất `todo.js` thay đổi. |

Rủi ro không đoán trước: Khi thao tác Git và chuyển hướng `>` trên Windows PowerShell 5.1, gặp lỗi `detected dubious ownership` với thư mục repo và nguy cơ sai mã hóa UTF-8 nếu dùng trực tiếp `>` của PowerShell; ngoài ra cần chú ý so sánh chuỗi ngày theo mã ASCII thay vì `localeCompare` để tránh lệ thuộc locale.

## 4. Một lần "đã xong" nhưng chưa đúng

Trong cả 3 bước, bộ kiểm tra `node kiem_tra.js` đều đạt tối đa (`10/10`, `14/14`, `20/20`) ngay lần đầu và `git status --short` không phát sinh tệp thừa. Tuy vậy, khi rà soát kỹ diff và kịch bản ngoài bộ test trước khi chốt Bước 3 và Chặng 5, mình nhận ra nếu chỉ tin vào lời báo xong mà không tự soi diff và chạy thử thêm tình huống ngoài test (như bỏ `localeCompare` sang so sánh ASCII trực tiếp, kiểm tra `add --han` khi tên rỗng, ngày `2025-02-29`, và đúng ngày hôm nay), những lỗi phụ thuộc locale hoặc biên đầu vào có thể bị bỏ sót.

## 5. Nếu làm lại

1. Ngay trong `LOI_GIAO.md` Bước 1 sẽ bổ sung hẳn một gạch tiêu chí cho trường hợp tên việc rỗng trước `--han` (`node todo.js add --han 2026-12-20`) để khóa chặt biên đầu vào từ đầu thay vì đợi tới Chặng 5 mới thử phá.
2. Trong `THIET_KE.md` mục rủi ro sẽ bổ sung thêm rủi ro về môi trường Windows (mã hóa UTF-8 khi dùng dấu `>` và quyền sở hữu repo Git) vì thực tế hai điểm này gây vướng ngay ở khâu lưu bản mẫu và commit.
3. Trong `LOI_GIAO.md` Bước 3 sẽ quy định rõ so sánh ngày bằng thứ tự từ điển ASCII (`<` / `>`) thay vì `localeCompare` để đảm bảo nhất quán trên mọi hệ điều hành và locale.

## 6. Kết quả cuối

Dán vào đây: kết quả `git log --oneline` và dòng cuối của `node kiem_tra.js` (phải `20/20`).

```
7b3d4b3 Bước 3: lệnh due
218f27d Yêu cầu bước 3
f1ced1e Bước 2: list hiện hạn
94d3c80 Yêu cầu bước 2
709b619 Bước 1: add có hạn
6ed63bf Yêu cầu bước 1
384929f Thiết kế: hạn của việc
bcbba96 Điểm xuất phát
(cùng commit thứ 9 "Tổng kết" ngay sau khi lưu tệp này)

20/20 tình huống đạt.
```
