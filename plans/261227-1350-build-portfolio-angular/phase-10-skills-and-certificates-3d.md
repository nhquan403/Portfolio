---
phase: 10
title: "Skills và Certificates 3D"
status: pending
priority: P2
effort: "4 buổi"
dependencies: [8]
---

# Phase 10: Skills và Certificates 3D

Dự kiến xong: **27/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Bàn phím 28 phím và tủ sáu huy hiệu, đều có bản chữ đầy đủ.

## File

- Tạo: `src/app/content/{skills.ts,certificates.ts}`
- Tạo: `src/app/features/home/skills/` và `skills/keyboard-model.ts`
- Tạo: `src/app/features/home/certificates/` và `certificates/cabinet-model.ts`
- Tạo: `public/certificates/*.webp` (chép từ `img/`)

## Việc phải làm

- [ ] Làm bản HTML trước: danh sách kỹ năng và danh sách chứng chỉ có link xác thực.
- [ ] Dựng bàn phím bằng `InstancedMesh`; rê chuột hoặc gõ chữ cái đầu để xem.
- [ ] Không bắt phím khi đang gõ trong ô nhập.
- [ ] Dựng tủ kính, cánh mở khi cuộn tới, huy hiệu không xoay khi rê chuột.
- [ ] Nối nút tên chứng chỉ với huy hiệu trong tủ.

## Vim luyện trong bài

Text object nâng cao `daf`, `cif`, `yac` theo Treesitter; nhảy nhanh bằng flash `s`.

## Phải giải thích được khi phỏng vấn

Vì sao làm bản HTML trước rồi mới phủ 3D lên. Ba canvas trên một trang tốn gì và mình giới hạn ra sao.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] Tắt WebGL vẫn đọc đủ kỹ năng và chứng chỉ
- [ ] Link xác thực mở đúng huy hiệu của bạn

## Commit

- `feat: add skills section`
- `feat: add skills keyboard model`
- `feat: add certificates section`
- `feat: add certificate cabinet model`

## Rủi ro và cách xử lý

Cần bạn xác nhận tên, ngày cấp và link của từng chứng chỉ. Cái nào chưa xác nhận thì không đưa lên.
