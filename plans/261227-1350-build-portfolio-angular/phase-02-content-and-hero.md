---
phase: 2
title: "Nội dung và hero tĩnh"
status: in-progress
priority: P1
effort: "2 buổi"
dependencies: [1]
---

# Phase 2: Nội dung và hero tĩnh

Dự kiến xong: **31/12**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Trang chủ hiện hero đúng chữ, font, màu của thiết kế; nội dung nằm trong file có kiểu dữ liệu.

## File

- Tạo: `src/app/content/profile.ts`
- Tạo: `src/app/features/home/home.ts`
- Tạo: `src/app/features/home/hero/{hero.ts,hero.html,hero.spec.ts}`
- Tạo: `src/app/shared/button/button.ts`
- Sửa: `src/styles.css`, `src/app/app.routes.ts`

## Việc phải làm

- [x] Gõ `profile.ts` với interface `Profile`, `Fact` và mọi trường `readonly`.
- [x] Cài Geist, khai báo màu trong `@theme`: night, card, ink, soft, line, peach, ice.
- [x] Tạo component `Hero` nhận `profile` qua `input.required()`.
- [x] Tạo trang `Home`, nạp bằng `loadComponent`, truyền `PROFILE` xuống hero.
- [x] Tạo `Button` dạng directive cho thẻ `a` và `button`, hai kiểu: chính và phụ.
- [x] Thêm dải số liệu và nền chuyển màu tĩnh; nền này cũng là phương án dự phòng khi không có 3D.
- [ ] Viết test: hero hiện đủ bốn số liệu, route gốc mở trang chủ.

## Đang dừng ở đây (28/12)

Hero đã có trên `main`, lint, 2 test và build đều qua. Còn sửa vài chữ gõ lệch:

1. `src/styles.css`: `color-schema` thành `color-scheme`.
2. `src/app/content/profile.ts`: `FPT software` thành `FPT Software` (2 chỗ), `marketplace` thành `marketplaces`, `5 years` thành `5+ years`.
3. Thêm test: route gốc mở trang chủ.
4. So ảnh với bản mẫu ở 1360x800 và 390x844.

Sau đó sang Phase 3: thanh menu và chân trang.

## Vim luyện trong bài

`ci'` sửa trong ngoặc, `Vjjj` + `y` + `p` nhân khối, `f`/`ct`, `cc`, `.` lặp lại.

## Phải giải thích được khi phỏng vấn

Signal input khác `@Input` cũ thế nào. `track` trong `@for` để làm gì. OnPush là mặc định từ Angular 22 và vì sao signal hợp với nó.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] So ảnh với `design.html` ở 1360x800 và 390x844
- [ ] Không tràn ngang ở 390px

## Commit

- `feat: add typed profile content`
- `feat: add design tokens and geist font`
- `feat: add hero section`
- `feat: add button directive`

## Rủi ro và cách xử lý

Đây là bài đo tốc độ thật của bạn. Nếu mất hơn 3 buổi thì chỉnh lại ngày ở mọi bài sau.
