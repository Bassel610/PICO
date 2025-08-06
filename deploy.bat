@echo off
echo.
echo ========================================
echo   Pico E-commerce Deployment Script
echo ========================================
echo.

echo [1/4] Cleaning previous build...
if exist dist rmdir /s /q dist

echo [2/4] Building production version...
call npm run build

if %errorlevel% neq 0 (
    echo.
    echo ❌ Build failed! Please check the errors above.
    pause
    exit /b 1
)

echo [3/4] Adding deployment files...
echo # Netlify SPA redirects > dist\_redirects
echo /*    /index.html   200 >> dist\_redirects

echo [4/4] Build completed successfully!
echo.
echo ✅ Production build ready in 'dist' folder
echo.
echo 📁 Deployment options:
echo   1. Drag 'dist' folder to Netlify dashboard
echo   2. Run: netlify deploy --prod --dir=dist
echo   3. Connect Git repository to Netlify
echo.
echo 🚀 Your app is ready for deployment!
echo.
pause
