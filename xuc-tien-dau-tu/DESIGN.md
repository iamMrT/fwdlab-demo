# DESIGN.md · Trần Minh Khôi, tư vấn đầu tư FDI (thương hiệu mẫu FwdLab)

## 1. Khí chất
Ý tưởng: **đường bay về khu công nghiệp**. Nhà đầu tư nước ngoài bay từ Seoul, Osaka, Đài Bắc, Thâm Quyến, Singapore về một mảnh đất trống ở Bắc Ninh hay Đồng Nai. Người tư vấn là người vẽ đường đi đó. Mọi hiệu ứng bám vào hình ảnh tuyến bay và toạ độ: đường tự vẽ, điểm đến sáng lên, toạ độ ghi bằng chữ mono. Ba tính từ: rõ ràng, có số liệu, đáng tin.

## 2. Màu
| Token | Mã | Vai trò | Nguồn |
|---|---|---|---|
| --bg | #FFFFFF | nền | Meridian Bureau: nền trắng sạch |
| --sf | #F1F2F4 | mặt phụ, ô bảng | CINDE: nền xám lạnh rất nhạt quanh biểu đồ ngành |
| --ink | #0B0D10 | chữ, khối tối | Meridian: chữ gần đen |
| --mu | #5B616B | chữ phụ (6,3:1 trên trắng) | thang trung tính |
| --ac | #1F3A8A | màu nhấn duy nhất: xanh mực hồ sơ, nút, đường tuyến | CINDE: xanh navy của nhóm ngành Advanced Manufacturing |
| --ac2 | #8FB0FF | cùng tông, chỉ dùng trên nền tối | sáng hơn của --ac |
| --dark | #0B0F1A | hero, phần quy trình | ảnh KCN chụp chiều, phủ tối |
Không dùng màu cờ, không gradient, không vàng (đã dùng cho mẫu tiếng Đức).

## 3. Chữ
Hanken Grotesk 400/500/600 (thay grotesk của Meridian), tiêu đề chữ thường, khoảng chữ −0,04em, hero tới 132px. JetBrains Mono 500 chỉ cho toạ độ, mã dự án, diện tích, số vốn.

## 4. Thành phần
Nút chính khối xanh mực chữ trắng, bo 6px (Meridian: nút đen bo tròn, đổi sang bo 6px cho hợp hồ sơ tài chính). Nút phụ viền. Thẻ dự án là hàng ngang có mã, ngành, tỉnh, diện tích, vốn (kiểu bảng dữ liệu của CINDE), không phải thẻ bo tròn giống nhau. Bộ lọc là chữ gạch chân kèm số đếm.

## 5. Bố cục
Hero tối toàn màn hình: ảnh KCN mờ 40%, đường bay SVG, ảnh chân dung nổi. Sau đó đổi nhịp: dải số liệu, hồ sơ 2 cột, danh sách dịch vụ một mục lớn kèm ảnh, quy trình cuộn ngang trên nền tối, bảng dự án, bản đồ tỉnh dạng thanh dữ liệu (học từ CINDE), bảng so sánh, ghi chép, hỏi đáp, form.

## 6. Độ nổi
Không bóng, trừ hộp thông báo và thanh liên hệ nổi.

## 7. Nên / không nên
Nên: số liệu có đơn vị và mốc thời gian, tên tỉnh theo địa giới từ 1/7/2025, ghi rõ tên nhà đầu tư giữ kín. Không: cờ các nước, hình quả địa cầu 3D, icon tay bắt tay, lời khen bịa.

## 8. Responsive
Lề clamp(18px,4vw,48px). Dưới 900px: quy trình chuyển dọc, bảng dự án thành thẻ, thanh dưới 3 nút (Zalo, Gọi, Gửi nhu cầu).

## 9. Làm tiếp
Thay tên, ảnh chân dung thật, dự án thật (khách đồng ý công bố), số liệu thật. Bỏ dải "Bản dựng thử" khi bàn giao. Bản thật mở index, có robots.txt cho bot AI, llms.txt, sitemap.

## Bảng tham chiếu
| Quyết định | Trang | Ghi nhận | Áp vào |
|---|---|---|---|
| Đề tài xúc tiến FDI, dữ liệu theo ngành | CINDE: Invest in Costa Rica (Awwwards Nominee 15/7/2021) | vòng ngành có mã màu, đường nối các năng lực, nền xám lạnh | bảng tỉnh dạng thanh dữ liệu, mã dự án |
| Nền trắng, chữ đen lớn | The Meridian Bureau (Awwwards Nominee 15/12/2026) | tiêu đề grotesk rất lớn căn giữa, nền trắng, nút đen | tiêu đề lớn chữ thường, nền trắng |
| Màu nhấn | CINDE | xanh navy cho nhóm sản xuất | --ac #1F3A8A |

Ghi chú: không đo được font bằng JS trên trang gốc (máy làm việc không mở được cinde.org); số liệu trên lấy từ ảnh chụp trang Awwwards.

## SEO, AEO, GEO đã làm trong demo
Một H1; title 50–60 ký tự; mô tả 150–160 ký tự; JSON-LD Person, ProfessionalService, FAQPage; câu định nghĩa "Tư vấn xúc tiến đầu tư FDI là..."; câu hỏi làm tiêu đề, trả lời 40–60 chữ ngay dưới; bảng so sánh; bài viết có ngày đăng và tên người viết; ảnh có alt. Demo để noindex vì là bản dựng thử.
