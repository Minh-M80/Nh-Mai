# 🎄 Dự Án Chúc Mừng Giáng Sinh 🎄

Dự án web đẹp mắt để chúc mừng Giáng Sinh với cây thông được tạo bằng toán học, đèn nhấp nháy và hộp quà tương tác.

## ✨ Tính năng

- 🌲 **Cây thông đẹp mắt**: Được tạo bằng CSS với các tam giác toán học
- 💡 **Đèn nhấp nháy**: 20 đèn LED xếp thành vòng tròn quanh cây thông
- ❄️ **Tuyết rơi**: Hiệu ứng tuyết rơi tự động
- 🎁 **Hộp quà tương tác**: Nút "Mở Hộp Quà" để hiển thị lời chúc và hình ảnh
- 📱 **Responsive**: Tự động điều chỉnh cho điện thoại và máy tính bảng
- 🎨 **Background đẹp**: Gradient màu xanh đậm phù hợp với Giáng Sinh

## 🚀 Cách sử dụng

1. Mở file `index.html` bằng trình duyệt web (Chrome, Firefox, Edge, etc.)

2. **Thêm hình ảnh của bạn:**
   - Đặt hình ảnh vào cùng thư mục với các file
   - Mở file `index.html` 
   - Tìm dòng: `<img src="your-image.jpg" alt="Christmas Photo" class="gift-image" id="giftImage">`
   - Thay `your-image.jpg` bằng tên file ảnh của bạn (ví dụ: `photo.png`, `hinh-anh.jpg`, etc.)

3. **Tùy chỉnh lời chúc:**
   - Mở file `index.html`
   - Tìm phần `<div class="gift-message">`
   - Thay đổi nội dung lời chúc theo ý muốn

4. Click vào nút **"🎁 Mở Hộp Quà 🎁**" để xem lời chúc và hình ảnh

## 📁 Cấu trúc dự án

```
Christmas/
├── index.html      # File HTML chính
├── style.css       # File CSS cho styling
├── script.js       # File JavaScript cho tương tác
└── README.md       # File hướng dẫn này
```

## 🎨 Tùy chỉnh

### Thay đổi màu sắc đèn:
Mở `script.js` và tìm mảng `colors` trong hàm `createLights()` để thay đổi màu đèn.

### Thay đổi số lượng đèn:
Tìm biến `numberOfLights` trong hàm `createLights()` (mặc định: 20)

### Thay đổi số lượng tuyết:
Tìm vòng lặp `for (let i = 0; i < 50; i++)` trong hàm `createSnowflakes()` và thay đổi số 50

## 📱 Responsive Breakpoints

- Desktop: > 768px
- Tablet: 481px - 768px  
- Mobile: ≤ 480px

## 🎯 Yêu cầu

Chỉ cần trình duyệt web hiện đại (Chrome, Firefox, Safari, Edge) - không cần cài đặt gì thêm!

## 📝 Ghi chú

- Hình ảnh sẽ tự động điều chỉnh kích thước trong hộp quà
- Bạn có thể đóng hộp quà bằng cách click vào nút X, click ra ngoài, hoặc nhấn phím ESC
- Cây thông được tạo hoàn toàn bằng CSS, không sử dụng hình ảnh

---

Chúc bạn Giáng Sinh vui vẻ! 🎅🎄✨