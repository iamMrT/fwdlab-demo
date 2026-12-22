# DESIGN.md · Nhà Vuông, xây nhà trọn gói (thương hiệu mẫu FwdLab)

## 1. Khí chất
Ý tưởng: **bản vẽ thành nhà**. Khách xây nhà sợ nhất hai thứ: tiền phát sinh và không biết nhà mình đang tới đâu. Mọi phần của trang bám vào một bản vẽ mặt cắt nhà phố nét xanh: nó tự vẽ khi tải trang, mọc từng tầng theo 7 bước thi công, và vẽ lại đúng số tầng, kiểu mái khách chọn trong công cụ dự toán. Ba tính từ: rõ tiền, đúng hẹn, thấy được.

## 2. Màu
| Token | Mã | Vai trò | Nguồn |
|---|---|---|---|
| --frame | #161616 | khung tối bao hero, nền khối tối | PDA Architecture (Awwwards ghi #161616) |
| --bg | #FFFFFF | nền chính | trung tính sạch (không dùng be #ECEAE5 của PDA) |
| --sf | #F2F2F1 | mặt phụ, ô bảng | hạ sắc từ #F5F4ED của Dwell xuống gần không sắc |
| --ink | #111111 | chữ | #161616 của PDA |
| --mu | #5E5E5E | chữ phụ, 6,4:1 trên trắng | thang trung tính |
| --bp | #A9CFF0 | nét bản vẽ, chữ lớn trên nền tối | màu chữ hero của Dwell (đo bằng mắt trên ảnh chụp 22/12/2026) |
| --bp2 | #1C5D9E | cùng sắc xanh, dùng trên nền trắng (6,6:1) | đậm hoá từ --bp |
Xanh bản vẽ là màu nhấn duy nhất. Ảnh công trình mang màu ấm, giao diện giữ trắng đen.

## 3. Chữ
Newsreader 400/500 cho tiêu đề lớn, chữ thường, cỡ tới 150px, khoảng chữ −0,03em (đổi từ serif chữ thường cỡ lớn của Dwell). Geist 400/500/600 cho chữ nội dung và nút (đổi từ grotesk của PDA). JetBrains Mono 500 chỉ cho số đo, đơn giá, mã công trình, ngày.

## 4. Thành phần
Nút chính nền đen chữ trắng bo 999px như nút Register của Dwell; nút phụ viền. Bảng đơn giá và bảng hệ số là bảng thật có đường kẻ mảnh. Bộ lọc công trình là chữ gạch chân kèm số đếm. Thanh dưới cùng trên điện thoại 3 nút: Zalo, Gọi, Dự toán.

## 5. Bố cục
Hero kiểu Dwell: khung tối 10px, thẻ ảnh bo 16px bên trong, ba dòng chữ lớn rải trái, phải, giữa quanh một thẻ ảnh đổi công trình. Sau đó đổi nhịp: đoạn chữ sáng dần, dải chữ chạy, bảng giá trên nền trắng, công cụ dự toán trên nền tối, quy trình cuộn ngang với bản vẽ mọc tầng, ảnh tràn màn hình, lưới công trình kiểu danh sách dự án của PDA.

## 6. Độ nổi
Không bóng, trừ hộp thoại và thanh liên hệ nổi. Hai mức bo: 8px (nút, ô nhập), 16px (ảnh, khung).

## 7. Nên / không nên
Nên: ảnh công trình Việt Nam (hẻm, đổ sàn, thợ xây tường), số có đơn vị và ngày cập nhật, nguồn ở ngay câu. Không: ảnh người nước ngoài làm đội ngũ, mũ bảo hộ vàng làm biểu tượng, gradient, thẻ ba cột bằng nhau, chữ in hoa giãn.

## 8. Responsive
Lề clamp(16px,4vw,48px). Dưới 900px: chữ hero xếp dọc, quy trình chuyển dọc, bản vẽ thu nhỏ trên đầu mỗi bước, bảng giá chuyển thành thẻ cuộn ngang.

## 9. Làm tiếp
Thay tên, logo, ảnh công trình thật, đơn giá thật, đội ngũ thật. Bỏ dải "bản dựng thử" khi bàn giao, bỏ noindex.

## Bảng tham chiếu
| Quyết định | Trang | Đo được | Áp vào |
|---|---|---|---|
| Khung tối bao hero | Dwell, Site of the Day 19/12/2026 (dwell.au) | viền tối #161605 khoảng 10px, thẻ sáng #F5F4ED bo góc bên trong | khung #161616, thẻ ảnh bo 16px |
| Chữ hero | Dwell | serif chữ thường rất lớn "a new / way / home" rải trái, phải, giữa; thẻ video ở giữa; đoạn mô tả serif nhỏ góc dưới phải | Newsreader "xây nhà / trọn gói, / chốt một giá" quanh thẻ ảnh công trình |
| Tách chữ, sáng dần | Dwell | tiêu đề và đoạn văn tách từng chữ cái (đọc từ cây trợ năng) | tiêu đề trồi từng chữ, đoạn định nghĩa sáng dần theo cuộn |
| Công cụ so sánh | Dwell | biểu đồ "Wealth built by year" chọn 5/7/10 năm, ghi rõ ví dụ "Croydon, VIC 4-bed · $1,080,000" | công cụ dự toán chọn tầng, móng, mái, gói; ghi ví dụ nhà 5×20 ở Hiệp Bình |
| Màn chờ | Dwell | thanh "Loading 0%" | số % chạy kèm bản vẽ nhà tự vẽ |
| Hero ảnh tràn, nav chữ thường | PDA Architecture, Site of the Day 05/12/2026 (pda.archi) | video công trình tràn màn hình, nav grotesk 16px chữ thường, nút "Contact us" viên sáng | ảnh nhà phố hoàng hôn làm nền hero, nav Geist 15px |
| Danh sách dự án | PDA | tên dự án + địa điểm, ảnh lớn đổi theo dòng đang rê | lưới công trình: mã, phường, m², chi phí, ngày bàn giao |
| Màu | Dwell #161605/#F5F4ED, PDA #161616/#ECEAE5 (Awwwards ghi) | nền tối gần đen + sáng ấm | giữ #161616, đổi nền sáng sang trắng và #F2F2F1 cho sạch |

## Mẫu 2 · Xanh công trình
- Màu: --nv #161A33, --sf #F3F4F7, --ice #DDE3F5, chữ #12142A. Font: Be Vietnam Pro 300–600, JetBrains Mono cho số.
- Hiệu ứng: chữ hero trượt lên từng dòng, ảnh hero thu dần, số chạy từng chữ số (2017, 126, 42), khối nhà isometric dựng tầng theo số tầng, menu kính ẩn khi cuộn xuống, kéo chuột danh mục.
- Không chữ nghiêng, không tô màu một chữ trong tiêu đề.

## Mẫu 3 · Ảnh công trình
- Màu: #0E0E0E / #fff / #F4F4F2. Font: Lexend 300–500, tiêu đề chữ thường.
- Hiệu ứng: màn chờ hai chữ có chấm, header đổi màu theo nền sáng/tối, trình chiếu ảnh mở kiểu rèm có thanh thời gian 6 giây và vuốt trên điện thoại, ảnh nổi theo chuột ở danh sách công trình (điện thoại hiện ảnh nhỏ trong dòng), ảnh quy trình đổi theo bước, 4 ảnh trôi khác tốc độ.
