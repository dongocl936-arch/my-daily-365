# MY DAILY 365 V6.0 FULL

PWA tiếng Việt, nâng cấp từ V3.0. Mặc định lưu dữ liệu tại thiết bị (IndexedDB, LocalStorage dự phòng), không yêu cầu đăng nhập. 17 màn hình: công việc, lịch, thói quen, mục tiêu, ghi chú, kế hoạch, tập trung, nhật ký, trợ lý, dự án, báo cáo, đồng bộ và kết nối lịch. Trợ lý mặc định dùng quy tắc cục bộ, không phải mô hình AI trực tuyến.

## 1. Cập nhật GitHub Pages
- Xuất JSON trong Cài đặt của phiên bản cũ trước khi nâng cấp. V5 đọc sao lưu V1–V5. Dữ liệu thường được giữ nếu cùng địa chỉ, trình duyệt và vùng lưu trữ. Không hạ cấp V3 bằng bản sao V4.
- Bản ONE_FILE: chỉ tải index.html lên thư mục gốc nhánh main. Không có manifest/service worker; không đảm bảo chạy ngoại tuyến hay cài PWA đầy đủ. Nếu bản PWA cũ vẫn được cache, tải lại khi có mạng hoặc xóa riêng bộ nhớ đệm service worker (không xóa dữ liệu trang).
- Bản FULL: giải nén ZIP, tải index.html, styles.css, app.js, manifest.webmanifest, sw.js, .nojekyll và thư mục icons/ lên gốc nhánh main. Không cần tải server.mjs hoặc supabase.sql lên GitHub. Không tải tệp sao lưu cá nhân hay khóa bí mật lên GitHub.
- Settings → Pages → Deploy from a branch → main → /(root) → Save. Kiểm tra Actions và địa chỉ Pages. Nếu 404, kiểm tra index.html nằm ở gốc nhánh triển khai, repo và trạng thái Pages.
- iPhone: Safari → Chia sẻ → Thêm vào màn hình chính. Android: Chrome → menu → Cài đặt ứng dụng (nếu hỗ trợ). PWA chỉ ngoại tuyến sau khi đã tải trực tuyến và hoàn tất cache.

## 2. Đồng bộ nhiều thiết bị (tùy chọn)
Cần một dự án Supabase do bạn quản lý. Có thể phát sinh chi phí tùy gói và hạn mức. Không có tài khoản cloud được tạo sẵn.
1. Tạo dự án ở https://supabase.com/; mở SQL Editor và chạy toàn bộ supabase.sql. Script tạo bảng daily365_snapshots và RLS giới hạn mỗi người chỉ đọc/ghi/xóa hàng của chính mình. Kiểm tra RLS đã bật; không thêm chính sách cho anon. SQL thiết kế cho dự án mới, tránh sử dụng bảng trùng tên với ứng dụng khác.
2. Authentication → Users: tạo người dùng email/mật khẩu và xác nhận email theo thiết lập dự án. Tắt đăng ký công khai nếu chỉ dùng cá nhân. Dùng mật khẩu riêng, không dùng lại mật khẩu tài khoản khác.
3. Trong Project Settings/API keys (hoặc hộp Connect của dự án), lấy URL https://<project>.supabase.co và publishable key hoặc legacy anon key. Tuyệt đối không dùng secret, service_role, database password hay OpenAI key ở phía trình duyệt.
4. Mở MY DAILY 365 → Đồng bộ → nhập URL, khóa công khai, email, mật khẩu tài khoản Supabase. Đăng nhập. Phiên/token chỉ giữ trong bộ nhớ trang; tải lại cần đăng nhập lại. Khi hết hạn, ngắt kết nối rồi đăng nhập lại. Không lưu mật khẩu trong app.
5. Thiết bị A: xuất JSON dự phòng, chọn Kiểm tra bản sao, Gửi dữ liệu lên và xác nhận. Thiết bị B: mở cùng app, đăng nhập cùng dự án/tài khoản, xuất JSON dự phòng rồi Nhận dữ liệu về và xác nhận. Mỗi lượt gửi thay thế bản sao cloud; nhận thay thế bản cục bộ. Không hợp nhất từng công việc, không chạy nền. Sửa ở một thiết bị rồi gửi trước khi đổi thiết bị.
6. Kiểm tra revision trước ghi; nếu bản sao đổi giữa lúc kiểm tra và ghi, app báo xung đột. Không tự ghi đè. Bản sao tối đa 5 MB. Xóa bản sao online chỉ xóa bản cloud; không xóa dữ liệu trên thiết bị. Dữ liệu cloud gồm công việc, ghi chú, thói quen, dự án, nhật ký, mục tiêu, cài đặt, lịch sử tập trung; không gồm mật khẩu, token, hội thoại. Truyền HTTPS, không mã hóa đầu cuối. Không gửi dữ liệu nhạy cảm; quản trị viên dự án có thể truy cập dữ liệu. Không dùng chung tài khoản trên máy không tin cậy.

