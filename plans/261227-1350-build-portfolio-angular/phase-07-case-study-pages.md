---
phase: 7
title: "Trang chi tiết dự án"
status: pending
priority: P1
effort: "3 buổi"
dependencies: [5]
---

# Phase 7: Trang chi tiết dự án

Dự kiến xong: **15/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Ba dự án chính có trang riêng, có sơ đồ hệ thống chạy từng bước, chia sẻ được bằng link.

## File

- Tạo: `src/app/content/case-studies.ts`
- Tạo: `src/app/features/case-study/{case-study.ts,case-study.html,case-study.spec.ts}`
- Tạo: `src/app/features/case-study/system-diagram/`
- Tạo: `src/app/features/not-found/not-found.ts`
- Sửa: `src/app/app.routes.ts`, `src/app/app.routes.server.ts`, `src/app/app.config.ts`

## Việc phải làm

- [ ] Gõ kiểu `CaseStudy`, `DiagramNode`, `Scenario` và dữ liệu cho `healthcare`, `carz`, `pos`.
- [ ] Thêm route `work/:slug`, bật `withComponentInputBinding`, khai báo `getPrerenderParams`.
- [ ] Slug không tồn tại thì về trang 404.
- [ ] Vẽ sơ đồ SVG từ dữ liệu; ba tình huống, đi từng bước bằng nút hoặc phím mũi tên.
- [ ] Có bản chữ của sơ đồ cho trình đọc màn hình.
- [ ] Chuyển trang mượt bằng `withViewTransitions`.
- [ ] Tiêu đề và mô tả riêng cho từng trang.
- [ ] **Mốc 1:** cho 2-3 đồng nghiệp xem bản này và ghi lại chỗ họ khựng.

## Vim luyện trong bài

Đánh dấu `ma` và quay lại `` `a ``, danh sách nhảy `Ctrl-o`/`Ctrl-i`, tìm trong dự án `Space /`.

## Phải giải thích được khi phỏng vấn

Vì sao dùng route thật thay cho hộp thoại như bản mẫu: có link để gửi, Google đọc được, nút Back chạy đúng.

## Kiểm tra trước khi qua bài sau

- [ ] Build ra đủ 4 trang HTML cho các route thật, cộng trang 404
- [ ] Mở thẳng `/work/carz` và tải lại đều được
- [ ] Đi hết sơ đồ bằng bàn phím

## Commit

- `feat: add case study content`
- `feat: add prerendered case study route`
- `feat: add interactive system diagram`
- `feat: add not found page`

## Rủi ro và cách xử lý

Nội dung chi tiết dễ thành chung chung. Mỗi trang cần ít nhất một quyết định kỹ thuật thật mà bạn kể được.
