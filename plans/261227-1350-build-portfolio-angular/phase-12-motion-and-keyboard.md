---
phase: 12
title: "Chuyển động và phím tắt"
status: pending
priority: P2
effort: "1 buổi"
dependencies: [9, 10, 11]
---

# Phase 12: Chuyển động và phím tắt

Dự kiến xong: **01/02**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Các mục hiện ra mượt, đi lại được bằng `j`/`k` như trong Vim.

## File

- Tạo: `src/app/core/keyboard-navigation.ts` và spec
- Tạo: `src/app/shared/reveal.ts`

## Việc phải làm

- [ ] Directive `reveal` cho các mục bên dưới; HTML gốc luôn hiện, chỉ thêm chuyển động khi có JavaScript.
- [ ] `j`/`k` nhảy mục, bỏ qua khi đang gõ hoặc đang giữ Ctrl, Alt, Cmd.
- [ ] Rà lại mọi chuyển động với `prefers-reduced-motion`.

## Vim luyện trong bài

Ôn: tự gõ cả bài không nhìn bảng phím.

## Phải giải thích được khi phỏng vấn

Vì sao nội dung không được ẩn sẵn rồi chờ hiệu ứng (lỗi con tem ở bản mẫu).

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] Gõ tên có chữ `j`, `k` trong thư không làm trang nhảy
- [ ] Bật giảm chuyển động thì không có gì tự chạy

## Commit

- `feat: add j and k section navigation`
- `feat: reveal sections on scroll`

## Rủi ro và cách xử lý

Phím tắt đụng phần mềm đọc màn hình: chỉ dùng phím đơn, tắt khi focus nằm trong ô điều khiển.
