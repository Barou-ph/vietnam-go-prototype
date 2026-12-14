# Vietnam Go — Patch package

Giải nén ZIP này vào thư mục gốc repo `vietnam-go-prototype` và chọn **Replace files** nếu Windows hỏi.

Files included:
- `app/page.tsx` — gắn logo mới vào sidebar và recap.
- `app/globals.css` — chỉnh CTA hero không chạm footer, tăng chiều sâu/animation và responsive polish.
- `public/vietnam-go-logo.png` — logo gốc; muốn thay logo sau này chỉ cần thay file này bằng PNG cùng tên.
- `docs/VIETNAM_GO_FEATURE_REPORT.md` — report tính năng và kịch bản để Quân đọc/quay demo.

Sau khi đè file, chạy lại `npm run dev`. Nếu server đang chạy, Next.js thường tự reload; nếu chưa, Ctrl+C rồi chạy lại.
