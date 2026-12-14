# VIETNAM GO — BÁO CÁO TÍNH NĂNG & KỊCH BẢN DEMO

**Tên đầy đủ:** Vietnam Go – Ứng dụng cảnh báo sớm và phân luồng giao thông thông minh  
**Định vị:** Smart Traffic Flow / Demand-aware Mobility  
**Phạm vi minh họa:** Hành lang Metro số 1, Xa lộ Hà Nội – An Phú – Thủ Thiêm, TP.HCM  
**Trạng thái:** Web prototype tương tác; số liệu và tác động điều phối đều là mô phỏng.

## 1. Ý tưởng cốt lõi

Vietnam Go không chỉ tìm đường nhanh nhất cho từng cá nhân. Ứng dụng hướng đến việc giúp toàn mạng lưới giao thông vận hành hiệu quả hơn bằng cách tác động đồng thời vào ba quyết định: người dân đi tuyến nào, lựa chọn phương tiện gì, và thông tin dự báo được chuyển đến trung tâm điều hành như thế nào.

Vấn đề được đặt ra là khi mọi người đều tự chọn cùng một tuyến được cho là nhanh nhất, lưu lượng có thể dồn vào một số tuyến và tạo ra điểm nghẽn mới. Vietnam Go minh họa cách phân bổ nhu cầu giữa nhiều tuyến, khuyến khích phương tiện công cộng và cung cấp dữ liệu hỗ trợ điều hành.

## 2. Các nhóm tính năng

### 2.1. Tổng quan giao thông (Overview)
- Dashboard giới thiệu tình hình giao thông trong kịch bản giờ cao điểm 07:00.
- Bản đồ mô phỏng hành lang Xa lộ Hà Nội – An Phú – Thủ Thiêm, thể hiện các tuyến và điểm nóng.
- Các chỉ số minh họa: lưu lượng dự báo, mức tải trung bình, thay đổi thời gian di chuyển và số người chuyển sang Metro.
- Khối **AI Traffic Insight** diễn giải nguy cơ dồn tải và đưa ra đề xuất phân bổ một phần nhu cầu sang tuyến khác.
- Nút **Khám phá hành trình** dẫn đến màn hình so sánh phương án di chuyển.

**Thông điệp khi quay:** “Vietnam Go nhìn bài toán ở cấp độ mạng lưới, thay vì chỉ tối ưu thời gian của một người.”

### 2.2. Lộ trình đa phương thức (Multimodal Routes)
- Kịch bản người dùng: di chuyển từ Khu đô thị ĐHQG TP.HCM đến khu vực trung tâm lúc 07:00.
- Chuyển đổi giữa hai phương thức: xe máy và Metro kết hợp xe buýt gom.
- So sánh thời gian, chi phí ước tính và mức phát thải tương đối.
- Ba phương án tuyến A/B/C có mức tải, thời gian và chi phí khác nhau; người xem có thể bấm chọn từng tuyến.
- Hệ thống nhấn mạnh tuyến được khuyến nghị không nhất thiết là tuyến nhanh nhất cho một cá nhân, mà là phương án phù hợp hơn với trạng thái tải của mạng lưới.

**Thông điệp khi quay:** “Người dùng có thêm lựa chọn phương tiện và thấy được hệ quả của việc chọn từng tuyến.”

### 2.3. Phân tải thông minh (Traffic Distribution)
- Bản đồ minh họa các tuyến và điểm nóng.
- Bảng phân bổ thể hiện tỷ lệ người dùng được gợi ý vào từng tuyến.
- Chỉ số cân bằng mạng lưới (Network Balance Score) dùng để minh họa chất lượng phân bổ.
- Nút **Chạy mô phỏng** bật/tắt trạng thái mô phỏng để người quay thể hiện đây là một luồng tương tác, không phải ảnh tĩnh.
- Ý tưởng kỹ thuật: máy chủ ghi nhận số lượng người đã được phân vào từng tuyến, từ đó điều chỉnh khuyến nghị để tránh tất cả người dùng cùng đổ về một tuyến.

**Thông điệp khi quay:** “Khi một tuyến gần quá tải, hệ thống có thể khuyến nghị một phần nhu cầu sang các tuyến còn khả năng tiếp nhận.”

### 2.4. An toàn hành trình (Journey Safety)
- Cảnh báo các khu vực/nút giao có rủi ro trong hành trình minh họa.
- Nhắc người dùng chú ý phương tiện cắt ngang, điểm giao cắt và khu vực đông người đi bộ.
- Thẻ nhắc nhở tuân thủ tín hiệu đèn giao thông; không khẳng định mức phạt cụ thể nếu chưa đối chiếu văn bản pháp luật hiện hành.
- Định hướng an toàn khi dùng xe máy: cảnh báo trực quan, không gây xao nhãng; cơ chế khóa thao tác khi xe đang chạy là yêu cầu thiết kế cần được kiểm chứng khi triển khai thực tế.

