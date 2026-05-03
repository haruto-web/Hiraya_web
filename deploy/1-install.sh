#!/bin/bash
set -e

echo "=== Installing dependencies for Amazon Linux 2023 ==="

# Update system
sudo dnf update -y

# Install PHP 8.1
sudo dnf install -y php8.1 php8.1-cli php8.1-fpm php8.1-mysqlnd php8.1-xml php8.1-mbstring php8.1-zip php8.1-bcmath php8.1-pdo

# Install MySQL
sudo dnf install -y mariadb105-server
sudo systemctl start mariadb
sudo systemctl enable mariadb

# Install Nginx
sudo dnf install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Install Node.js 18
sudo dnf install -y nodejs npm

# Install Composer
curl -sS https://getcomposer.org/installer | php
sudo mv composer.phar /usr/local/bin/composer
sudo chmod +x /usr/local/bin/composer

# Install Git
sudo dnf install -y git

echo "=== All dependencies installed ==="
php -v
node -v
npm -v
composer -V
