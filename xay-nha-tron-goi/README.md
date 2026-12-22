# Demo ngành xây nhà trọn gói: Nhà Vuông (thương hiệu mẫu)

Bản dựng thử FwdLab cho công ty thiết kế, thi công xây nhà trọn gói (nhà phố, biệt thự, nhà cấp 4). Tên Nhà Vuông, đơn giá, công trình, đội ngũ, địa chỉ, mã số thuế là dữ liệu mẫu.

- Link: https://iammrt.github.io/fwdlab-demo/xay-nha-tron-goi/ (repo iamMrT/fwdlab-demo, thư mục xay-nha-tron-goi)
- Thanh đen trên cùng: PA1 (website + công cụ dự toán + quản trị khách và đơn giá) / PA2 (thêm Cổng chủ nhà: tiến độ, nhật ký ảnh, thanh toán, hồ sơ; xuất PDF dự toán). Dữ liệu demo lưu localStorage của trình duyệt.
- Số liệu thị trường có nguồn trên trang: VTC News 25/11/2026 (đơn giá, hệ số móng mái), Batdongsan.com.vn (hệ số hầm, sân), Luật Xây dựng 135/2025/QH15 (miễn phép từ 1/7/2026), Tuổi Trẻ 10/12/2025.
- Thiết kế: xem DESIGN.md (tham chiếu Dwell, Site of the Day 19/12/2026 và PDA Architecture, Site of the Day 05/12/2026).
- Ảnh: Pexels (nhà phố hoàng hôn Kon Tum, nhà cấp 4, biệt thự, đổ sàn, thợ xây tường Hải Phòng, công trình hẻm, bản vẽ) và 2 ảnh nội thất có sẵn trong repo. Ảnh mẫu, thay bằng ảnh công trình thật.
- Đã kiểm bằng Playwright ở 390 và 1440px: không tràn ngang, không lỗi JS; luồng dự toán → gửi yêu cầu → Quản trị → sửa đơn giá → Cổng chủ nhà chạy đúng.

## 3 mẫu giao diện (thêm 22/12/2026)

Cùng dữ liệu, cùng cách tính (chung.js), thanh "Mẫu giao diện" ở trên cùng để khách chuyển qua lại:

- Mẫu 1 · Bản vẽ: /xay-nha-tron-goi/ (bản đầy đủ, có Quản trị và Cổng chủ nhà).
- Mẫu 2 · Xanh công trình: /xay-nha-tron-goi/mau-2/ (xanh than, chữ Be Vietnam Pro đậm, thanh menu kính nổi, hai lối xây mới / xây lại nhà cũ, đơn giá dạng tab có khối nhà isometric, dự toán 5 câu hỏi, danh mục công trình kéo ngang, 5 bước có icon, đồng hồ TP.HCM). Tham chiếu Agrobex Deweloper (Awwwards Nominee 06/12/2026).
- Mẫu 3 · Ảnh công trình: /xay-nha-tron-goi/mau-3/ (trắng đen, Lexend chữ thường, ảnh toàn màn hình, màn chờ "xây ● ở", câu tuyên bố sáng dần theo cuộn, trình chiếu 5 công trình, danh sách công trình có ảnh chạy theo chuột, dự toán dạng câu sửa chữ gạch chân, quy trình ảnh dính, cụm ảnh parallax). Tham chiếu BBF (Awwwards Nominee 14/12/2026).
- Form ở mẫu 2, 3 lưu chung localStorage nv_leads nên yêu cầu gửi ở đó hiện trong Quản trị của mẫu 1.
- Đã kiểm Playwright 390 và 1440px: không tràn ngang, không lỗi JS; nhà cấp 4 8×15 m, sân 30 m², móng đơn ra 1.504.500.000đ ở cả mẫu 1 và mẫu 2.

## Trang chủ làm lại (22/12/2026, theo Awwwards)

- Mẫu 1: phần đầu trang là bản vẽ mặt đứng của chính căn nhà (anh/ban-ve-nha-pho.jpg, dựng từ ảnh bằng lọc cạnh). Một kính tròn đi theo chuột (điện thoại: chạm kéo, để yên thì kính tự trôi) soi ra ảnh thật bên dưới; cuộn xuống thì kính phóng ra cả màn hình, thanh "bản vẽ → nhà thật" chạy theo. Tham chiếu A life in storeys (Awwwards Nominee 16/12/2026).
- Mẫu 2: mô hình 3D nhà phố 5×16 m (three.js r160, để trong vendor/, giấy phép MIT). Kéo để xoay, chọn 1–5 tầng thì tầng mới rơi xuống lắp vào, kéo giờ 06:00–21:00 thì trời, nắng, bóng đổi theo, tối thì đèn cửa sổ sáng. Giá, m² quy đổi, số ngày tính lại theo chung.js. Máy không có WebGL thì hiện ảnh. Tham chiếu Varaždin novogradnja (Awwwards Nominee 24/11/2026).
- Mẫu 3: màn trắng, chữ "xây nhà · để ở" hai bên một khung hình ngôi nhà; cuộn thì khung mở rộng thành ảnh toàn màn hình, chữ tách ra, rồi hiện câu giới thiệu và nút tính chi phí. Tham chiếu BBF (Awwwards Nominee 14/12/2026).
