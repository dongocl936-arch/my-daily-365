# MY DAILY 365 V1.0 FULL

**Làm việc khoa học, sống chủ động.** Ứng dụng PWA tiếng Việt, giao diện lấy cảm hứng từ phong cách tối giản của ChatGPT, thương hiệu và biểu tượng riêng. Không yêu cầu tài khoản, API, thư viện bên ngoài hay máy chủ xử lý dữ liệu.

## Tính năng

- Hôm nay: tổng quan, danh sách việc, tiến độ, việc quá hạn, thói quen.
- Công việc: thêm/sửa/xóa, tìm kiếm, lọc lĩnh vực/trạng thái; ngày, giờ, ưu tiên, quan trọng/khẩn cấp, ghi chú; lặp ngày, ngày làm việc, tuần, tháng. Có thể xóa một lần hoặc cả chuỗi. Lặp tháng bỏ qua tháng không có ngày tương ứng. Việc quá hạn chỉ tính công việc không lặp; xem lịch để kiểm tra các lần lặp trước đây.
- Lịch tháng: chuyển tháng, chọn ngày, xem và thêm việc.
- Thói quen: đánh dấu theo ngày, tổng kết tuần; không đánh dấu trước ngày bắt đầu hoặc ngày tương lai.
- Mục tiêu: chỉ tiêu, đơn vị, tiến độ, hạn và ghi chú.
- Ghi chú: tạo, sửa, xóa, ghim.
- Thống kê: 7/30/90 ngày, số lần công việc được lên lịch và hoàn thành, phân bổ lĩnh vực. Thay đổi/xóa lịch lặp có thể thay đổi số liệu lịch sử.
- Gợi ý kế hoạch: ma trận Eisenhower, ba việc ưu tiên; quy tắc cục bộ, **không phải AI sinh văn bản**.
- Cài đặt: sáng/tối/theo hệ thống, xuất/nhập JSON, xóa dữ liệu có xác nhận, PWA ngoại tuyến, nhắc việc trong ứng dụng.

## Triển khai GitHub Pages (không cần lập trình)

1. Giải nén ZIP. Mở thư mục `my-daily-365`.
2. Vào https://github.com/new, tạo repository mới (ví dụ `my-daily-365`), chọn Public nếu dùng GitHub Pages miễn phí.
3. Trong repository, chọn **Add file → Upload files**. Tải **nội dung bên trong** thư mục, gồm `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, `README.md`, `.nojekyll` (nếu hiện), và thư mục `icons` với 5 tệp. Không tải nguyên ZIP thay cho mã nguồn. Nếu trình chọn tệp không hỗ trợ thư mục, dùng máy tính hoặc GitHub web tạo thư mục `icons` bằng cách tạo tệp `icons/.gitkeep`, sau đó mở thư mục và tải 5 ảnh vào đó. `.nojekyll` là tùy chọn với bộ mã nguồn này.
4. Bấm **Commit changes**. Vào **Settings → Pages**, mục Build and deployment: Source = Deploy from a branch; Branch = main; Folder = / (root). Bấm Save.
5. Khi GitHub hiển thị địa chỉ Pages, mở đường dẫn đó. Ví dụ `https://TEN-TAI-KHOAN.github.io/my-daily-365/` (thay TEN-TAI-KHOAN bằng tên thật của bạn).
6. Kiểm tra logo, công việc mới, tải lại trang và chế độ ngoại tuyến. Không cần thêm khóa API.

Nếu sử dụng iPhone, giải nén bằng ứng dụng Tệp; có thể chọn nhiều tệp trong màn hình tải lên của GitHub, nhưng nếu iOS không giữ cấu trúc thư mục khi tải, hãy dùng cách tạo thư mục `icons` ở bước 3. Không công khai bản sao JSON cá nhân lên repository.

## Cài trên điện thoại

- iPhone: mở đường dẫn GitHub Pages bằng Safari, Chia sẻ → Thêm vào màn hình chính → Thêm.
- Android: mở bằng Chrome, menu ⋮ → Cài đặt ứng dụng hoặc Thêm vào màn hình chính. Tên mục có thể thay đổi tùy phiên bản.
- Windows/macOS: mở bằng Chrome hoặc Edge; dùng tùy chọn cài ứng dụng nếu trình duyệt hỗ trợ.
- Mở online lần đầu và để service worker tải đủ các tệp. Sau đó có thể dùng offline. Trình duyệt nhúng trong Zalo/Facebook có thể không hỗ trợ đầy đủ PWA; nên mở bằng Safari/Chrome.

## Chạy thử trên máy tính

Mở terminal tại thư mục chứa `index.html`, chạy `python -m http.server 8000`, rồi mở `http://localhost:8000/`. Không nên mở bằng `file://` vì service worker cần HTTPS hoặc localhost. Khi cập nhật, thay các tệp tương ứng và đổi biến `CACHE` trong `sw.js` sang phiên bản mới để làm mới bộ nhớ đệm.

## Bảo mật và giới hạn

- Dữ liệu lưu trong IndexedDB của trình duyệt; LocalStorage là dự phòng nếu không mở được IndexedDB. Không đồng bộ giữa các thiết bị, trình duyệt hoặc địa chỉ website. Dữ liệu không mã hóa riêng ở cấp ứng dụng. Không lưu mật khẩu, khóa API hay thông tin nhạy cảm.
- Cài đặt → Xuất dữ liệu để sao lưu JSON. Khôi phục thay thế toàn bộ dữ liệu sau xác nhận. Xóa dữ liệu web, trình duyệt riêng tư hoặc hệ điều hành thu hồi bộ nhớ có thể làm mất dữ liệu.
- Nhắc việc chỉ xuất hiện trong ứng dụng khi trang đang mở, hiển thị và kiểm tra trong 5 phút sau giờ hẹn; không báo thức hệ thống và không push khi đóng app.
- Không có kết nối Google Calendar, AI API, giọng nói hay đồng bộ cloud trong V1.0. Đây là các chức năng dự kiến của phiên bản sau.
- Tránh mở nhiều tab rồi chỉnh sửa cùng lúc vì dữ liệu được lưu dưới dạng một bản trạng thái; tab lưu sau có thể ghi đè thay đổi của tab khác.
- Chỉ xuất bản mã nguồn tĩnh; không tải lên dữ liệu cá nhân.
