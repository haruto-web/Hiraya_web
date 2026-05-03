#!/bin/bash
set -e

echo "=== Setting up MySQL database ==="

# Create database and user
sudo mysql -e "CREATE DATABASE IF NOT EXISTS hiyara_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
sudo mysql -e "CREATE USER IF NOT EXISTS 'hiraya'@'localhost' IDENTIFIED BY 'Hiraya@2024!';"
sudo mysql -e "GRANT ALL PRIVILEGES ON hiyara_db.* TO 'hiraya'@'localhost';"
sudo mysql -e "FLUSH PRIVILEGES;"

echo "=== Database ready ==="
echo "DB: hiyara_db"
echo "User: hiraya"
echo "Password: Hiraya@2024!"