## 3. Kết nối lịch
Mở Kết nối lịch → chọn khoảng ngày (tối đa 366) → Xuất .ics. Công việc có giờ dùng múi giờ hiện tại của thiết bị và chuyển sang UTC; không giờ là cả ngày. Việc lặp được xuất thành sự kiện riêng từng ngày, bỏ qua lần đã xóa; có thể gồm việc đã hoàn thành nếu chọn. Chỉ xuất tên công việc, thời điểm/thời lượng, không xuất nội dung ghi chú. Google Calendar trên máy tính: Settings → Import & export → Import → chọn tệp .ics và lịch đích. Apple Calendar: mở tệp trên thiết bị hỗ trợ nhập. Đây là trao đổi một chiều thủ công, không phải OAuth hay đồng bộ hai chiều. Nhập nhiều lần có thể trùng sự kiện. Kiểm tra ngày giờ sau nhập.

## 4. Trợ lý AI tùy chọn
GitHub Pages dùng trợ lý cục bộ. Chỉ chạy AI trực tuyến trên máy tính riêng bằng server.mjs (Node.js 20+). Đặt OPENAI_API_KEY và OPENAI_MODEL trong biến môi trường phía máy chủ, chạy `node server.mjs`, mở http://127.0.0.1:8765. Chỉ gửi câu hỏi người dùng xác nhận; không gửi lịch hoặc nhật ký tự động. API có thể tính phí. Không public máy chủ này, không đưa key lên GitHub. Chưa kiểm thử bằng API thật.

## 5. Giới hạn
Nhắc việc chỉ hoạt động khi trang đang mở. Không đồng bộ tự động, không hỗ trợ Google Calendar OAuth, không có mã hóa đầu cuối. Kiểm thử dịch vụ Supabase thật, nhập lịch thật và thiết bị thực tế cần thực hiện sau cấu hình. Sao lưu JSON định kỳ. Hạn chế lưu thông tin riêng tư, bí mật trên thiết bị dùng chung.

## V5.0 – Agent lập kế hoạch cục bộ
- Mở AI Agent từ menu. Chọn hôm nay/ngày mai, khung giờ, khoảng nghỉ, ngân sách phút. Có thể chọn chuyển việc quá hạn (đổi ngày gốc của công việc).
- Agent đọc các việc chưa hoàn thành, ưu tiên theo mức quan trọng/khẩn cấp, xếp việc một lần chưa có giờ và các việc quá hạn đủ điều kiện. Giữ nguyên lịch cố định, việc lặp và việc có lịch sử. Không xếp vào thời gian đã qua.
- Xem trước, rồi xác nhận. Nếu danh sách thay đổi thì cần tạo lại đề xuất. Có thể hoàn tác lần áp dụng gần nhất trong phiên nếu danh sách chưa thay đổi. Lịch sử 100 lần áp dụng/hoàn tác được lưu vào bản sao JSON.
- Không chạy nền, không tự thực hiện, không gọi mô hình AI trong màn hình Agent. Tích hợp AI trực tuyến tùy chọn V3 vẫn cần máy chủ riêng. Supabase và ICS giữ nguyên như V4.
- Khi nâng cấp, xuất bản sao JSON trước; không dùng bản sao V5 để hạ cấp.


## V6.0 – Workflow Automation
Mở menu Tự động hóa. Tạo quy trình hoặc dùng 4 mẫu có sẵn. Chọn kích hoạt thủ công/hằng ngày/ngày làm việc/hằng tuần, điều kiện, hành động tạo danh sách việc hoặc ghi chú tổng kết. Chọn Xem trước rồi xác nhận. Mỗi quy trình chạy tối đa một lần mỗi ngày; việc trùng tên trong ngày được bỏ qua.

Tự chạy mặc định tắt. Để tự tạo mục mới, bật quyền tự chạy trong từng quy trình, rồi bật chế độ tự chạy trong phiên. Chỉ chạy khi trang hiển thị; kiểm tra mỗi 15 giây. Không chạy nền, không hồi tố ngày trước, không gửi email hay dữ liệu ra ngoài. Chỉ dùng một tab/thiết bị để tự chạy, tránh ghi đè dữ liệu cục bộ hoặc xung đột đồng bộ. Chế độ tự chạy tắt khi tải lại, nhập bản sao hoặc sửa quy trình. Nhật ký lưu 200 lượt. Xóa quy trình không xóa việc đã tạo. Không có hoàn tác workflow; có thể sửa/xóa từng mục thủ công.

V6.0 đọc bản sao V1.0–V5.0 và giữ khóa lưu trữ cũ. Sao lưu trước khi cập nhật; không khôi phục bản V6 vào bản cũ. Các chức năng AI trực tuyến/Supabase vẫn cần cấu hình riêng.
