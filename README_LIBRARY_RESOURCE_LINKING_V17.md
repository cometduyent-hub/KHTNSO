# KHTN SỐ – V17: Hoàn thiện học liệu theo bài trong phòng Thư viện

## Phạm vi cập nhật

Chỉ cập nhật luồng CMS tài nguyên và phòng Thư viện:

- `src/components/admin/ResourceManager.tsx`
- `src/components/admin/CurriculumManager.tsx`
- `src/components/CurriculumLibrary.tsx`

Không sửa các phòng thực hành, thí nghiệm, trò chơi, bảng tương tác, phòng thi, đăng nhập hoặc các biến môi trường.

## Chức năng

1. CMS tài nguyên tải tệp PDF, DOC/DOCX, MP4/WEBM và ảnh PNG/JPG/WEBP lên bucket riêng tư `khtnso-resources` (giới hạn 50 MB/tệp).
2. Chọn môn học, khối lớp rồi chọn đúng bài trong cây chương trình trước khi lưu tài nguyên.
3. Lưu `lesson_id` cùng `subject_code`, `book_code`, `media_kind` và metadata của tệp. Tệp vẫn được lưu ở Supabase Storage, không đưa dữ liệu nhị phân vào bảng.
4. Có thể dùng URL ngoài thay cho tệp tải lên.
5. Danh sách CMS hiển thị bài học đang được liên kết; có thể mở, sửa, xóa và xuất CSV như trước.
6. Phòng Thư viện hiển thị số lượng học liệu đã xuất bản ngay trên từng bài; khi chọn bài sẽ tải danh sách học liệu có `lesson_id` tương ứng.
7. Khi bài chưa có học liệu, Thư viện hiển thị hướng dẫn và liên kết mở CMS với sẵn khối lớp/bài học cần thêm.

## Điều kiện Supabase

Dự án cần có các migration nền đã nằm trong thư mục `supabase/migrations`, đặc biệt:

- `20261011_khtnso_v11.sql` (bảng tài nguyên và Storage bucket/policies)
- `20261021_v15_learning_suite_additive.sql` (các trường bổ sung cho resources, gồm `subject_code`, `book_code`, `media_kind`)
- `20261022_v16_multisubject_curriculum.sql` (các trường `subject_code`, `book_code` cho curriculum)

Không tắt RLS và không đưa service-role key vào trình duyệt. Người tải tệp cần hồ sơ `profiles` đang hoạt động với role `admin` hoặc `teacher`, cùng policy Storage tương ứng. Học liệu cần trạng thái `published` mới hiển thị với người dùng thư viện.

## Quy trình sử dụng

1. Mở `/admin/resources`.
2. Chọn môn và khối lớp ở khu vực “Liên kết học liệu vào cây chương trình”.
3. Chọn đúng bài học (có thể lọc theo môn, lớp và bộ sách trong CMS cây chương trình).
4. Nhập tên, chọn loại tài nguyên, chọn tệp hoặc nhập URL.
5. Chọn trạng thái `Công khai` để học liệu xuất hiện trong phòng Thư viện.
6. Mở `/library`, chọn môn/khối và chọn bài vừa gắn để kiểm tra.

## Kiểm tra

- Đã chạy kiểm tra transpile cú pháp TypeScript/TSX trên toàn bộ 81 tệp: không phát hiện lỗi cú pháp.
- Chưa chạy được `next build`/typecheck đầy đủ trong môi trường đóng gói này vì các dependency của dự án chưa được cài đặt; lệnh cài đặt đã hết thời gian chờ.
- Chưa thể xác minh upload thực tế trên Supabase của người dùng vì không có quyền truy cập dự án Supabase đang triển khai.
