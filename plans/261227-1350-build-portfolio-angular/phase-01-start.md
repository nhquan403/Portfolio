---
phase: 1
title: "Dựng project"
status: in-progress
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

- [x] Nâng Node lên 22.22.3 trở lên (đang là 22.18.0), hoặc cài 24 LTS.
- [x] Clone repo, tạo nhánh `main`, chạy `ng new` với Tailwind và SSR.
- [x] Mở LazyVim, bật extra `lang.angular`, `lang.tailwind`, `formatting.prettier` bằng `:LazyExtras`.
- [x] Cài `angular-eslint`, thêm luật cấm `content`, `shared`, `core` import từ `features`.
- [ ] Đổi `outputMode` sang `static` và gỡ phần server Express, vì trang chỉ cần HTML tĩnh.
- [x] Thay trang mẫu bằng khung `app.ts` chỉ có `<router-outlet />`, sửa test cho khớp.
- [ ] Tạo repo sạch: README ngắn, commit đầu tiên, đẩy `main`, đặt `main` làm nhánh mặc định trên GitHub.

## Đang dừng ở đây (27/12)

**Đã có trên `main`, đã kiểm tra lint, test và build đều qua:** dựng project, ESLint với luật import, thụt lề 4 dấu cách, `app.ts` và `app.spec.ts` mới, đã xóa trang mẫu.

**Còn lại của phase, theo thứ tự:**

1. `npm install --package-lock-only`: lock file trên `main` vẫn lệch, `npm ci` báo lỗi. Chạy `npm ci` để kiểm tra, rồi commit `build: sync package lock`.
2. README: "unit test" thành "unit tests", commit `docs: fix readme typo`.
3. Bỏ server: `outputMode` sang `static`, gỡ `ssr.entry`, `security`, `src/server.ts`, `express`, `@types/express` và script `serve:ssr:portfolio`. Commit `build: prerender to static output`. Đã thử trên bản sao: lint và build đều qua.
4. Đặt `main` làm nhánh mặc định trên GitHub.

**Cách hướng dẫn hợp nhất:** máy Mac, bàn phím không có mũi tên. Mỗi lượt là một phần hoàn chỉnh gồm nhiều file, chạy lên thấy được kết quả; vẫn ghi rõ phím Vim, chỉ giải thích kỹ phím mới.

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
