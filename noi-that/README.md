# Demo ngành nội thất: Nhà Hiên (thương hiệu giả định)

Bộ demo FwdLab dùng để gửi khách ngành nội thất. Mọi tên, logo, số liệu, địa chỉ, giá và đánh giá đều là nội dung giả định.

| Thư mục | Nội dung |
|---|---|
| `gioi-thieu-360/` | Website giới thiệu doanh nghiệp kiểu 360°: mở đầu bằng ảnh 360° phòng thật, đi từ phòng này sang phòng khác, giới thiệu, dịch vụ, công trình, quy trình, đánh giá mẫu, hỏi đáp, form đặt lịch. Link phòng: `#phong-1`, `#phong-2`, `#phong-3`. |
| `phuong-an-3d/` | Trang 3 phương án thiết kế trong 3 phòng 360°, có giá từng món và so sánh. Link phương án: `#phuong-an-1`, `#phuong-an-2`, `#phuong-an-3`. |
| `website/` | Website bán hàng nội thất đầy đủ: sản phẩm, phòng mẫu, ước tính chi phí, công trình, xưởng, showroom. |
| `logo/` | Logo Nhà Hiên (SVG) và biểu tượng tab. |

Mỗi thư mục là trang tĩnh, mở `index.html` qua một máy chủ web (GitHub Pages, Netlify…). Mở thẳng bằng file:// thì ảnh 360° không tải được do trình duyệt chặn.

Các trang liên kết với nhau bằng đường dẫn tương đối (`../phuong-an-3d/`, `../gioi-thieu-360/`), nên giữ nguyên cấu trúc thư mục khi đưa lên GitHub.

## Nguồn ảnh
- Ảnh 360°: Lythwood Lounge, Relax Inn Seaview Suite, Glasshouse Interior, Poly Haven (CC0).
- Ảnh khác: Pexels (giấy phép Pexels), ghi là ảnh mẫu trên trang.
- Trình xem 360°: three.js r147 (MIT).

Biểu mẫu không gửi dữ liệu đi đâu.
