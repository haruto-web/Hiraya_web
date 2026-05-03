#!/bin/bash
set -e

echo "=== Building React frontend ==="

cd /var/www/hiraya/frontend

# Install dependencies
npm install

# Build for production
REACT_APP_API_URL=http://13.250.47.185/api npm run build

echo "=== Frontend built ==="
