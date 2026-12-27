---
phase: 8
title: "Nền móng Three.js"
status: pending
priority: P1
effort: "3 buổi"
dependencies: [4, 7]
---

# Phase 8: Nền móng Three.js

Dự kiến xong: **18/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Có bộ khung 3D dùng chung: tự dọn, tự dừng khi khuất, có phương án dự phòng.

## File

- Tạo: `src/app/shared/three/scene-host.ts` và spec
- Tạo: `src/app/shared/three/{spring.ts,spring.spec.ts}`
- Tạo: `src/app/shared/three/{model.ts,capabilities.ts,quality.ts}`
- Tạo: `src/app/shared/three/gradient-backdrop.ts`
- Tạo: `src/app/features/home/hero/stage/`

## Việc phải làm

- [ ] Cài `three` và `@types/three`, khóa phiên bản.
- [ ] Viết lò xo tắt dần bằng hàm thuần, test hội tụ và không vọt lố.
- [ ] Chốt hợp đồng chung `Model`: `object`, `update(dt)`, `dispose()`.
- [ ] Viết `SceneHost`: canvas, camera, đổi cỡ, dừng khi khuất hoặc ẩn tab, dọn hết khi component bị hủy.
- [ ] Viết phần dò máy: không có WebGL hoặc người dùng tắt chuyển động thì giữ nền tĩnh.
- [ ] Tự giảm độ nét khi khung hình chậm.
- [ ] Vẽ nền chuyển màu bằng shader, nạp cả phần 3D bằng `@defer`.

## Vim luyện trong bài

Tìm và sửa hàng loạt `Space sr`, danh sách lỗi `Space xx`, `]d`/`[d`, quickfix `]q`/`[q`.

## Phải giải thích được khi phỏng vấn

Rò rỉ bộ nhớ GPU là gì và vì sao phải `dispose`. Vì sao 3D không được làm chậm lần hiện chữ đầu tiên.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua; gói đầu tiên không chứa `three`
- [ ] Vào rồi ra trang 20 lần, số geometry và texture không tăng
- [ ] Tắt WebGL thì trang vẫn đủ nội dung

## Commit

- `feat: add spring helper`
- `feat: add three scene host`
- `feat: add gradient backdrop with static fallback`

## Rủi ro và cách xử lý

Bản mẫu dùng Three.js 0.160, dự án dùng bản mới hơn; ánh sáng và màu có thể lệch. So ảnh ngay với khối đầu tiên.
