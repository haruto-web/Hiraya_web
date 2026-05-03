#!/bin/bash
# Deploy updates to EC2

echo "=== Deploying Hiraya Backend Updates ==="

# Navigate to backend directory
cd /var/www/hiraya/backend

# Pull latest changes (if using git)
# git pull origin main

# Clear caches
php artisan config:clear
php artisan route:clear
php artisan cache:clear

# Recache
php artisan config:cache
php artisan route:cache

# Restart PHP-FPM (adjust service name if needed)
sudo systemctl restart php-fpm

# Restart Nginx
sudo systemctl restart nginx

echo "=== Deployment complete ==="
