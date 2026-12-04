# Cập nhật Phòng Thực hành 3D thống nhất – V1

## Mục tiêu
- Tập trung các nội dung thực hành vào một địa chỉ `/practice`.
- Điều hướng nội dung bằng bảng điều khiển trong cùng giao diện; mỗi lần chỉ hiển thị một mô-đun.
- Giữ lại các mô phỏng và quy trình thực hành đã có bằng cách chuyển component vào `src/components/practice/modules/`.
- Các đường dẫn cũ tự chuyển về mô-đun tương ứng trong `/practice` để giữ liên kết tương thích.

## Tệp thay đổi
- `src/app/practice/page.tsx`: điểm vào duy nhất của Phòng Thực hành.
- `src/components/practice/PracticeRoom.tsx`: giao diện và điều hướng tập trung.
- `src/components/practice/modules/MeasurementDashboard.tsx`: phiếu đo, xử lí sai số, lưu báo cáo Supabase, CSV và in PDF.
- `src/components/practice/modules/PencilCircumference.tsx`
- `src/components/practice/modules/StoneVolume.tsx`
- `src/components/practice/modules/TableLength.tsx`
- `src/components/practice/modules/BowlCircumference.tsx`
- `src/components/practice/modules/Khtn7Practice.tsx`
- Các route con `/practice/*` chuyển hướng về `/practice?module=...`.
- `/simulations` chuyển hướng về `/practice`.

## Các mô-đun hiện được tích hợp
- Đo lường và báo cáo.
- Đo chu vi bút chì bằng chỉ.
- Đo thể tích viên đá bằng phương pháp dời chỗ.
- Đo chiều dài bàn.
- Đo chu vi miệng chén.
- Năm bài thực hành KHTN 7 đã có trong mã nguồn.

## Phạm vi bảo toàn
- Không sửa `.env` hoặc `.env.example`.
- Không sửa schema/migration Supabase.
- Không sửa các phòng khác, CMS hoặc cấu hình triển khai.
- Không thêm thư viện hoặc thay đổi `package.json`.

## Kiểm tra
- `node scripts/check-syntax.cjs`: 88 tệp, không phát hiện lỗi cú pháp ở thời điểm kiểm tra.
- Chưa xác nhận được `next build`/typecheck hoàn chỉnh vì bộ ZIP không có `package-lock.json` và môi trường hiện tại không cài được dependencies đầy đủ.
- Cần chạy `npm install` tại môi trường dự án rồi `npm run build` trước khi triển khai production.
