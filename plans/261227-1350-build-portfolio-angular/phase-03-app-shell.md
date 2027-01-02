---
phase: 3
title: "Khung trang: menu, chân trang, các mục"
status: in-progress
priority: P1
effort: "4 buổi"
dependencies: [2]
---

# Phase 3: Khung trang: menu, chân trang, các mục

Dự kiến xong: **04/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Có menu nổi biết mình đang ở mục nào, đường tắt cho bàn phím, chân trang và khung bảy mục.

## File

- Tạo: `src/app/core/header/{header.ts,header.html,header.spec.ts}`
- Tạo: `src/app/core/footer/footer.ts`
- Tạo: `src/app/core/active-section.ts` và spec
- Tạo: `src/app/content/navigation.ts`
- Tạo: `src/app/shared/section/section.ts`
- Sửa: `src/app/app.ts`, `src/app/features/home/home.ts`

## Việc phải làm

- [x] Khai báo danh sách menu trong `navigation.ts`: Quan, Work, Experience, Skills, Certificates, Contact.
- [x] Viết service `ActiveSection` dùng `IntersectionObserver`, trả ra một signal; chỉ chạy trên trình duyệt.
- [ ] Viết `Header` dạng viên nang nổi, mục đang xem có `aria-current`; trên điện thoại chỉ hiện Quan, Work, Contact.
- [x] Viết `Footer` là dải copyright riêng dưới cùng, năm tự cập nhật.
- [x] Viết `Section` để các mục dùng chung lề, khoảng cách và tiêu đề.
- [x] Thêm đường tắt "Skip to content" và viền focus nhìn thấy được.
- [x] Đặt bảy mục vào trang chủ theo đúng thứ tự thiết kế.

## Đang dừng ở đây (02/01)

Trên `main` tại `8c0a626` đã có menu sáng theo mục đang xem; lint, 4 test, build đều qua. Link menu đã sửa đúng.

**Còn lại:**

1. `navigation.ts`: `work` phải là `onPhone: true`, `certificates` phải là `onPhone: false`. Hiện điện thoại hiện Quan, Certificates, Contact thay vì Quan, Work, Contact.
2. Dùng Tab đi hết menu và cuộn thử trên trình duyệt.
3. Chưa có test riêng cho `ActiveSection`.

Sau đó sang Phase 4: deploy và CI.

**Ghi chú:** test dùng hàm toàn cục, không import `describe` từ `vitest`, theo ý chủ dự án. File `.ts` mới bị báo đỏ `describe` cho tới khi lưu rồi nạp lại bằng `:e`.

## Vim luyện trong bài

`gd` tới định nghĩa, `gr` tìm nơi dùng, `Space cr` đổi tên, chia màn hình `Space |`, `Ctrl-h/l` qua lại, `Ctrl-o` quay về.

## Phải giải thích được khi phỏng vấn

Vì sao dùng service chứa signal thay cho RxJS ở đây. Vì sao code đụng `window` phải nằm trong `afterNextRender`.

## Kiểm tra trước khi qua bài sau

- [x] Lint, test, build qua; build tĩnh không lỗi `window is not defined`
- [ ] Dùng Tab đi hết menu, thấy rõ focus
- [ ] Cuộn tới đâu menu sáng đúng mục đó

## Commit

- `feat: add site header with active section`
- `feat: add footer`
- `feat: add skip link and section layout`

## Rủi ro và cách xử lý

Menu nhấp nháy giữa hai mục khi cuộn: chọn mục có đường giữa màn hình đi qua.
