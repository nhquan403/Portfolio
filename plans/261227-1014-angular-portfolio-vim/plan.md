# Portfolio Angular, tự gõ bằng LazyVim

Trạng thái: thiết kế đã chốt ngày 27/12, đang ở Bài 1. Claude soạn và kiểm thử từng đoạn code, chủ dự án tự gõ.

## Hợp đồng

- **Kết quả:** portfolio tiếng Anh đã deploy, dùng để đi phỏng vấn sau Tết (mùng 1 là 06/02/2027).
- **Ràng buộc:** Angular 22, Tailwind 4, prerender tĩnh. Chủ dự án tự gõ code trong LazyVim. Claude không commit code trong `src/`.
- **Không làm:** CMS, blog, đăng nhập, backend riêng, thế giới 3D phải điều khiển mới xem được nội dung.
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
Lớp phụ: điều hướng bằng `j`/`k` kiểu Vim, không bắt buộc phải biết để dùng trang.

Chưa kiểm chứng: người phỏng vấn phản ứng thế nào với giao diện. Cho 2-3 đồng nghiệp xem bản nháp ở Bài 5.

## Hệ thống thiết kế

Đã chọn hướng **Cinematic**. Bản mẫu đầy đủ: `design.html` (mở bằng trình duyệt). Đây là đích cần đạt, không phải code để chép sang Angular.

- **Điểm nhấn:** mỗi bước cuộn có một mô hình kính 3D riêng, tháo rời rồi lắp thành mô hình kế tiếp. Mô hình và chữ luôn
  ở hai bên đối diện và đổi bên theo từng bước (từ 641px trở lên). Kéo chuột để di chuyển và xoay.
  - Mở đầu: khối 4 lớp. Giới thiệu: 5 bậc thang ứng với 5 công ty. Interface: laptop và điện thoại.
  - API: cổng NestJS nối 4 module. Events: lõi cache với tin nhắn chạy quanh. Data: 3 tháp lưu trữ.
- **Làm nổi điểm mạnh:** mỗi bước có một ô số liệu màu, từ khóa được tô nền cam nhạt.
- **Work:** 3 tấm màu lớn xếp chồng khi cuộn, mỗi tấm có màn hình sản phẩm riêng; thêm 3 thẻ Buymed warehouse, HRM, Circa ERP.
- **Experience:** cột trái đứng yên, năm và thanh Frontend/Backend chạy theo công ty đang đọc; bên phải là thẻ từng công ty.
- **Chi tiết dự án:** nút "Open the case study" mở trang toàn màn hình, có sơ đồ hệ thống chạy từng bước theo 3 tình huống.
- **Skills:** bàn phím 3D 28 phím, mỗi phím một công nghệ; rê chuột hoặc gõ chữ cái đầu để xem (trừ `j`, `k`).
- **Certificates:** tủ kính 3D trưng bày AWS SAA và 5 huy hiệu Claude chính thức từ Credly (chờ xác nhận tên). Hình trong `img/`.
- **How I work:** một khối 4 bước: thống nhất, chia module, review và test, giữ tốc độ.
- **Contact:** chữ "Let's talk", lá thư điền chỗ trống (mở email hoặc sao chép), ngay dưới lá thư là thanh email chạy hết chiều ngang có nút sao chép, rồi một hàng ba nút bằng nhau GitHub, LinkedIn, CV. Không cần backend. Dải copyright riêng nằm dưới cùng, chạy hết chiều ngang, năm tự cập nhật. File trong repo dùng email mẫu vì repo công khai; email thật chỉ có ở bản xem riêng. Bên phải là nhân vật 3D tóc mái ngố đứng cạnh bàn nâng hạ, có laptop và màn hình rời: nhìn theo chuột, chớp mắt, vẫy tay, bong bóng thoại đổi theo ô đang điền. Màn hình rời hiện nội dung lá thư theo kiểu Vim khi người xem gõ. Người xem gõ thì nhân vật quay vào bàn gõ theo, đúng phím đó nhấn xuống; ngừng gõ 4,5 giây hoặc rời lá thư khi chưa xong thì quay ra nhắc, tối đa 4 lần; chuyển ô không tính là rời đi. Bàn tự nâng khi cuộn tới, bấm vào bàn để nâng hoặc hạ. Phía trên màn hình có kệ treo (kệ gỗ mở trưng sáu huy hiệu cert, nền kem, không kính, sách, cúp) và đồng hồ kim chạy giờ TP. Hồ Chí Minh. Cạnh tiêu đề là con tem in chân dung nhân vật; gửi hoặc sao chép thư thì dấu bưu điện ghi ngày hôm đó đóng lên tem. Vị trí nhân vật tính theo mép phải lá thư để tay vẫy không bị che. Mô hình nặn bằng `figure/sculpt.py` (cần numpy, scipy, scikit-image, fast-simplification) ra `figure/figure.json`, lắp ráp trong `figure/figure.js`. Máy không có WebGL thì ẩn nhân vật.
- **Bố cục:** Hero 3D (giới thiệu, tiểu sử, 4 lớp), Work (thẻ xếp chồng), Experience, How I work, Certificates, Tools, Contact.
- **Font:** Geist 400/500/600.
- **Màu:** nền `#08090b`, thẻ `#14161b`, chữ `#f3f2ef`, chữ phụ `#b4b7be`, viền `#ffffff1f`, cam `#ffb199`, xanh `#a9c6ff`. Chỉ có giao diện tối.
- **Thư viện:** Three.js, nạp bằng `@defer` và chỉ chạy trên trình duyệt để không ảnh hưởng prerender.
- **Độ mượt:** mọi giá trị đi qua lò xo tắt dần tới hạn; nền vẽ ở 448x256 rồi phóng lên; tự giảm độ nét khi máy chậm.
- **Dự phòng:** không có WebGL thì hiện dải màu tĩnh; `prefers-reduced-motion` thì tắt chuyển động tự chạy.
- **Component:** tự viết bằng Tailwind vì shadcn/ui chỉ dành cho React.

