#!/bin/bash
set -e

echo "=== Setting up Nginx ==="

# Copy nginx config
sudo cp /var/www/hiraya/deploy/hiraya.nginx.conf /etc/nginx/conf.d/hiraya.conf

# Remove default config if exists
sudo rm -f /etc/nginx/conf.d/default.conf

# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx

echo "=== Nginx configured ==="
