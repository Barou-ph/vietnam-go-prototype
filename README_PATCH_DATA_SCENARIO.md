# Vietnam Go — Patch cập nhật kịch bản & dữ liệu

## Cách áp dụng
1. Tắt `npm run dev` bằng Ctrl+C.
2. Giải nén ZIP vào thư mục gốc repo hiện tại `VietnamGo_Prototype`.
3. Chọn Replace khi Windows hỏi ghi đè.
4. Chạy lại `npm run dev`.

## File trong patch
- `app/page.tsx`: sửa kịch bản hành trình, hiển thị khoảng thời gian giả định, giá vé có điều kiện và phần giải thích dữ liệu đầu vào.
- `app/globals.css`: style cho phần giải thích và các thẻ nguồn dữ liệu.
- `docs/VIETNAM_GO_FEATURE_REPORT.md`: report cho Quân và nhóm.
- `docs/DEMO_SCRIPT.md`: lời dẫn quay demo.

Không thay đổi cấu trúc repo, package.json hoặc các thư viện.
