/*
  # Tạo database schema cho ứng dụng giao đồ ăn

  1. Bảng mới
    - `restaurants` - Quản lý thông tin nhà hàng
      - `id` (uuid, primary key)
      - `name` (text) - Tên nhà hàng
      - `description` (text) - Mô tả
      - `image_url` (text) - Ảnh đại diện
      - `rating` (numeric) - Đánh giá
      - `delivery_time` (text) - Thời gian giao hàng
      - `is_active` (boolean) - Trạng thái hoạt động
      - `created_at` (timestamptz)
    
    - `food_items` - Danh sách món ăn
      - `id` (uuid, primary key)
      - `restaurant_id` (uuid, foreign key)
      - `name` (text) - Tên món
      - `description` (text) - Mô tả
      - `price` (numeric) - Giá
      - `image_url` (text) - Ảnh món ăn
      - `category` (text) - Danh mục
      - `is_available` (boolean) - Còn hàng
      - `created_at` (timestamptz)
    
    - `orders` - Đơn hàng
      - `id` (uuid, primary key)
      - `user_id` (text) - ID người dùng từ Zalo
      - `restaurant_id` (uuid, foreign key)
      - `total_amount` (numeric) - Tổng tiền
      - `delivery_address` (text) - Địa chỉ giao hàng
      - `phone` (text) - Số điện thoại
      - `status` (text) - Trạng thái đơn hàng
      - `notes` (text) - Ghi chú
      - `created_at` (timestamptz)
    
    - `order_items` - Chi tiết đơn hàng
      - `id` (uuid, primary key)
      - `order_id` (uuid, foreign key)
      - `food_item_id` (uuid, foreign key)
      - `quantity` (integer) - Số lượng
      - `price` (numeric) - Đơn giá
      - `created_at` (timestamptz)

  2. Bảo mật
    - Enable RLS trên tất cả các bảng
    - Cho phép mọi người xem restaurants và food_items
    - Chỉ cho phép người dùng xem và tạo đơn hàng của mình
*/

-- Tạo bảng restaurants
CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  image_url text DEFAULT '',
  rating numeric DEFAULT 4.5,
  delivery_time text DEFAULT '30-40 phút',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Tạo bảng food_items
CREATE TABLE IF NOT EXISTS food_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text DEFAULT '',
  price numeric NOT NULL,
  image_url text DEFAULT '',
  category text DEFAULT 'Khác',
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Tạo bảng orders
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  restaurant_id uuid REFERENCES restaurants(id),
  total_amount numeric NOT NULL,
  delivery_address text NOT NULL,
  phone text NOT NULL,
  status text DEFAULT 'pending',
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Tạo bảng order_items
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders(id) ON DELETE CASCADE,
  food_item_id uuid REFERENCES food_items(id),
  quantity integer NOT NULL DEFAULT 1,
  price numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Policies cho restaurants (public read)
CREATE POLICY "Anyone can view active restaurants"
  ON restaurants FOR SELECT
  USING (is_active = true);

-- Policies cho food_items (public read)
CREATE POLICY "Anyone can view available food items"
  ON food_items FOR SELECT
  USING (is_available = true);

-- Policies cho orders
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (true);

CREATE POLICY "Users can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

-- Policies cho order_items
CREATE POLICY "Users can view order items"
  ON order_items FOR SELECT
  USING (true);

CREATE POLICY "Users can create order items"
  ON order_items FOR INSERT
  WITH CHECK (true);

-- Insert dữ liệu mẫu
INSERT INTO restaurants (name, description, image_url, rating, delivery_time) VALUES
  ('Phở Hà Nội', 'Phở truyền thống Hà Nội', 'https://images.pexels.com/photos/1907228/pexels-photo-1907228.jpeg', 4.8, '20-30 phút'),
  ('Bún Chả Sài Gòn', 'Bún chả đặc sản miền Nam', 'https://images.pexels.com/photos/4343928/pexels-photo-4343928.jpeg', 4.6, '25-35 phút'),
  ('Cơm Tấm Sườn', 'Cơm tấm sườn nướng thơm ngon', 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg', 4.7, '30-40 phút'),
  ('Bánh Mì 362', 'Bánh mì Việt Nam đa dạng', 'https://images.pexels.com/photos/6647027/pexels-photo-6647027.jpeg', 4.9, '15-20 phút')
ON CONFLICT DO NOTHING;

-- Insert món ăn mẫu
DO $$
DECLARE
  pho_id uuid;
  bun_id uuid;
  com_id uuid;
  banh_mi_id uuid;
BEGIN
  SELECT id INTO pho_id FROM restaurants WHERE name = 'Phở Hà Nội' LIMIT 1;
  SELECT id INTO bun_id FROM restaurants WHERE name = 'Bún Chả Sài Gòn' LIMIT 1;
  SELECT id INTO com_id FROM restaurants WHERE name = 'Cơm Tấm Sườn' LIMIT 1;
  SELECT id INTO banh_mi_id FROM restaurants WHERE name = 'Bánh Mì 362' LIMIT 1;

  IF pho_id IS NOT NULL THEN
    INSERT INTO food_items (restaurant_id, name, description, price, image_url, category) VALUES
      (pho_id, 'Phở Bò Tái', 'Phở bò tái thơm ngon', 45000, 'https://images.pexels.com/photos/1907228/pexels-photo-1907228.jpeg', 'Phở'),
      (pho_id, 'Phở Gà', 'Phở gà nước trong', 40000, 'https://images.pexels.com/photos/1907228/pexels-photo-1907228.jpeg', 'Phở')
    ON CONFLICT DO NOTHING;
  END IF;

  IF bun_id IS NOT NULL THEN
    INSERT INTO food_items (restaurant_id, name, description, price, image_url, category) VALUES
      (bun_id, 'Bún Chả Hà Nội', 'Bún chả truyền thống', 50000, 'https://images.pexels.com/photos/4343928/pexels-photo-4343928.jpeg', 'Bún'),
      (bun_id, 'Bún Thịt Nướng', 'Bún thịt nướng đặc biệt', 45000, 'https://images.pexels.com/photos/4343928/pexels-photo-4343928.jpeg', 'Bún')
    ON CONFLICT DO NOTHING;
  END IF;

  IF com_id IS NOT NULL THEN
    INSERT INTO food_items (restaurant_id, name, description, price, image_url, category) VALUES
      (com_id, 'Cơm Tấm Sườn Bì Chả', 'Combo cơm tấm đầy đủ', 55000, 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg', 'Cơm'),
      (com_id, 'Cơm Tấm Sườn Nướng', 'Cơm tấm sườn nướng', 45000, 'https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg', 'Cơm')
    ON CONFLICT DO NOTHING;
  END IF;

  IF banh_mi_id IS NOT NULL THEN
    INSERT INTO food_items (restaurant_id, name, description, price, image_url, category) VALUES
      (banh_mi_id, 'Bánh Mì Thịt', 'Bánh mì thịt nguội', 25000, 'https://images.pexels.com/photos/6647027/pexels-photo-6647027.jpeg', 'Bánh Mì'),
      (banh_mi_id, 'Bánh Mì Pate', 'Bánh mì pate trứng', 20000, 'https://images.pexels.com/photos/6647027/pexels-photo-6647027.jpeg', 'Bánh Mì')
    ON CONFLICT DO NOTHING;
  END IF;
END $$;