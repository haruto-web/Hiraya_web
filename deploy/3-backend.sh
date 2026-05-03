#!/bin/bash
set -e

echo "=== Setting up Laravel backend ==="

cd /var/www/hiraya/backend

# Install PHP dependencies
composer install --no-dev --optimize-autoloader

# Set permissions
sudo chown -R nginx:nginx /var/www/hiraya/backend/storage
sudo chown -R nginx:nginx /var/www/hiraya/backend/bootstrap/cache
sudo chmod -R 775 /var/www/hiraya/backend/storage
sudo chmod -R 775 /var/www/hiraya/backend/bootstrap/cache

# Copy env
cp /var/www/hiraya/backend/.env.production /var/www/hiraya/backend/.env

# Generate key
php artisan key:generate

# Run migrations and seed
php artisan migrate --force
php artisan db:seed --force

# Cache config and routes
php artisan config:cache
php artisan route:cache

echo "=== Backend ready ==="
