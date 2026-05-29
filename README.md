# Landing Page Affiliate Shopee

Landing page Next.js cho affiliate Shopee: giới thiệu sản phẩm, popup sau vài giây, user click để mở link affiliate.

## Cấu hình nhanh

1. Copy `.env.example` thành `.env.local`
2. Dán link affiliate thật vào `NEXT_PUBLIC_AFFILIATE_URL`
3. Chạy `npm run dev` và mở http://localhost:3000

## Lấy link Shopee Affiliate

1. Đăng nhập [Shopee Affiliate VN](https://affiliate.shopee.vn)
2. Vào **Custom Link** / **Tạo link** / **Product Link**
3. Dán URL sản phẩm Shopee gốc (vd. `https://shopee.vn/product/...`)
4. Chọn kênh **Website**, bấm tạo link
5. Copy URL dạng `https://s.shopee.vn/...` hoặc `https://shope.ee/...`
6. Dán vào `NEXT_PUBLIC_AFFILIATE_URL` trong `.env.local`
7. Mở link trong trình duyệt ẩn danh để kiểm tra trước khi deploy

## Biến môi trường

| Biến | Mô tả |
|------|--------|
| `NEXT_PUBLIC_AFFILIATE_URL` | Link affiliate Shopee (bắt buộc production) |
| `NEXT_PUBLIC_POPUP_DELAY_MS` | Delay popup (ms), mặc định 5000 |
| `NEXT_PUBLIC_DEBUG` | `true` = log console + banner debug (dev) |
| `NEXT_PUBLIC_PRODUCT_*` | Title, mô tả, ảnh sản phẩm |
| `NEXT_PUBLIC_SITE_*` | SEO title & description |

## Scripts

```bash
npm run dev          # Dev server
npm run build        # Production build
npm run test         # Unit tests (Vitest)
npm run test:e2e     # E2E (Playwright, tự start dev server)
npm run lint         # ESLint
```

### Debug popup nhanh

Trong `.env.local`:

```env
NEXT_PUBLIC_POPUP_DELAY_MS=0
NEXT_PUBLIC_DEBUG=true
```

## Deploy Vercel

1. Push code lên GitHub (không commit `.env.local`)
2. [vercel.com](https://vercel.com) → **Add New Project** → Import repo
3. **Settings → Environment Variables**:
   - `NEXT_PUBLIC_AFFILIATE_URL` = link affiliate thật
   - `NEXT_PUBLIC_POPUP_DELAY_MS` = `5000`
   - Các biến `NEXT_PUBLIC_*` khác nếu cần
4. Deploy → dùng URL `https://<project>.vercel.app` trên TikTok/Facebook

Link quảng bá = URL Vercel. Link trong popup = `NEXT_PUBLIC_AFFILIATE_URL`.

## Kiểm tra thủ công (mobile)

- [ ] Popup hiện sau đúng delay, không auto-redirect
- [ ] Nút CTA đủ lớn, bấm được trên điện thoại
- [ ] Click **Mở Shopee** → đúng sản phẩm trong app/browser Shopee

Chi tiết đầy đủ: xem [doc.md](./doc.md).
