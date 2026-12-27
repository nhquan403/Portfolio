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
- [ ] Thay trang mẫu bằng khung `app.ts` chỉ có `<router-outlet />`, sửa test cho khớp.
- [ ] Tạo repo sạch: README ngắn, commit đầu tiên, đẩy `main`, đặt `main` làm nhánh mặc định trên GitHub.

## Đang dừng ở đây (27/12)

**Đã có trên `main`:** `chore: scaffold angular app`, `chore: add eslint` (gồm cả luật import, đã thử và chạy đúng).

**Đang dở trên máy, chưa commit** (theo lời kể, chưa xem được file):

1. `src/app/app.ts`: thay bằng khung chỉ có `<main><router-outlet /></main>`.
2. `.editorconfig`: đổi `indent_size` sang 4, riêng `json, yml, yaml` giữ 2; chạy `npx prettier --write src eslint.config.js`.

**Làm tiếp theo thứ tự:**

1. Kiểm tra `app.ts` và `.editorconfig`.
2. Gõ lại `app.spec.ts` (một test: `router-outlet` nằm trong `main`).
3. Xóa `src/app/app.html`, `src/app/app.css`.
4. `npm install --package-lock-only`, vì lock file trên `main` đang lệch và `npm ci` báo lỗi.
5. Lint, test, rồi commit: `style: use four space indentation`, `refactor: replace starter page with app shell`.
6. README: "unit test" thành "unit tests".
7. Đoạn cuối: `outputMode` sang `static`, gỡ `ssr.entry`, `security`, `src/server.ts`, `express`, `@types/express` và script `serve:ssr:portfolio`. Đã thử trên bản sao: lint, test, build đều qua.
8. Đặt `main` làm nhánh mặc định trên GitHub.

**Cách hướng dẫn hợp nhất:** máy Mac, bàn phím không có mũi tên. Đưa từng đoạn ngắn, ghi rõ từng phím Vim theo thứ tự gõ từ trên xuống, chờ báo xong rồi mới qua đoạn kế.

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