Còn thiếu từ chủ dự án: tên chính xác, ngày cấp và link xác thực của chứng chỉ AWS và Claude.

## Cấu trúc code

Chuẩn chung: viết như dự án thật của một nhóm, mỗi file một việc, ai mở repo cũng tìm được chỗ cần sửa.

```
src/app/
  app.ts, app.config.ts, app.routes.ts   khung và route, không chứa giao diện
  core/                                  thứ chỉ có một trong app: header, footer, service toàn cục
  content/                               nội dung có kiểu dữ liệu: hồ sơ, dự án, chứng chỉ
  shared/                                thứ dùng lại từ hai nơi trở lên: nút, directive, nền 3D
  features/home/                         trang chủ, mỗi mục một thư mục con: hero, work, contact
  features/case-study/                   trang chi tiết dự án, nạp riêng
```

- Chia theo tính năng, không chia theo loại file. File spec nằm cạnh file nó kiểm tra. Chỉ tạo thư mục khi có file đầu tiên.
- `content`, `shared`, `core` không được import từ `features`; ESLint chặn việc này.
- Component giao diện nhận dữ liệu qua `input.required()`, chỉ trang mới lấy từ `content`.
- Dùng signal, `readonly`, không dùng `any`. Route nạp bằng `loadComponent`. Three.js nạp bằng `@defer`.
- Mỗi commit một việc, theo conventional commits; lint, test, build đều phải qua trước khi đẩy.

## Lộ trình

| Bài | Tuần | Làm gì | Kỹ năng Vim |
|---|---|---|---|
| 1 | 28/12 | Dựng project, font, màu, hero tĩnh | `ci'`, `Vjjj`, `yy`/`p`, `.`, chuyển buffer |
| 2 | 28/12 | Header cố định, hai nút hero, nền chuyển màu | text object, `<C-a>`, flash `s` |
| 3 | 04/01 | Tách component, route, khung các mục | `gd`, `gr`, rename, chia cửa sổ |
| 4 | 04/01 | Experience, thẻ Certificates | macro `q`, `cit`, `vat` |
| 5 | 11/01 | Trang case study (HealthCare, Carz) | mark, jumplist `<C-o>` |
| 6 | 18/01 | Mô hình kính 3D bằng Three.js, làm từng mô hình một | grep, quickfix, diagnostics |
| 7 | 18/01 | Gắn 3D vào scroll, thẻ nghiêng, `j`/`k` | visual block, search and replace |
| 8 | 25/01 | A11y, SEO, tối ưu, deploy | git trong LazyVim |
| - | 01/02 | Dự phòng, luyện thuyết trình | - |

## Vòng cải tiến (từ Bài 8)

Chỉ số: điểm Lighthouse mobile thấp nhất trong 4 hạng mục. Mỗi vòng sửa một thứ, chạy build và test,
giữ lại nếu điểm tăng. Tối đa 8 vòng, dừng khi cả 4 hạng mục từ 95 điểm. Mốc ban đầu đo ở đầu Bài 8.
