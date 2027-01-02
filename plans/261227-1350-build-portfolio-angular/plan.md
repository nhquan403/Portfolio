---
title: "Tự code portfolio Angular 22 bằng LazyVim"
description: "Mười bốn bước từ dựng source tới sẵn sàng phỏng vấn, chủ dự án tự gõ, Claude chỉ từng đoạn và cách dùng Vim."
status: pending
priority: P1
effort: "40 buổi"
branch: main
tags: [feature, frontend]
blockedBy: []
blocks: []
created: 2026-12-27
---

# Tự code portfolio Angular 22 bằng LazyVim

Thiết kế đã chốt nằm ở [plan thiết kế](../261227-1014-angular-portfolio-vim/plan.md). Plan này nói **làm gì, theo thứ tự nào, và khi nào là xong**.

## Đích đến

- Portfolio tiếng Anh chạy trên địa chỉ thật trước mùng 1 Tết, 06/02/2027.
- Lighthouse mobile từ 90 ở cả bốn mục; dùng được bằng bàn phím; không tràn ngang ở 360px.
- Lint, test, build và CI đều xanh. Repo đọc như dự án thật của một nhóm.
- Bạn giải thích được mọi dòng code, và dùng Vim thành thạo việc hằng ngày.

**Không làm:** CMS, blog, đăng nhập, backend, giao diện sáng.

## Các phase

| # | Phase | Buổi | Xong trước | Status |
|---|---|---|---|---|
| 1 | [Dựng project](./phase-01-start.md) | 2 | 29/12 | In progress |
| 2 | [Nội dung và hero tĩnh](./phase-02-content-and-hero.md) | 2 | 31/12 | In progress |
| 3 | [Khung trang: menu, chân trang, các mục](./phase-03-app-shell.md) | 4 | 04/01 | In progress |
| 4 | [Đưa lên mạng sớm và CI](./phase-04-deploy-and-ci.md) | 1 | 05/01 | Pending |
| 5 | [Work, Experience, How I work](./phase-05-home-sections.md) | 4 | 09/01 | In progress |
| 6 | [Contact: lá thư và liên hệ](./phase-06-contact-form.md) | 3 | 12/01 | Pending |
| 7 | [Trang chi tiết dự án](./phase-07-case-study-pages.md) | 3 | 15/01 | Pending |
| 8 | [Nền móng Three.js](./phase-08-three-foundation.md) | 3 | 18/01 | Pending |
| 9 | [Hero 3D sáu bước](./phase-09-hero-3d-story.md) | 5 | 23/01 | Pending |
| 10 | [Skills và Certificates 3D](./phase-10-skills-and-certificates-3d.md) | 4 | 27/01 | Pending |
| 11 | [Nhân vật ở mục Contact](./phase-11-contact-figure.md) | 4 | 31/01 | Pending |
| 12 | [Chuyển động và phím tắt](./phase-12-motion-and-keyboard.md) | 1 | 01/02 | Pending |
| 13 | [Kiểm định chất lượng](./phase-13-quality-gate.md) | 2 | 03/02 | Pending |
| 14 | [Sẵn sàng phỏng vấn](./phase-14-interview-ready.md) | 2 | 05/02 | Pending |

Tổng 40 buổi trong 40 ngày, tức khoảng một buổi mỗi ngày, chưa có ngày nghỉ. Số buổi là ước lượng của tôi; đo lại theo tốc độ thật của bạn sau Phase 2.

## Hai mốc an toàn

- **15/01, xong Phase 7:** trang đủ nội dung, chưa có 3D động, đã đủ để đi phỏng vấn.
- **31/01, xong Phase 11:** ngừng thêm tính năng, chỉ kiểm tra và luyện nói.

Trễ thì bạn chọn bớt gì. Đề xuất bớt theo thứ tự: nhân vật gõ theo, tủ kính 3D, bàn phím 3D, rồi tới các mô hình hero sau mô hình đầu.

## Cách làm mỗi buổi

1. Tôi đưa **một đoạn nhỏ**: file nào, vì sao, gõ bằng phím Vim nào. Đoạn đó đã được tôi chạy thử trước.
2. Bạn tự gõ, chạy, rồi báo kết quả. Vướng thì dừng ở đó, tôi gỡ cùng.
3. Bạn commit và đẩy lên `main`. Tôi đọc code của bạn, góp ý như review thật, rồi mới qua đoạn sau.

Tôi không commit code vào `src/`. Hình vẽ SVG và dữ liệu mô hình 3D thì chép vào bằng `:r`, còn logic, giao diện và test thì tự gõ.

## Chuẩn code

Cấu trúc thư mục và luật import: xem mục Cấu trúc code trong [plan thiết kế](../261227-1014-angular-portfolio-vim/plan.md). Thêm:

- Không `any`; dữ liệu `readonly`; signal cho trạng thái; phần tính toán là hàm thuần và có test.
- Mọi mô hình 3D theo cùng một hợp đồng `Model`, nên thêm mô hình mới không phải sửa `SceneHost`.
- Thụt lề 4 dấu cách, riêng JSON và YAML là 2; cấu hình ở `.editorconfig`.
- Mỗi commit một việc. Không đẩy code khi lint, test hoặc build còn đỏ.

## Câu hỏi còn mở

| Cần từ bạn | Trước phase | Nếu chưa có |
|---|---|---|
| Hosting: đề xuất Vercel hoặc Cloudflare Pages, đều nối thẳng với GitHub | 4 | Dùng Vercel |
| Xác nhận nội dung từng dự án, nhất là HRM | 5 | Chỉ viết những gì có trong CV |
| Cho phép để email thật trong repo công khai; link LinkedIn | 6 | Ẩn nút chưa có link |
| Tên, ngày cấp, link xác thực của AWS SAA và 5 chứng chỉ Claude | 10 | Không đưa cái chưa xác nhận |
| CV một trang kiểu Harvard; việc bạn làm từ 11/2024 đến 02/2025 | 14 | Dùng CV hiện tại |
