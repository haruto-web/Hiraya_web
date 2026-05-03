#!/bin/bash
set -e

echo "=== Setting up Laravel as a service ==="

sudo cp /var/www/hiraya/deploy/hiraya-backend.service /etc/systemd/system/hiraya-backend.service
sudo systemctl daemon-reload
sudo systemctl enable hiraya-backend
sudo systemctl start hiraya-backend
sudo systemctl status hiraya-backend

echo "=== Service running ==="
