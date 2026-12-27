---
phase: 6
title: "Contact: lá thư và liên hệ"
status: pending
priority: P1
effort: "3 buổi"
dependencies: [3]
---

# Phase 6: Contact: lá thư và liên hệ

Dự kiến xong: **12/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Người xem điền chỗ trống rồi mở email hoặc sao chép, không cần backend.

## File

- Tạo: `src/app/content/contact.ts`
- Tạo: `src/app/features/home/contact/{contact.ts,contact.html,contact.spec.ts}`
- Tạo: `src/app/features/home/contact/letter/` (letter, letter-message và spec)
- Tạo: `src/app/features/home/contact/{stamp,contact-links}/`
- Tạo: `src/app/shared/clipboard.ts`

## Việc phải làm

- [ ] Viết hàm thuần `letterMessage(value)` và `mailtoUrl(...)`, test trước.
- [ ] Dựng form bằng Signal Forms của Angular 22: tên, công ty, chủ đề, cách liên hệ.
- [ ] Viết service sao chép, có báo kết quả cho trình đọc màn hình.
- [ ] Thanh email chạy hết ngang có nút Copy; hàng ba nút GitHub, LinkedIn, My CV.
- [ ] Con tem dạng ảnh; gửi hoặc sao chép thì dấu bưu điện ghi ngày hôm nay đóng lên.
- [ ] Nút My CV mở thẳng `Nguyen-Hong-Quan-CV.pdf` ở tab mới.

## Vim luyện trong bài

`ci"`, `ci(`, `da,`, thêm và đổi ngoặc bằng mini.surround `gsa`/`gsr`, nhảy tham số `]a`.

## Phải giải thích được khi phỏng vấn

Vì sao tách phần dựng nội dung thư thành hàm thuần. Vì sao mỗi ô vẫn cần nhãn dù nằm trong câu văn.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] Tên có dấu tiếng Việt, dấu `&` và xuống dòng không làm hỏng link email
- [ ] Điền hết bằng bàn phím
- [ ] Email dài không bị cắt ở 360px

## Commit

- `feat: add letter message builder`
- `feat: add contact letter form`
- `feat: add contact links and stamp`

## Rủi ro và cách xử lý

Repo công khai nên email sẽ nằm trong code; cần bạn đồng ý trước khi commit. Nút chưa có link thật thì ẩn đi, không để nút chết.
