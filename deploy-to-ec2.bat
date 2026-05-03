@echo off
echo === Deploying to EC2 ===

REM Set your EC2 details
set PEM_KEY=D:\k677key.pem
set EC2_USER=ec2-user
set EC2_HOST=13.250.47.185

echo Copying files to EC2...

REM Copy models
scp -i "%PEM_KEY%" backend\app\Models\Review.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Models/
scp -i "%PEM_KEY%" backend\app\Models\Scent.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Models/
scp -i "%PEM_KEY%" backend\app\Models\Message.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Models/

REM Copy controllers
scp -i "%PEM_KEY%" backend\app\Http\Controllers\ReviewController.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Http/Controllers/
scp -i "%PEM_KEY%" backend\app\Http\Controllers\MessageController.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Http/Controllers/

REM Copy routes
scp -i "%PEM_KEY%" backend\routes\api.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/routes/

echo Restarting services on EC2...
ssh -i "%PEM_KEY%" %EC2_USER%@%EC2_HOST% "cd /var/www/hiraya/backend && php artisan config:clear && php artisan route:clear && php artisan cache:clear && php artisan config:cache && php artisan route:cache && sudo systemctl restart php-fpm && sudo systemctl restart nginx"

echo === Deployment complete ===
pause