**Thông điệp khi quay:** “Điều phối thông minh phải đi cùng an toàn, không khuyến khích người lái thao tác điện thoại khi đang di chuyển.”

### 2.5. Go Rewards
- Điểm thưởng minh họa cho các hành vi tích cực: đi theo tuyến điều phối, sử dụng Metro/xe buýt và tuân thủ an toàn.
- Hồ sơ điểm và cấp độ người dùng.
- Thẻ **Vietnam Go Recap** tổng hợp hành vi di chuyển xanh để chia sẻ.

**Thông điệp khi quay:** “Ứng dụng không chỉ cảnh báo mà còn tạo động lực để người dùng duy trì lựa chọn có trách nhiệm.”

### 2.6. Trung tâm điều hành (Traffic Management Center)
- Dashboard phía cơ quan quản lý với lưu lượng dự báo, chu kỳ đèn mô phỏng, số xe buýt tiếp cận và mức độ ùn tắc.
- Biểu đồ lưu lượng theo thời gian tại nút An Phú.
- **Transit Signal Priority (TSP):** minh họa đề xuất ưu tiên tín hiệu cho xe buýt khi tiếp cận nút giao.
- **Variable Message Sign (VMS):** bảng thông tin điện tử mô phỏng thông điệp điều tiết, ví dụ khuyến nghị tuyến Mai Chí Thọ.
- Sơ đồ kiến trúc: Người dùng → Ứng dụng/API → Máy chủ phân tải → Trung tâm điều hành → Hạ tầng tín hiệu/ bảng VMS.

**Thông điệp khi quay:** “Dữ liệu từ phía người dân có thể trở thành đầu vào hỗ trợ dự báo và ra quyết định ở cấp điều hành. TSP và VMS trong bản demo là mô phỏng, chưa kết nối thiết bị thật.”

## 3. Kịch bản demo đề xuất (3–4 phút)

| Thời lượng | Thao tác | Lời dẫn chính |
|---|---|---|
| 0:00–0:25 | Mở Tổng quan | Giới thiệu bài toán dồn tải và triết lý tối ưu toàn mạng lưới. |
| 0:25–0:55 | Chỉ vào bản đồ An Phú và AI Insight | Hệ thống dự báo điểm nóng và gợi ý phân tải. |
| 0:55–1:35 | Mở Lộ trình, đổi Xe máy/Metro, chọn A/B/C | So sánh phương tiện và tải tuyến, không chỉ nhìn tuyến nhanh nhất. |
| 1:35–2:10 | Mở Phân tải, bấm Chạy mô phỏng | Giải thích cách chia nhu cầu và cân bằng mạng lưới. |
| 2:10–2:40 | Mở An toàn và Go Rewards | Cảnh báo an toàn và khuyến khích hành vi tích cực. |
| 2:40–3:35 | Mở Trung tâm điều hành | Trình bày dự báo, TSP, VMS và kiến trúc hệ thống. |
| 3:35–3:55 | Trở về Tổng quan hoặc kết bằng logo | “Mỗi lựa chọn cá nhân góp phần tạo nên hiệu quả chung — để đường đông vẫn thông.” |

## 4. Những điểm cần nói chính xác

- Đây là **prototype web tương tác**, chưa phải ứng dụng đang vận hành ngoài thực tế.
- Các số liệu lưu lượng, thời gian, tỷ lệ phân bổ, điểm thưởng và biểu đồ hiện tại là **dữ liệu mô phỏng** phục vụ trình diễn.
- Bản đồ là sơ đồ trực quan hóa khu vực, không phải bản đồ định tuyến/GPS trực tiếp.
- AI Traffic Insight là nội dung minh họa logic khuyến nghị; không nên tuyên bố đã huấn luyện hoặc kết nối mô hình AI giao thông thật nếu nhóm chưa triển khai.
- TSP, VMS và điều khiển đèn là đề xuất/mô phỏng. Triển khai thực tế cần dữ liệu đầu vào, tích hợp kỹ thuật, phê duyệt và phối hợp với cơ quan có thẩm quyền.

## 5. Checklist trước khi quay

- [ ] Mở trang ở độ phân giải 1920×1080 hoặc 1600×900; zoom trình duyệt 90–100%.
- [ ] Đóng các tab và thông báo không liên quan.
- [ ] Quay thử đường dẫn Tổng quan → Lộ trình → Phân tải → An toàn → Rewards → Trung tâm điều hành.
- [ ] Bấm thử nút Khám phá hành trình, đổi phương thức, chọn tuyến và nút Chạy mô phỏng.
- [ ] Không đọc các số mô phỏng như số liệu đo đạc thực tế.
- [ ] Kết thúc bằng thông điệp “Đường đông vẫn thông”.
