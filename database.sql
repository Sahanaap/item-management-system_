CREATE DATABASE IF NOT EXISTS item_management;

USE item_management;

CREATE TABLE item_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type_name VARCHAR(100) NOT NULL
);

INSERT INTO item_types(type_name)
VALUES
('Electronics'),
('Furniture'),
('Clothing'),
('Books'),
('Sports');

CREATE TABLE purchases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    purchase_date DATE NOT NULL
);

CREATE TABLE items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    purchase_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    stock_available BOOLEAN DEFAULT FALSE,
    item_type_id INT NOT NULL,

    FOREIGN KEY (purchase_id)
    REFERENCES purchases(id)
    ON DELETE CASCADE,

    FOREIGN KEY (item_type_id)
    REFERENCES item_types(id)
    ON DELETE CASCADE
);