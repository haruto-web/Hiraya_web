@echo off
setlocal enabledelayedexpansion
color 0A

echo.
echo ===============================================
echo === HIRAYA DEPLOYMENT TO EC2 ===
echo ===============================================
echo.

REM Set your EC2 details
set PEM_KEY=D:\k677key.pem
set EC2_USER=ec2-user
set EC2_HOST=13.250.47.185

REM Check if PEM key exists
if not exist "%PEM_KEY%" (
    echo ERROR: PEM key not found at %PEM_KEY%
    pause
    exit /b 1
)

REM Step 1: Build Frontend
echo [STEP 1/4] Building Frontend React Application...
cd frontend
if errorlevel 1 (
    echo ERROR: Cannot find frontend directory
    pause
    exit /b 1
)

call npm run build
if errorlevel 1 (
    echo ERROR: Frontend build failed
    cd ..
    pause
    exit /b 1
)
echo ✓ Frontend build complete
cd ..

REM Step 2: Copy Backend Files
echo.
echo [STEP 2/4] Uploading Backend Files to EC2...

echo   - Copying Models...
scp -i "%PEM_KEY%" backend\app\Models\Review.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Models/ >nul 2>&1
scp -i "%PEM_KEY%" backend\app\Models\Scent.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Models/ >nul 2>&1
scp -i "%PEM_KEY%" backend\app\Models\Message.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Models/ >nul 2>&1

echo   - Copying Controllers...
scp -i "%PEM_KEY%" backend\app\Http\Controllers\ReviewController.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Http/Controllers/ >nul 2>&1
scp -i "%PEM_KEY%" backend\app\Http\Controllers\MessageController.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/app/Http/Controllers/ >nul 2>&1

echo   - Copying Routes...
scp -i "%PEM_KEY%" backend\routes\api.php %EC2_USER%@%EC2_HOST%:/var/www/hiraya/backend/routes/ >nul 2>&1

echo ✓ Backend files uploaded

REM Step 3: Copy Frontend Build
echo.
echo [STEP 3/4] Uploading Frontend Build to EC2...
scp -i "%PEM_KEY%" -r frontend\build %EC2_USER%@%EC2_HOST%:/var/www/hiraya/ >nul 2>&1
if errorlevel 1 (
    echo WARNING: Frontend build copy encountered an issue, but continuing...
) else (
    echo ✓ Frontend build uploaded
)

REM Step 4: Restart Services on EC2
echo.
echo [STEP 4/4] Restarting Services on EC2...

ssh -i "%PEM_KEY%" %EC2_USER%@%EC2_HOST% "cd /var/www/hiraya/backend && php artisan config:clear && php artisan route:clear && php artisan cache:clear && php artisan config:cache && php artisan route:cache && sudo systemctl restart php-fpm && sudo systemctl restart nginx && sudo systemctl restart hiraya-backend.service"

if errorlevel 1 (
    echo WARNING: Some EC2 commands may have failed
) else (
    echo ✓ Services restarted successfully
)

echo.
echo ===============================================
echo ✓ DEPLOYMENT COMPLETE
echo ===============================================
echo.
echo Your website should be live at: http://13.250.47.185
echo.
pause
