---
phase: 5
title: "Work, Experience, How I work"
status: in-progress
priority: P1
effort: "4 buổi"
dependencies: [3]
---

# Phase 5: Work, Experience, How I work

Dự kiến xong: **09/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Người xem hiểu bạn đã làm gì chỉ bằng chữ và hình, chưa cần 3D.

## File

- Tạo: `src/app/content/{projects.ts,jobs.ts,principles.ts}`
- Tạo: `src/app/features/home/work/` (work, project-panel, project-card)
- Tạo: `src/app/features/home/experience/`
- Tạo: `src/app/features/home/how-i-work/`
- Tạo: `src/app/features/home/work/screens/` (ba màn hình sản phẩm)

## Việc phải làm

- [ ] Đối chiếu từng câu với CV thật trước khi gõ; câu nào tôi suy ra thì bạn xác nhận hoặc bỏ.
- [ ] Gõ kiểu `Project`, `Job` và dữ liệu.
- [ ] Ba tấm lớn xếp chồng khi cuộn bằng `position: sticky`: HealthCare, Carz, POS.
- [ ] Ba thẻ nhỏ: Buymed warehouse, HRM, Circa ERP.
- [ ] Experience: cột trái đứng yên, năm và thanh Frontend/Backend chạy theo công ty đang đọc.
- [ ] How I work: dải bốn bước.
- [ ] Test: đủ sáu dự án, đủ năm công ty, công ty đang đọc đổi đúng.

## Đang dừng ở đây (02/01)

Trên `main` tại `9d2760c` đã có danh sách năm thẻ công ty (`jobs.ts`, `experience/`, `experience/job-card/`); lint, 5 test, build đều qua.

**Sửa trước khi làm tiếp**, trong `job-card.html`:

1. Dòng 2: `justiry-between` thành `justify-between`.
2. Dòng 20: `ckass=` thành `class=`. Hiện bốn việc của mỗi công ty không chia hai cột.

**Chưa làm của mục Experience:** cột trái đứng yên với năm và thanh Frontend/Backend; màu ô nổi bật riêng cho từng công ty. Chủ dự án chưa xác nhận nội dung trong `jobs.ts` đúng với CV.

## Vim luyện trong bài

Macro `qa ... q` rồi `@a` để nhập danh sách công việc, `cit` sửa trong thẻ, `vat` chọn cả thẻ, `Ctrl-a` tăng số.

## Phải giải thích được khi phỏng vấn

Vì sao xếp chồng bằng CSS chứ không bằng JavaScript. Vì sao tách `project-panel` và `project-card` thay vì một component nhiều cờ.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] So ảnh ở 1360, 820 và 390px
- [ ] Đọc trôi chảy khi tắt CSS: thứ tự tiêu đề đúng

## Commit

- `feat: add project content`
- `feat: add work section`
- `feat: add experience section`
- `feat: add how I work section`

## Rủi ro và cách xử lý

Ba màn hình sản phẩm có rất nhiều SVG. Phần hình thì chép vào bằng `:r`, phần logic thì tự gõ.
