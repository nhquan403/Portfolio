# Portfolio Angular, tự gõ bằng LazyVim

Trạng thái: đang ở Bài 1. Claude soạn và kiểm thử từng đoạn code, chủ dự án tự gõ.

## Hợp đồng

- **Kết quả:** portfolio tiếng Anh đã deploy, dùng để đi phỏng vấn sau Tết (mùng 1 là 06/02/2027).
- **Ràng buộc:** Angular 22, Tailwind 4, prerender tĩnh. Chủ dự án tự gõ code trong LazyVim. Claude không commit code trong `src/`.
- **Không làm:** CMS, blog, đăng nhập, backend riêng, cảnh 3D toàn trang.
- **Nghiệm thu:**
  - Lighthouse mobile từ 90 điểm ở cả 4 hạng mục.
  - Không tràn ngang ở 390px; dùng được hoàn toàn bằng bàn phím; tôn trọng `prefers-reduced-motion`.
  - `ng build` và `ng test` đều qua.
  - Chủ dự án giải thích được mọi dòng code khi bị hỏi.

## Hướng thiết kế

| Hướng | Giả định chính | Hỏng trước tiên khi |
|---|---|---|
| A. Case study kỹ thuật, kèm sơ đồ hệ thống tương tác (**chọn**) | Người phỏng vấn muốn thấy tư duy kỹ thuật | Nội dung dự án viết chung chung |
| B. Một trang tối giản, chỉ có chữ | Nội dung tự đủ sức nặng | Bị lẫn với các portfolio khác |
| C. Thế giới 3D kiểu Bruno Simon | Có nhiều thời gian và máy người xem đủ mạnh | Mở trên điện thoại hoặc trễ hạn |

Cách thể hiện hình ảnh: xem mục Hệ thống thiết kế.
Lớp phụ: điều hướng bằng `j`/`k` và thanh trạng thái kiểu Vim, không bắt buộc phải biết để dùng trang.

Chưa kiểm chứng: người phỏng vấn phản ứng thế nào với giao diện. Cho 2-3 đồng nghiệp xem bản nháp ở Bài 5.

## Hệ thống thiết kế

Yêu cầu của chủ dự án: hiện đại, chuyên nghiệp, mượt. Hướng "bản đồ metro" đã bị loại vì xấu.

Đang chờ chọn một trong ba hướng ở `directions.html` (mở bằng trình duyệt):

- **A. Cinematic:** nền tối, dải sáng WebGL chuyển động chậm, giao diện sản phẩm trên thẻ kính.
- **B. Bento:** nền sáng, lưới ô bo tròn, mỗi ô là một giao diện sản phẩm.
- **C. Type:** đơn sắc, tên thật lớn, danh sách dự án đổi hình khi rê chuột.

Màu, font và nội dung Bài 2 chốt sau khi chọn. Component tự viết bằng Tailwind vì shadcn/ui chỉ dành cho React.

## Lộ trình

| Bài | Tuần | Làm gì | Kỹ năng Vim |
|---|---|---|---|
| 1 | 28/12 | Dựng project, hero | `ci'`, `Vjjj`, `yy`/`p`, `.`, chuyển buffer |
| 2 | 28/12 | Font, màu, token Tailwind | text object, `<C-a>`, flash `s` |
| 3 | 04/01 | Header, tách component, route | `gd`, `gr`, rename, chia cửa sổ |
| 4 | 04/01 | Timeline kinh nghiệm | macro `q`, `cit`, `vat` |
| 5 | 11/01 | Trang case study (HealthCare, Carz) | mark, jumplist `<C-o>` |
| 6 | 18/01 | Phần tương tác chính của hướng đã chọn, bằng signal | grep, quickfix, diagnostics |
| 7 | 18/01 | Chuyển động, `j`/`k`, thanh trạng thái | visual block, search and replace |
| 8 | 25/01 | A11y, SEO, tối ưu, deploy | git trong LazyVim |
| - | 01/02 | Dự phòng, luyện thuyết trình | - |

## Vòng cải tiến (từ Bài 8)

Chỉ số: điểm Lighthouse mobile thấp nhất trong 4 hạng mục. Mỗi vòng sửa một thứ, chạy build và test,
giữ lại nếu điểm tăng. Tối đa 8 vòng, dừng khi cả 4 hạng mục từ 95 điểm. Mốc ban đầu đo ở đầu Bài 8.
