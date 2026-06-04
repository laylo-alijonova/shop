CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  icon VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  old_price NUMERIC(10,2),
  discount INTEGER DEFAULT 0,
  image TEXT,
  rating NUMERIC(3,1) DEFAULT 4.5,
  reviews INTEGER DEFAULT 0,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cart (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS liked (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  total NUMERIC(10,2) NOT NULL,
  address TEXT NOT NULL,
  phone VARCHAR(20) NOT NULL,
  payment_method VARCHAR(30) DEFAULT 'cash',
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
  quantity INTEGER NOT NULL,
  price NUMERIC(10,2) NOT NULL
);

-- Admin (parol: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Admin', 'admin@exclusive.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin')
ON CONFLICT (email) DO NOTHING;

INSERT INTO categories (name, icon) VALUES
('Phones', 'phone'), ('Computers', 'computer'), ('SmartWatch', 'watch'),
('Camera', 'camera'), ('HeadPhones', 'headphone'), ('Gaming', 'gamepad')
ON CONFLICT DO NOTHING;

INSERT INTO products (name, price, old_price, discount, image, rating, reviews, category_id) VALUES
('HAVIT HV-G92 Gamepad', 120, 160, 40, 'https://m.media-amazon.com/images/I/61SUj2aKoEL._AC_SX425_.jpg', 4.5, 88, 6),
('AK-900 Wired Keyboard', 960, 1160, 35, 'https://m.media-amazon.com/images/I/71vi2KDL0TL._AC_SX425_.jpg', 4.0, 75, 2),
('IPS LCD Gaming Monitor', 370, 400, 30, 'https://m.media-amazon.com/images/I/71RtCBHAmaL._AC_SX425_.jpg', 4.5, 99, 2),
('RGB Liquid CPU Cooler', 160, 170, 24, 'https://m.media-amazon.com/images/I/71gCXgq-UQL._AC_SX425_.jpg', 4.5, 65, 2),
('GP11 Shooter USB Gamepad', 660, 700, 15, 'https://m.media-amazon.com/images/I/61r4tYVFLiL._AC_SX425_.jpg', 4.8, 55, 6)
ON CONFLICT DO NOTHING;
