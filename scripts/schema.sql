CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  kind ENUM('chimney', 'part') NOT NULL,
  name VARCHAR(60) NOT NULL,
  position INT NOT NULL,
  UNIQUE KEY kind_name (kind, name)
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id INT UNSIGNED NOT NULL,
  name VARCHAR(120) NOT NULL,
  image VARCHAR(255) NOT NULL,
  body VARCHAR(300) NOT NULL DEFAULT '',
  mrp INT UNSIGNED NULL,
  -- Selling price. NULL shows "Price on request" and cannot be ordered.
  price INT UNSIGNED NULL,
  -- Pieces left. NULL: not counted, can always be ordered.
  stock INT UNSIGNED NULL,
  -- Kept in the admin panel but not shown or sold on the website.
  hidden BOOLEAN NOT NULL DEFAULT FALSE,
  -- Place in the list, set by dragging in the admin panel.
  position INT NOT NULL DEFAULT 0,
  FOREIGN KEY (category_id) REFERENCES categories (id)
) DEFAULT CHARSET = utf8mb4;

-- token identifies the order in the customer's private confirmation link.
CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  token CHAR(32) NOT NULL UNIQUE,
  status ENUM('new', 'confirmed', 'shipped', 'delivered', 'cancelled') NOT NULL DEFAULT 'new',
  name VARCHAR(100) NOT NULL,
  mobile CHAR(10) NOT NULL,
  email VARCHAR(150) NOT NULL DEFAULT '',
  address VARCHAR(300) NOT NULL,
  city VARCHAR(80) NOT NULL,
  state VARCHAR(40) NOT NULL,
  pincode CHAR(6) NOT NULL,
  note VARCHAR(300) NOT NULL DEFAULT '',
  total INT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY mobile_created (mobile, created_at)
) DEFAULT CHARSET = utf8mb4;

-- Name and price are copied in, so later product changes do not alter old orders.
CREATE TABLE IF NOT EXISTS order_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNSIGNED NOT NULL,
  product_id INT UNSIGNED NOT NULL,
  name VARCHAR(120) NOT NULL,
  price INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  -- Whether the quantity was taken off the product's stock, so cancelling puts it back.
  from_stock BOOLEAN NOT NULL DEFAULT FALSE,
  FOREIGN KEY (order_id) REFERENCES orders (id)
) DEFAULT CHARSET = utf8mb4;

-- One row once the admin login is changed on the Profile page. Empty: ADMIN_PHONE and
-- ADMIN_PASSWORD from .env.local are used.
CREATE TABLE IF NOT EXISTS admin_login (
  id TINYINT UNSIGNED PRIMARY KEY,
  phone CHAR(10) NOT NULL,
  password_hash VARCHAR(120) NOT NULL
) DEFAULT CHARSET = utf8mb4;
