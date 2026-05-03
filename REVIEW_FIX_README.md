# Review Display Fix

## Problem
Reviews were showing empty text (`""`) when displayed on the website.

## Root Cause
The backend was not properly configured:
1. Missing Model files (Review, Scent, Message)
2. Controllers were in the wrong location (root directory instead of `app/Http/Controllers`)
3. API routes were not defined in `routes/api.php`
4. The Review model didn't handle different possible column names in the database

## Solution Applied

### 1. Created Missing Models
- `backend/app/Models/Review.php` - Handles review data with flexible column name support
- `backend/app/Models/Scent.php` - Handles scent data
- `backend/app/Models/Message.php` - Handles message data

### 2. Fixed Controllers
- Moved `ReviewController.php` to `backend/app/Http/Controllers/`
- Moved `MessageController.php` to `backend/app/Http/Controllers/`
- Updated ReviewController to:
  - Dynamically detect the correct database column name (review/comment/text)
  - Include scent relationship data
  - Add proper error handling

### 3. Updated API Routes
- Added routes in `backend/routes/api.php`:
  - `GET /api/reviews` - Get all reviews
  - `POST /api/reviews` - Create a review
  - `GET /api/messages` - Get all messages
  - `POST /api/messages` - Create a message
  - `GET /api/messages/{token}` - Get specific message
  - `DELETE /api/messages/{id}` - Delete a message

## Deployment Instructions

### Option 1: Using the Batch File (Windows)
1. Open Command Prompt
2. Navigate to the project directory:
   ```
   cd C:\Users\venan\Documents\GitHub\Hiraya_web
   ```
3. Run the deployment script:
   ```
   deploy-to-ec2.bat
   ```

### Option 2: Manual Deployment via SSH
1. Connect to EC2:
   ```
   ssh -i "D:\k677key.pem" ec2-user@13.250.47.185
   ```

2. Navigate to the backend directory:
   ```
   cd /var/www/hiraya/backend
   ```

3. Copy the updated files from your local machine (run these from your Windows machine):
   ```
   scp -i "D:\k677key.pem" backend/app/Models/*.php ec2-user@13.250.47.185:/var/www/hiraya/backend/app/Models/
   scp -i "D:\k677key.pem" backend/app/Http/Controllers/*.php ec2-user@13.250.47.185:/var/www/hiraya/backend/app/Http/Controllers/
   scp -i "D:\k677key.pem" backend/routes/api.php ec2-user@13.250.47.185:/var/www/hiraya/backend/routes/
   ```

4. On EC2, clear and recache:
   ```
   cd /var/www/hiraya/backend
   php artisan config:clear
   php artisan route:clear
   php artisan cache:clear
   php artisan config:cache
   php artisan route:cache
   ```

5. Restart services:
   ```
   sudo systemctl restart php-fpm
   sudo systemctl restart nginx
   ```

### Option 3: Using Git (Recommended for future updates)
1. Commit and push changes to your repository
2. SSH into EC2
3. Pull the latest changes:
   ```
   cd /var/www/hiraya/backend
   git pull origin main
   ```
4. Run the update script:
   ```
   bash /var/www/hiraya/deploy/update-backend.sh
   ```

## Testing
After deployment, test the reviews:
1. Visit your website
2. Scroll to the reviews section
3. Try creating a new review
4. Verify that existing reviews now display their text properly

## Notes
- The Review model now handles multiple possible column names (review, comment, text)
- All reviews will now properly display their text content
- The backend includes error handling to help diagnose future issues
