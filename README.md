
# Flashcards App

## Giới thiệu
Flashcards App là ứng dụng học từ vựng tiếng Anh qua thẻ ghi nhớ, giúp người dùng ôn tập và kiểm tra kiến thức một cách trực quan, dễ sử dụng.

## Tính năng chính
- Quản lý bộ thẻ từ vựng (thêm, xóa thẻ)
- Hiển thị thẻ dạng lật với hiệu ứng đẹp mắt, màu sắc thay đổi khi lật
- Phân trang danh sách thẻ (mỗi trang tối đa 14 thẻ, 7 thẻ mỗi hàng, 2 hàng dọc)
- Chế độ Quiz: chọn đáp án đúng trong 4 lựa chọn, điểm số được tính tự động
- Câu hỏi quiz xuất hiện ngẫu nhiên, đáp án cũng được trộn ngẫu nhiên
- Sau khi chọn đáp án, tự động chuyển câu hỏi sau 2 giây hoặc có thể nhấn nút "Câu tiếp"
- Giao diện responsive, dễ sử dụng trên cả máy tính và thiết bị di động

## Cấu trúc dự án
- `src/`: mã nguồn React frontend
  - `components/`: các component chính như Flashcard, FlashcardList, Quiz
- `backend/QA.json`: dữ liệu thẻ từ vựng (có thể chỉnh sửa trực tiếp)

## Cách sử dụng
1. Cài đặt dependencies:
	```bash
	npm install
	```
2. Chạy ứng dụng:
	```bash
	npm start
	```
3. Truy cập tại địa chỉ `http://localhost:3000`

## Đóng góp
Bạn có thể đóng góp thêm từ vựng bằng cách chỉnh sửa file `backend/QA.json` hoặc phát triển thêm tính năng mới.

## Tác giả
- 22IT275-Le Long Thien
