---
phase: 11
title: "Nhân vật ở mục Contact"
status: pending
priority: P2
effort: "4 buổi"
dependencies: [6, 8]
---

# Phase 11: Nhân vật ở mục Contact

Dự kiến xong: **31/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Nhân vật đứng cạnh bàn nâng hạ, gõ theo người xem và nhắc nhẹ khi họ dừng.

## File

- Tạo: `public/models/figure.json` (chép từ `figure/`)
- Tạo: `src/app/features/home/contact/figure/` (figure-model, arm-solver, desk-model, screen-texture)
- Tạo: `src/app/features/home/contact/figure/{conversation.ts,conversation.spec.ts}`
- Sửa: `src/app/features/home/contact/contact.html`

## Việc phải làm

- [ ] Viết `conversation.ts` là máy trạng thái thuần: gõ thì quay vào, dừng 4,5 giây hoặc rời thư thì quay ra nhắc, tối đa 4 lần, chuyển ô không tính là rời.
- [ ] Test hết kịch bản bằng đồng hồ giả trước khi đụng tới 3D.
- [ ] Nạp mô hình nặn sẵn từ `figure.json` khi mục sắp hiện ra.
- [ ] Dựng tay ba khớp, bàn, màn hình, laptop, kệ cert và đồng hồ.
- [ ] Nối bàn phím 3D với phím người xem gõ, màn hình hiện nội dung thư.
- [ ] Bong bóng thoại, vẫy tay khi gửi; ẩn khỏi trình đọc màn hình.
- [ ] **Mốc 2, 31/01:** ngừng thêm tính năng.

## Vim luyện trong bài

Chạy lại macro trên nhiều dòng `:norm @a`, so sánh file `:diffthis`, sổ đăng ký `"ayy`/`"ap`.

## Phải giải thích được khi phỏng vấn

Vì sao lời thoại tách khỏi 3D và test được không cần trình duyệt.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] Chạy đủ kịch bản: gõ, dừng, chuyển ô, rời thư, điền đủ, gửi
- [ ] Tay vẫy không bị lá thư che ở 1100, 1360, 1920px

## Commit

- `feat: add letter conversation state`
- `feat: add contact figure model`
- `feat: make the figure type along`

## Rủi ro và cách xử lý

Nếu trễ, đưa lên trước bản nhân vật đứng yên và vẫy tay; phần gõ theo thêm sau.
