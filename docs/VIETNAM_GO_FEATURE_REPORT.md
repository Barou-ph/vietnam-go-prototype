# VIETNAM GO — FEATURE & DEMO BRIEF
*Cập nhật: 14/12/2026 · Dành cho Quân khi chuẩn bị quay demo*

## 1. Sản phẩm trong một câu

**Vietnam Go** là prototype ứng dụng điều phối nhu cầu đi lại: đề xuất phương thức/tuyến phù hợp cho từng người, đồng thời phân bổ nhu cầu giữa các tuyến để tránh tình trạng mọi người cùng dồn vào một con đường.

> Quan trọng: bản hiện tại là **prototype tương tác với dữ liệu mô phỏng**, chưa kết nối GPS người dùng, API lịch trình vận tải, camera, trung tâm điều hành hay đèn tín hiệu thật. Khi quay, dùng các từ “mô phỏng”, “đề xuất”, “dự kiến”, “hướng tích hợp”.

## 2. Kịch bản minh họa thống nhất

- **Người dùng:** một sinh viên ở Khu đô thị ĐHQG TP.HCM.
- **Giờ xuất phát:** 07:00, ngày thường.
- **Điểm đầu:** khu đô thị ĐHQG / khu vực Ga Đại học Quốc Gia.
- **Điểm cuối:** khu vực Ga Bến Thành, sau đó đi bộ đến phố đi bộ Nguyễn Huệ.
- **Hai phương án so sánh:** xe máy và Metro số 1 kết hợp chặng tiếp cận/đi bộ; xe buýt gom chỉ được đưa vào nếu xác định được tuyến kết nối phù hợp.
- **Thời gian trong UI:** 45–60 phút cho xe máy và 40–55 phút cho phương án công cộng là **khoảng giả định minh họa door-to-door**, không phải kết quả đo Google Maps hay ETA trực tiếp. Quân cần nói rõ điều này nếu được hỏi.

### Giá vé — phải nói đúng

- Metro số 1: giá vé lượt được công bố trong khoảng **6.000–20.000 đồng**, tùy cự ly và hình thức thanh toán.
- Vé tháng Metro dành cho học sinh/sinh viên: **150.000 đồng/30 ngày**. Đây là vé tháng, không được gọi là giá một lượt.
- Tại ngày 14/12/2026, TP.HCM đang triển khai miễn vé trên **134 tuyến xe buýt** thuộc chương trình đến hết **31/12/2026**. Không được khẳng định mọi tuyến buýt đều miễn phí; cần kiểm tra mã tuyến kết nối cụ thể có thuộc danh sách hay không.
- Không dùng con số “18.000đ cho toàn bộ Metro + buýt” như một giá cố định.

## 3. Sáu khu vực chức năng

### 3.1 Tổng quan
Dashboard giới thiệu tình hình giao thông mô phỏng tại hành lang Metro số 1, điểm nóng An Phú, các chỉ số tải và khuyến nghị điều phối. Các con số như lưu lượng dự báo, mức tải và phần trăm cải thiện chỉ là dữ liệu minh họa trong prototype.

### 3.2 Lộ trình đa phương thức
Cho người dùng so sánh xe máy với Metro và chặng kết nối. Mục tiêu không chỉ là tìm tuyến nhanh nhất mà còn cân nhắc tải mạng lưới và khả năng chuyển sang giao thông công cộng.

### 3.3 Phân tải thông minh
Mô phỏng việc chia người dùng sang nhiều tuyến theo tỷ lệ. Đây là cách minh họa tư duy **system-optimal routing**: tránh việc mọi người cùng nhận một khuyến nghị giống nhau và tạo điểm nghẽn mới.

### 3.4 An toàn hành trình
Hiển thị cảnh báo điểm giao cắt và nhắc nhở an toàn. Nội dung cảnh báo trong demo là minh họa, không phải cảnh báo tai nạn/thời tiết theo thời gian thực.

### 3.5 Go Rewards
Minh họa điểm thưởng cho lựa chọn di chuyển xanh và hành vi tuân thủ gợi ý điều phối. Chưa tích hợp hệ thống tích điểm hoặc tài khoản thực.

### 3.6 Trung tâm điều hành
Mô phỏng góc nhìn quản lý: dự báo luồng đến nút giao, gợi ý ưu tiên xe buýt và hiển thị thông tin VMS. Đây là **đề xuất hỗ trợ ra quyết định**, chưa gửi lệnh điều khiển tới đèn tín hiệu thật.

## 4. “Dữ liệu khác” là dữ liệu gì?

Hai nhóm dữ liệu Quân/Bảo đang nêu là đúng hướng và là dữ liệu nền tảng:

1. **Dữ liệu vận tải công cộng:** lịch chạy Metro theo ga/chiều, tần suất, thời gian giữa các ga; mạng lưới xe buýt, mã tuyến, vị trí trạm, lịch chạy, thời gian chờ, điểm trung chuyển, giá vé và điều kiện miễn/giảm vé.
2. **Dữ liệu vị trí ẩn danh của người dùng:** người dùng tự nguyện chia sẻ vị trí; hệ thống chỉ cần vùng xuất phát–đích hoặc dữ liệu tổng hợp theo ô không gian và khung giờ để ước lượng nhu cầu, không cần hiển thị lịch sử GPS cá nhân.

Để làm đủ chức năng phân tải và trung tâm điều hành, nên bổ sung thêm:

