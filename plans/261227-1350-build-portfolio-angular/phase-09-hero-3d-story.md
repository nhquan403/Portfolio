---
phase: 9
title: "Hero 3D sáu bước"
status: pending
priority: P2
effort: "5 buổi"
dependencies: [8]
---

# Phase 9: Hero 3D sáu bước

Dự kiến xong: **23/01**. Bản mẫu cần khớp: [`design.html`](../261227-1014-angular-portfolio-vim/design.html).

## Mục tiêu

Cuộn trang thì sáu mô hình tháo lắp nối tiếp nhau, chữ và mô hình đổi bên.

## File

- Tạo: `src/app/content/story.ts`
- Tạo: `src/app/features/home/hero/stage/models/` (layers, steps, devices, gateway, cache, storage)
- Tạo: `src/app/features/home/hero/stage/{scroll-progress.ts,stage.ts}` và spec
- Sửa: `src/app/features/home/hero/hero.html`

## Việc phải làm

- [ ] Viết hàm thuần đổi vị trí cuộn thành bước và tiến độ, test ở các mốc biên.
- [ ] Dựng vật liệu kính và ánh sáng dùng chung.
- [ ] Mô hình 1: khối bốn lớp. So với bản mẫu rồi mới làm tiếp.
- [ ] Mô hình 2 đến 6, mỗi mô hình một commit.
- [ ] Chuyển cảnh: mảnh bay ra rồi lắp thành mô hình kế.
- [ ] Kéo để xoay và dời; chạm vẫn cuộn trang bình thường trên điện thoại.
- [ ] Thanh chỉ bước bên phải, bấm được.

## Vim luyện trong bài

Chọn khối dọc `Ctrl-v` + `I`, `gn` sửa kết quả tìm, thay thế `:%s///gc`, gấp code `za`.

## Phải giải thích được khi phỏng vấn

Vì sao tách phần tính tiến độ khỏi phần vẽ. InstancedMesh giảm số lệnh vẽ ra sao.

## Kiểm tra trước khi qua bài sau

- [ ] Lint, test, build qua
- [ ] Cuộn nhanh lên xuống không mất mảnh nào
- [ ] Đo thời gian khung hình trên máy và điện thoại của bạn, ghi vào phase này

## Commit

- `feat: map scroll to story steps`
- `feat: add layers model`
- `feat: add remaining story models`
- `feat: add drag to rotate`

## Rủi ro và cách xử lý

Bài nặng nhất. Tới 23/01 chưa xong thì giữ các mô hình đã có và đi tiếp; thiếu mô hình nào thì bước đó dùng nền chuyển màu.
