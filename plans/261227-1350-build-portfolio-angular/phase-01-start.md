---
phase: 1
title: "Dựng project"
status: pending
priority: P1
effort: "2 buổi"
dependencies: []
---

# Phase 1: Dựng project

Dự kiến xong: **29/12**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Repo có project Angular 22 chạy được, có luật format, lint và ranh giới import ngay từ commit đầu.

## File

- Tạo: project bằng `ng new`
- Tạo: `eslint.config.js`
- Sửa: `package.json`, `angular.json`, `src/app/app.ts`, `src/app/app.routes.ts`
- Xóa: `src/app/app.html`, `src/app/app.css` (trang mẫu)

## Việc phải làm

- [ ] Nâng Node lên 22.22.3 trở lên (đang là 22.18.0), hoặc cài 24 LTS.
- [ ] Clone repo, tạo nhánh `main`, chạy `ng new` với Tailwind và SSR.
- [ ] Mở LazyVim, bật extra `lang.angular`, `lang.tailwind`, `formatting.prettier` bằng `:LazyExtras`.
- [ ] Cài `angular-eslint`, thêm luật cấm `content`, `shared`, `core` import từ `features`.
- [ ] Đổi `outputMode` sang `static` và gỡ phần server Express, vì trang chỉ cần HTML tĩnh.
- [ ] Thay trang mẫu bằng khung `app.ts` chỉ có `<router-outlet />`, sửa test cho khớp.
- [ ] Tạo repo sạch: README ngắn, commit đầu tiên, đẩy `main`, đặt `main` làm nhánh mặc định trên GitHub.

## Vim luyện trong bài

Mở file `Space Space`, đi lại `hjkl gg G Ctrl-d Ctrl-u`, đổi file `Shift-h/l`, terminal `Ctrl-/`, lưu `Ctrl-s`, hoàn tác `u`.

## Phải giải thích được khi phỏng vấn

Vì sao dựng HTML sẵn thay vì chạy server. Vì sao cần luật ranh giới import.

## Kiểm tra trước khi qua bài sau

- [ ] `npx ng lint`, `npx ng test --watch=false`, `npx ng build` đều qua
- [ ] Thử import sai tầng thì lint báo lỗi
- [ ] `node -v` đạt yêu cầu

## Commit

- `chore: scaffold angular app`
- `chore: add eslint with import boundaries`
- `build: prerender to static output`

## Rủi ro và cách xử lý

Máy có dự án cũ cần Node 22.18: dùng `nvm` để giữ cả hai bản.