3. **Dữ liệu mạng lưới đường:** bản đồ đường, hướng lưu thông, kết nối giữa các đoạn, năng lực/tốc độ tham chiếu.
4. **Dữ liệu giao thông tổng hợp:** lưu lượng hoặc tốc độ theo đoạn đường, thời điểm ùn tắc, sự cố/đóng đường.
5. **Dữ liệu nút giao và tín hiệu:** vị trí nút, pha đèn/chu kỳ hiện hành, luồng xe theo hướng, ưu tiên xe buýt (nếu cơ quan quản lý cung cấp).

### Quy tắc riêng tư cần nêu trong thuyết minh

- Chỉ thu thập vị trí khi người dùng đồng ý và bật chia sẻ.
- Ưu tiên chuyển tọa độ thành vùng/ô lưới và tổng hợp theo khung giờ.
- Không hiển thị tên, số điện thoại, tài khoản hoặc đường đi GPS của từng cá nhân trên màn hình điều hành.
- Giới hạn quyền truy cập, thời gian lưu và mục đích sử dụng; cho phép người dùng tắt chia sẻ vị trí.
- Nếu chưa có dữ liệu thật, phải ghi rõ dữ liệu demo là dữ liệu giả lập.

## 5. Nguồn dữ liệu tham khảo để ghi trong hồ sơ

- HURC1 / đơn vị vận hành Metro số 1: lịch chạy, ga, thời gian vận hành.
- Trung tâm Quản lý giao thông công cộng TP.HCM: dữ liệu tuyến buýt, điểm dừng, lịch chạy, chính sách vé.
- MultiGo: tham khảo trải nghiệm tra cứu và kết nối phương tiện công cộng; không mặc định rằng nhóm có quyền truy cập API.
- Cơ quan quản lý giao thông TP.HCM: dữ liệu mạng lưới, lưu lượng, sự cố và tín hiệu giao thông.
- Dữ liệu vị trí do người dùng Vietnam Go tự nguyện chia sẻ và được ẩn danh/tổng hợp theo thiết kế quyền riêng tư.

## 6. Kịch bản quay đề xuất (3–4 phút)

| Thời lượng | Thao tác / lời dẫn |
|---|---|
| 0:00–0:25 | Mở Tổng quan: “Vietnam Go không chỉ tìm đường nhanh nhất cho một cá nhân; hệ thống hướng tới phân bổ nhu cầu để mạng lưới vận hành cân bằng hơn.” |
| 0:25–1:15 | Vào Lộ trình: kể tình huống sinh viên ĐHQG đi Nguyễn Huệ lúc 07:00; chuyển Xe máy / Metro; giải thích thời gian là khoảng giả định door-to-door, giá vé Metro và vé tháng SV. |
| 1:15–1:55 | Chọn phương án Metro + kết nối; chỉ ra các nguồn dữ liệu cần có: lịch Metro, tuyến buýt, vị trí ẩn danh và mạng lưới đường. |
| 1:55–2:30 | Vào Phân tải: chỉ tỷ lệ phân bổ A/B/C, giải thích vì sao không dồn mọi người vào tuyến ngắn nhất. |
| 2:30–2:55 | Vào An toàn và Rewards: nói rõ đây là luồng minh họa. |
| 2:55–3:40 | Vào Trung tâm điều hành: dự báo, đề xuất ưu tiên xe buýt, VMS; nhấn mạnh đây là mô phỏng/hướng tích hợp, không điều khiển đèn thật. |
| 3:40–4:00 | Kết: “Vietnam Go kết nối quyết định của người đi đường với mục tiêu tối ưu toàn mạng lưới — đường đông vẫn thông.” |

## 7. Câu trả lời ngắn nếu giám khảo hỏi dữ liệu

“Ở giai đoạn prototype, nhóm sử dụng dữ liệu mô phỏng để kiểm chứng luồng trải nghiệm và logic điều phối. Khi pilot, hệ thống cần kết nối lịch vận hành Metro, mạng lưới và lịch xe buýt, dữ liệu giao thông tổng hợp từ cơ quan quản lý, cùng dữ liệu vị trí do người dùng tự nguyện chia sẻ và được ẩn danh. Dữ liệu định danh cá nhân không được đưa lên dashboard điều hành.”

## 8. Nguồn tham khảo công khai (đối chiếu ngày 14/12/2026)

- Metro số 1, thời gian toàn tuyến khoảng 29 phút và giá vé: https://www.hcmcpv.org.vn/tin-tuc/metro-ben-thanh-suoi-tien-dat-gan-19-trieu-khach-vuot-ke-hoach-sau-mot-nam-1491941052
- Vé tháng Metro học sinh/sinh viên 150.000đ/30 ngày: https://hcmcpv.org.vn/tin-tuc/tim-kiem/t%C3%B9-ngay-21-1-2025-metro-s%C3%B3-1-ch%C3%ADnh-th%C3%BAc-thu-ph%C3%AD-voi-nhieu-loai-ve-va-phuong-thuc-thanh-toan-l-1491933370
- Chính sách miễn vé 134 tuyến xe buýt đến hết năm 2026: https://en.sggp.org.vn/hcmc-to-roll-out-free-bus-fares-on-134-urban-routes-from-july-1-post127530.html
- Hướng dẫn xác minh lượt đi xe buýt miễn phí: https://news.tuoitre.vn/explainer-why-bus-riders-in-ho-chi-minh-city-still-need-to-tap-id-bank-cards-despite-free-fares-103260713100455397.htm
