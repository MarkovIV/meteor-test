-- Schema and sample data aligned with the task ERD.
-- Run against your MySQL database (adjust database name as needed).
-- Docker first-time init uses the same SQL in docker/mysql/init/01-schema-and-seed.sql.
--
-- Session charset: ensures Cyrillic in INSERT literals is not misread as latin1
-- when the client runs this file (docker entrypoint, mysql CLI, GUI tools).

SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS positions (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS customers (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  fname VARCHAR(255) NOT NULL,
  lname VARCHAR(255) NOT NULL,
  position_id INT UNSIGNED NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_customers_position
    FOREIGN KEY (position_id) REFERENCES positions (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS translations (
  token VARCHAR(255) NOT NULL,
  translation VARCHAR(255) NOT NULL,
  PRIMARY KEY (token)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO positions (id, name) VALUES
  (1, 'officer'),
  (2, 'manager'),
  (3, 'operator')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO customers (id, fname, lname, position_id) VALUES
  (1, 'Dino', 'Fabrello', 1),
  (2, 'Walter', 'Marangoni', 2),
  (3, 'Angelo', 'Ottogialli', 3)
ON DUPLICATE KEY UPDATE
  fname = VALUES(fname),
  lname = VALUES(lname),
  position_id = VALUES(position_id);

INSERT INTO translations (token, translation) VALUES
  ('officer', 'Специалист'),
  ('manager', 'Менеджер'),
  ('operator', 'Оператор')
ON DUPLICATE KEY UPDATE translation = VALUES(translation);
