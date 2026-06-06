-- Menage Aide — Base de données XAMPP / phpMyAdmin
-- 1. Ouvrez phpMyAdmin : http://localhost/phpmyadmin
-- 2. Importez ce fichier OU exécutez install-xampp.php dans le navigateur

CREATE DATABASE IF NOT EXISTS menageaide
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE menageaide;

CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reservations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(120) NOT NULL,
  telephone VARCHAR(30) NOT NULL,
  courriel VARCHAR(180) NOT NULL,
  adresse VARCHAR(255) NOT NULL,
  service VARCHAR(120) NOT NULL,
  date_souhaitee DATE NULL,
  heure_souhaitee VARCHAR(10) NULL,
  message TEXT NULL,
  statut ENUM('en_attente', 'confirmee', 'terminee', 'annulee') NOT NULL DEFAULT 'en_attente',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_statut (statut),
  INDEX idx_created (created_at)
) ENGINE=InnoDB;

-- Compte admin : utilisez install-xampp.php pour créer admin / admin123
