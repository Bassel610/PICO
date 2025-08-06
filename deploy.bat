@echo off
echo.
echo ========================================
echo   Pico E-commerce Deployment Script
echo ========================================
echo.

echo [1/5] Cleaning previous build and lock files...
if exist dist rmdir /s /q dist
if exist pnpm-lock.yaml del pnpm-lock.yaml

echo [2/5] Installing dependencies with npm...
call npm install --legacy-peer-deps

if %errorlevel% neq 0 (
    echo.
    echo ❌ Dependency installation failed!
    pause
    exit /b 1
)

echo [3/5] Building production version...
call npm run build

if %errorlevel% neq 0 (
    echo.
    echo ❌ Build failed! Please check the errors above.
    pause
    exit /b 1
)

echo [4/5] Adding deployment files...
echo # Netlify SPA redirects > dist\_redirects
echo /*    /index.html   200 >> dist\_redirects

echo [5/5] Build completed successfully!
echo.
echo ✅ Production build ready in 'dist' folder
echo ✅ Dependencies synchronized with npm
echo ✅ Netlify configuration updated
echo.
echo 📁 Deployment options:
echo   1. Drag 'dist' folder to Netlify dashboard (RECOMMENDED)
echo   2. Run: netlify deploy --prod --dir=dist
echo   3. Push to Git - auto-deploy configured
echo.
echo 🚀 Your app is ready for deployment!
echo.
pause
