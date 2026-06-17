CREATE DATABASE IF NOT EXISTS mystery_hunt;
USE mystery_hunt;

-- USERS
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100),
  password VARCHAR(255),
  score INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CASES (enquêtes)
CREATE TABLE cases (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  victim VARCHAR(100),
  difficulty ENUM('Easy','Medium','Hard') DEFAULT 'Easy',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SUSPECTS
CREATE TABLE suspects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  case_id INT,
  name VARCHAR(100),
  age INT,
  profession VARCHAR(100),
  alibi TEXT,
  is_guilty BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

-- CLUES (indices)
CREATE TABLE clues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  case_id INT,
  clue_text TEXT,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
);

-- TESTIMONIES (témoignages)
CREATE TABLE testimonies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  suspect_id INT,
  testimony TEXT,
  FOREIGN KEY (suspect_id) REFERENCES suspects(id) ON DELETE CASCADE
);

-- INVESTIGATIONS (parties jouées)
CREATE TABLE investigations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  case_id INT,
  solved BOOLEAN DEFAULT FALSE,
  points INT DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (case_id) REFERENCES cases(id)
);