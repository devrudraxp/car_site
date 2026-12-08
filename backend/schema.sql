-- CAR CONCEPT database schema (MySQL / MariaDB)
-- Run backend/install.php once from the browser instead of importing this by hand.

CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(60) NOT NULL,
  slug VARCHAR(80) NOT NULL,
  image VARCHAR(255) DEFAULT NULL,
  description VARCHAR(255) DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_name (name),
  UNIQUE KEY uq_categories_slug (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cars (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(120) NOT NULL,
  name VARCHAR(80) NOT NULL,
  brand VARCHAR(80) NOT NULL,
  category_id INT UNSIGNED DEFAULT NULL,
  price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  model_year SMALLINT UNSIGNED NOT NULL DEFAULT 2025,
  image VARCHAR(255) DEFAULT NULL,
  gallery TEXT DEFAULT NULL,
  tagline VARCHAR(255) DEFAULT NULL,
  description TEXT DEFAULT NULL,
  engine VARCHAR(120) DEFAULT NULL,
  power VARCHAR(60) DEFAULT NULL,
  acceleration VARCHAR(40) DEFAULT NULL,
  top_speed VARCHAR(40) DEFAULT NULL,
  fuel VARCHAR(40) DEFAULT NULL,
  transmission VARCHAR(40) DEFAULT NULL,
  seats TINYINT UNSIGNED NOT NULL DEFAULT 5,
  mileage VARCHAR(40) DEFAULT NULL,
  drive VARCHAR(60) DEFAULT NULL,
  rating DECIMAL(2,1) NOT NULL DEFAULT 4.5,
  popularity INT NOT NULL DEFAULT 0,
  features TEXT DEFAULT NULL,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('active','draft') NOT NULL DEFAULT 'active',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_cars_slug (slug),
  KEY idx_cars_category (category_id),
  KEY idx_cars_status (status),
  CONSTRAINT fk_cars_category FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(60) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL DEFAULT '',
  email VARCHAR(150) NOT NULL DEFAULT '',
  role ENUM('superadmin','admin') NOT NULL DEFAULT 'admin',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admin_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_sessions (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED NOT NULL,
  token CHAR(64) NOT NULL,
  expires_at DATETIME NOT NULL,
  last_used_at DATETIME DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_session_token (token),
  KEY idx_session_user (user_id),
  CONSTRAINT fk_session_user FOREIGN KEY (user_id) REFERENCES admin_users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS enquiries (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  reference VARCHAR(20) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  preferred VARCHAR(20) NOT NULL DEFAULT 'Phone',
  message TEXT DEFAULT NULL,
  car_slug VARCHAR(120) DEFAULT NULL,
  car_name VARCHAR(150) DEFAULT NULL,
  cart_items TEXT DEFAULT NULL,
  status ENUM('new','contacted','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_enquiry_reference (reference),
  KEY idx_enquiry_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Read-only products view: cars joined with their category. Handy in phpMyAdmin
-- and for reporting; the API writes to `cars` and `categories` directly.
CREATE OR REPLACE VIEW products AS
SELECT
  c.id AS product_id,
  c.slug,
  c.name AS product_name,
  c.brand,
  c.category_id,
  cat.name AS category_name,
  c.price,
  c.model_year,
  c.image,
  c.status,
  c.popularity
FROM cars c
LEFT JOIN categories cat ON cat.id = c.category_id;
