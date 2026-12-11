# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Trợ lý chat AI

- Khung chat: `src/ChatBot.jsx`, dữ liệu và câu trả lời có sẵn: `src/chatData.js`, hàm máy chủ: `api/chat.js`.
- Biến môi trường trên Vercel: `GEMINI_API_KEY` (bắt buộc để dùng AI), `GEMINI_MODEL` (tuỳ chọn, mặc định `gemini-3.1-flash-lite`).
- Đổi biến môi trường xong phải Redeploy thì bản đang chạy mới nhận.
- Chưa có khóa, hết lượt miễn phí hoặc Gemini lỗi: bot tự trả lời theo dữ liệu trên web và mời nhắn Zalo.
