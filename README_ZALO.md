# FoodZalo - Ứng Dụng Giao Đồ Ăn cho Zalo Mini App

## Tính năng chính

- Xem danh sách nhà hàng
- Tìm kiếm nhà hàng, món ăn
- Xem chi tiết món ăn theo danh mục
- Thêm món vào giỏ hàng
- Quản lý giỏ hàng (tăng/giảm số lượng, xóa món)
- Đặt hàng với địa chỉ giao hàng
- Tích hợp API Zalo Mini App

## Cấu trúc dự án

```
src/
├── components/          # Các component giao diện
│   ├── Header.tsx      # Header với giỏ hàng
│   ├── RestaurantCard.tsx
│   ├── RestaurantDetail.tsx
│   ├── FoodItemCard.tsx
│   ├── CartModal.tsx
│   └── CheckoutModal.tsx
├── hooks/              # Custom hooks
│   └── useCart.ts     # Hook quản lý giỏ hàng
├── lib/               # Thư viện và utilities
│   ├── supabase.ts   # Supabase client và types
│   └── zalo.ts       # Zalo Mini App API wrapper
└── App.tsx           # Component chính
```

## Database Schema

### restaurants
- id, name, description, image_url
- rating, delivery_time, is_active

### food_items
- id, restaurant_id, name, description
- price, image_url, category, is_available

### orders
- id, user_id, restaurant_id, total_amount
- delivery_address, phone, status, notes

### order_items
- id, order_id, food_item_id, quantity, price

## Hướng dẫn chạy trên Zalo Mini App

1. Tạo Zalo Mini App trên Zalo Developer Portal
2. Cập nhật `app_id` trong file `app.json`
3. Build project: `npm run build`
4. Upload folder `dist` lên Zalo Mini App Dashboard
5. Test và submit để review

## Tích hợp Zalo API

App đã tích hợp các API:
- `getUserInfo()` - Lấy thông tin user
- `share()` - Chia sẻ app
- `openLocation()` - Mở bản đồ
- `pay()` - Thanh toán ZaloPay

## Môi trường Development

App có thể chạy trên web browser thông thường để development.
Các Zalo API sẽ fallback về demo mode khi không chạy trong Zalo.

## Tech Stack

- React + TypeScript
- Tailwind CSS
- Supabase (Database)
- Lucide React (Icons)
- Zalo Mini App SDK
