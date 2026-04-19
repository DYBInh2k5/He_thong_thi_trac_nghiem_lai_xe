# 🚗 Hệ Thống Thi Trắc Nghiệm GPLX 2025

Ứng dụng web thi trắc nghiệm Giấy phép lái xe (GPLX) được xây dựng trên nền tảng **React (TypeScript)**, **Vite** và **Tailwind CSS**. Nội dung được cập nhật mới nhất theo **Luật Trật tự, an toàn giao thông đường bộ 2024** (có hiệu lực từ ngày 01/01/2025).

## ✨ Tính năng chính

- **🎯 Đầy đủ 15 hạng bằng lái**: Hỗ trợ ôn luyện từ hạng A1, A, B1 đến các hạng nâng cao như B, C, D, E và các hạng kéo rơ moóc (BE, CE, DE...).
- **🆕 Cập nhật Luật 2025**: Tích hợp các quy định mới nhất về hệ thống 12 điểm bằng lái, quy tắc an toàn cho trẻ em, và xe đưa đón học sinh.
- **🖼️ Hình ảnh trực quan**: Bộ câu hỏi biển báo và sa hình sắc nét, hỗ trợ tính năng phóng to (zoom) để quan sát chi tiết.
- **⚠️ Cảnh báo câu hỏi điểm liệt**: Đánh dấu rõ ràng các câu hỏi quan trọng, giúp người dùng tránh lỗi sai dẫn đến trượt ngay lập tức.
- **⏱️ Đồng hồ đếm ngược**: Mô phỏng thời gian thi thực tế cho từng hạng bằng.
- **📝 Xem lại kết quả**: Hiển thị đáp án đúng, đáp án đã chọn và giải thích chi tiết cho từng câu hỏi sau khi nộp bài.
- **📱 Giao diện Responsive**: Hoạt động mượt mà trên cả máy tính, máy tính bảng và điện thoại di động.

## 🚀 Công nghệ sử dụng

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Build Tool**: Vite

## 🛠️ Hướng dẫn cài đặt và chạy dự án

### 1. Yêu cầu hệ thống
- Đã cài đặt **Node.js** (phiên bản 18 trở lên)
- Đã cài đặt **npm** hoặc **yarn**

### 2. Cài đặt các thư viện phụ thuộc
```bash
npm install
```

### 3. Chạy dự án ở chế độ phát triển
```bash
npm run dev
```
Sau đó truy cập vào địa chỉ: `http://localhost:5173/`

### 4. Build dự án để đưa lên production
```bash
npm run build
```

## 📂 Cấu trúc thư mục chính

- `src/App.tsx`: Chứa toàn bộ logic xử lý quiz và giao diện chính.
- `src/data/questions.ts`: Chứa dữ liệu 15 hạng bằng và bộ câu hỏi chuẩn 2025.
- `src/index.css`: Cấu hình Tailwind CSS và các style tùy chỉnh.

## 📄 Giấy phép
Dự án được phát triển nhằm mục đích học tập và hỗ trợ cộng đồng ôn thi GPLX.

## 🔗 Liên kết
- **Repository**: [https://github.com/DYBInh2k5/He_thong_thi_trac_nghiem_lai_xe](https://github.com/DYBInh2k5/He_thong_thi_trac_nghiem_lai_xe)

---
*Chúc các bạn ôn tập tốt và đạt kết quả cao trong kỳ thi sát hạch!*
