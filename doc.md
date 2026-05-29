# Xây Dựng Landing Page Affiliate Shopee Bằng Next.js

## 1. Mục Tiêu Ứng Dụng

Ứng dụng này là một landing page dùng cho tiếp thị liên kết (affiliate marketing).

Flow hoạt động:

1. Người dùng click vào link landing page
2. Trang hiển thị nội dung giới thiệu sản phẩm
3. Sau vài giây sẽ hiện popup/banner
4. User click vào popup
5. Chuyển hướng sang link affiliate Shopee

---

# 2. Công Nghệ Sử Dụng

## Frontend

* Next.js
* React
* TailwindCSS

## Deploy

* Vercel
* Netlify

---

# 3. Kiến Trúc Hoạt Động

```text
User
  ↓
Landing Page
  ↓
Popup xuất hiện sau X giây
  ↓
User click popup
  ↓
Redirect sang Shopee Affiliate Link
```

---

# 4. Khởi Tạo Project Next.js

## Tạo project

```bash
npx create-next-app@latest affiliate-landing
```

## Di chuyển vào project

```bash
cd affiliate-landing
```

## Chạy project

```bash
npm run dev
```

Mở:

```text
http://localhost:3000
```

---

# 5. Cài TailwindCSS

## Cài package

```bash
npm install -D tailwindcss postcss autoprefixer
```

## Init tailwind

```bash
npx tailwindcss init -p
```

---

# 6. Cấu Hình Tailwind

## tailwind.config.js

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

# 7. Import Tailwind

## styles/globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

# 8. Tạo Landing Page

## pages/index.js

```jsx
import { useEffect, useState } from "react";

export default function Home() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

      <div className="max-w-xl bg-white rounded-2xl shadow-lg p-8 text-center">

        <img
          src="https://via.placeholder.com/400"
          alt="product"
          className="rounded-xl mb-5"
        />

        <h1 className="text-3xl font-bold mb-3">
          Tai nghe gaming giảm 50%
        </h1>

        <p className="text-gray-600 mb-5">
          Deal hot hôm nay trên Shopee
        </p>

        <button className="bg-orange-500 text-white px-6 py-3 rounded-xl">
          Xem chi tiết
        </button>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center">

          <div className="bg-white p-8 rounded-2xl max-w-sm text-center">

            <h2 className="text-2xl font-bold mb-3">
              🎁 Nhận ưu đãi Shopee
            </h2>

            <p className="text-gray-600 mb-5">
              Click bên dưới để xem giá giảm hôm nay
            </p>

            <a
              href="https://shope.ee/your-affiliate-link"
              target="_blank"
              rel="noreferrer"
              className="bg-orange-500 text-white px-6 py-3 rounded-xl inline-block"
            >
              Mở Shopee
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
```

---

# 9. Giải Thích Nguyên Lý

## useState

```js
const [showPopup, setShowPopup] = useState(false);
```

Biến này dùng để:

* Ẩn popup lúc đầu
* Hiện popup sau vài giây

---

## useEffect

```js
useEffect(() => {
  const timer = setTimeout(() => {
    setShowPopup(true);
  }, 5000);
}, []);
```

Sau 5000ms:

* Popup sẽ xuất hiện

---

## Overlay Popup

```jsx
<div className="fixed inset-0 bg-black/60">
```

Mục đích:

* Làm nền tối
* Focus attention vào popup

---

## Affiliate Link

```jsx
href="https://shope.ee/your-affiliate-link"
```

Thay bằng link affiliate thật của bạn.

---

# 10. Tối Ưu Mobile

Landing page affiliate thường:

* 90% traffic từ điện thoại
* Chủ yếu từ TikTok/Facebook

Do đó:

* Font lớn
* Nút dễ bấm
* Popup không quá nhỏ
* Không nhồi quá nhiều chữ

---

# 11. Các Tính Năng Có Thể Mở Rộng

## Countdown

Ví dụ:

```text
Deal kết thúc sau 02:15
```

---

## Fake Sold

Ví dụ:

```text
🔥 2.341 người đã mua
```

---

## Notification Random

Ví dụ:

```text
Nguyễn Văn A vừa mua sản phẩm
```

---

## Tracking Click

Có thể dùng:

* Google Analytics
* Facebook Pixel
* TikTok Pixel

Để đo:

* Số click
* Conversion
* Tỉ lệ mở popup

---

# 12. SEO Cho Landing Page

## Meta Title

```jsx
<Head>
  <title>Deal Shopee Hôm Nay</title>
</Head>
```

---

## Meta Description

```jsx
<meta
  name="description"
  content="Săn deal Shopee giá tốt hôm nay"
/>
```

---

# 13. Deploy Lên Vercel

## Push code lên GitHub

```bash
git init
git add .
git commit -m "first commit"
```

---

## Deploy

1. Push GitHub
2. Vào Vercel
3. Import project
4. Deploy

Sau đó sẽ có link:

```text
https://your-project.vercel.app
```

---

# 14. Cấu Trúc Thư Mục Đề Xuất

```text
affiliate-landing/
│
├── pages/
│   └── index.js
│
├── components/
│   ├── Popup.js
│   └── ProductCard.js
│
├── public/
│   └── images/
│
├── styles/
│   └── globals.css
│
└── package.json
```

---

# 15. Tách Popup Thành Component

## components/Popup.js

```jsx
export default function Popup() {
  return (
    <div>
      Popup
    </div>
  );
}
```

Sau đó import vào:

```jsx
import Popup from "@/components/Popup";
```

---

# 16. Best Practice Affiliate

## Không nên

* Auto redirect ngay lập tức
* Popup quá nhiều
* Fake quá lố
* Che toàn màn hình liên tục

---

## Nên

* Có review thật
* Có CTA rõ ràng
* Có hình đẹp
* Tải nhanh
* Responsive

---

# 17. Ý Tưởng Landing Page Hiệu Quả

## Kiểu TikTok

* Video review ngắn
* CTA lớn
* Popup deal

---

## Kiểu Flash Sale

* Countdown
* Giá giảm
* Badge HOT

---

## Kiểu Review

* So sánh trước/sau
* Feedback khách hàng

---

# 18. Bảo Mật

## rel="noreferrer"

```jsx
rel="noreferrer"
```

Giúp:

* Bảo mật
* Tránh leak referrer

---

# 19. Nâng Cấp Sau Này

Có thể nâng cấp thành:

## CMS

Admin sửa:

* Link Shopee
* Hình ảnh
* Nội dung

---

## Dynamic Landing Page

Ví dụ:

```text
/product/tai-nghe
/product/ban-phim
/product/chuot
```

---

# 20. Kết Luận

Đây là mô hình landing page affiliate cơ bản nhưng hiệu quả:

* Dễ làm
* Deploy nhanh
* Chạy tốt trên mobile
* Hợp TikTok/Facebook traffic

Khi kết hợp:

* Review tốt
* CTA hợp lý
* Popup đúng timing

Thì CTR sẽ khá cao cho affiliate marketing.
