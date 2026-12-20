CREATE DATABASE IF NOT EXISTS myshop;
USE myshop;

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_name  VARCHAR(100) NOT NULL,
  customer_email VARCHAR(150) NOT NULL,
  address        TEXT NOT NULL,
  phone          VARCHAR(30)  NOT NULL,
  item_name      VARCHAR(100) NOT NULL,
  item_price     INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
