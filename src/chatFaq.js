// Kho câu hỏi đáp anh Rum đã duyệt. Chatbot đọc kho này trước khi trả lời khách,
// và ưu tiên dùng các câu trả lời ở đây hơn là mời khách nhắn Zalo.
//
// Cách thêm: câu nào bot chưa trả lời được sẽ được gửi về Telegram của cửa hàng.
// Anh nhắn câu trả lời đúng cho Claude, Claude thêm một dòng vào danh sách dưới đây rồi đưa lên web.
// Mỗi mục: { q: "câu khách hỏi (ý chính)", a: "câu trả lời anh đã duyệt", date: "ngày thêm" }
// Chỉ ghi điều anh xác nhận. Không ghi số điện thoại, số tài khoản hay thông tin riêng của khách.
export const FAQ = [
  { q: "Phí ship đi tỉnh bao nhiêu", a: "Phí ship tỉnh bên vận chuyển sẽ báo cho anh chị ạ.", date: "2026-12-23" },
  { q: "Ship đi tỉnh bao lâu thì nhận được hàng", a: "Tầm 3-5 ngày sẽ nhận được hàng.", date: "2026-12-23" },
  { q: "Có xuất hóa đơn VAT không", a: "Có xuất VAT ạ.", date: "2026-12-23" },
  { q: "Có thợ lắp đặt không", a: "Có thợ lắp đặt nội thành ạ (TP. Hồ Chí Minh). Chi phí lắp và khu vực khác thì nhân viên báo qua Zalo.", date: "2026-12-23" },
];
