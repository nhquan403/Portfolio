---
phase: 4
title: "Đưa lên mạng sớm và CI"
status: pending
priority: P1
effort: "1 buổi"
dependencies: [3]
---

# Phase 4: Đưa lên mạng sớm và CI

Dự kiến xong: **05/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Mỗi lần đẩy code thì máy tự lint, test, build; `main` tự lên một địa chỉ thật.

## File

- Tạo: `.github/workflows/ci.yml`
- Tạo: cấu hình hosting nếu cần
- Sửa: `README.md`

## Việc phải làm

- [ ] Viết workflow: cài bằng `npm ci`, rồi lint, test, build.
- [ ] Nối repo với dịch vụ hosting, thư mục xuất là `dist/portfolio/browser`.
- [ ] Mở địa chỉ thật trên điện thoại của bạn.
- [ ] Đặt luật cho `main`: CI phải xanh mới gộp.
- [ ] Thêm địa chỉ trang vào README.

## Vim luyện trong bài

Git trong LazyVim: `Space gg` mở lazygit, `]h`/`[h` nhảy giữa các đoạn đã sửa, `Space ghs` chọn từng đoạn để commit.

## Phải giải thích được khi phỏng vấn

Vì sao đưa lên mạng từ tuần đầu thay vì để cuối. CI chặn được những lỗi gì.

## Kiểm tra trước khi qua bài sau

- [ ] CI xanh trên `main`
- [ ] Cố tình làm hỏng một test ở nhánh thử thì CI đỏ
- [ ] Trang mở được bằng 4G trên điện thoại

## Commit

- `ci: run lint, test and build`
- `docs: add live url to readme`

## Rủi ro và cách xử lý

Chưa chọn hosting: xem mục Câu hỏi còn mở trong plan.md.
