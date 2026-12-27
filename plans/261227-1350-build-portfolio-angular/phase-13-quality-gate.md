---
phase: 13
title: "Kiểm định chất lượng"
status: pending
priority: P1
effort: "2 buổi"
dependencies: [12]
---

# Phase 13: Kiểm định chất lượng

Dự kiến xong: **03/02**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Trang đạt chuẩn nghiệm thu và được chứng minh bằng số đo.

## File

- Tạo: `e2e/{home.spec.ts,contact.spec.ts,case-study.spec.ts}`, `playwright.config.ts`
- Tạo: `public/{robots.txt,sitemap.xml,og.png,favicon.svg}`
- Sửa: `.github/workflows/ci.yml`, `src/index.html`

## Việc phải làm

- [ ] Test toàn trang bằng Playwright cho ba luồng: đọc trang chủ, gửi thư, mở chi tiết dự án.
- [ ] Quét lỗi tiếp cận bằng axe trong cùng bộ test.
- [ ] Thêm mô tả, ảnh chia sẻ, sitemap, dữ liệu Person.
- [ ] Đo Lighthouse mobile, sửa từng thứ một, tối đa 8 vòng, dừng khi cả bốn mục từ 95.
- [ ] Đặt ngưỡng dung lượng gói trong `angular.json`.
- [ ] Thử trên điện thoại thật và một trình duyệt khác Chrome.

## Vim luyện trong bài

Quickfix: đưa danh sách lỗi vào rồi sửa lần lượt bằng `]q` và `.`.

## Phải giải thích được khi phỏng vấn

LCP, CLS, INP là gì và trang của bạn đạt bao nhiêu.

## Kiểm tra trước khi qua bài sau

- [ ] Lighthouse mobile từ 90 ở cả bốn mục, trên địa chỉ thật
- [ ] axe không có lỗi nghiêm trọng
- [ ] CI chạy cả bộ e2e và xanh

## Commit

- `test: cover main visitor journeys`
- `feat: add seo metadata`
- `perf: ...theo từng lần sửa`

## Rủi ro và cách xử lý

3D có thể kéo điểm hiệu năng xuống. Cách đầu tiên: hoãn nạp 3D tới lúc người xem cuộn hoặc trang rảnh.
