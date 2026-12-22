# Demo ngành xây nhà trọn gói: Nhà Vuông (thương hiệu mẫu)

Bản dựng thử FwdLab cho công ty thiết kế, thi công xây nhà trọn gói (nhà phố, biệt thự, nhà cấp 4). Tên Nhà Vuông, đơn giá, công trình, đội ngũ, địa chỉ, mã số thuế là dữ liệu mẫu.

- Link: https://iammrt.github.io/fwdlab-demo/xay-nha-tron-goi/ (repo iamMrT/fwdlab-demo, thư mục xay-nha-tron-goi)
- Thanh đen trên cùng: PA1 (website + công cụ dự toán + quản trị khách và đơn giá) / PA2 (thêm Cổng chủ nhà: tiến độ, nhật ký ảnh, thanh toán, hồ sơ; xuất PDF dự toán). Dữ liệu demo lưu localStorage của trình duyệt.
- Số liệu thị trường có nguồn trên trang: VTC News 25/11/2026 (đơn giá, hệ số móng mái), Batdongsan.com.vn (hệ số hầm, sân), Luật Xây dựng 135/2025/QH15 (miễn phép từ 1/7/2026), Tuổi Trẻ 10/12/2025.
- Thiết kế: xem DESIGN.md (tham chiếu Dwell, Site of the Day 19/12/2026 và PDA Architecture, Site of the Day 05/12/2026).
- Ảnh: Pexels (nhà phố hoàng hôn Kon Tum, nhà cấp 4, biệt thự, đổ sàn, thợ xây tường Hải Phòng, công trình hẻm, bản vẽ) và 2 ảnh nội thất có sẵn trong repo. Ảnh mẫu, thay bằng ảnh công trình thật.
- Đã kiểm bằng Playwright ở 390 và 1440px: không tràn ngang, không lỗi JS; luồng dự toán → gửi yêu cầu → Quản trị → sửa đơn giá → Cổng chủ nhà chạy đúng.
