@echo off
::==============================================================================
:: HERBBO - Django Backend + Next.js Frontend Setup & Test Script
::==============================================================================
:: This script automates:
::   1. Prerequisite checks (Python, Node.js)
::   2. Django backend setup (venv, install, migrate, superuser)
::   3. Next.js frontend setup
::   4. Launch both servers
::   5. Open browser for testing
::==============================================================================

setlocal enabledelayedexpansion

echo.
echo ==============================================================================
echo   HERBBO - Complete Setup & Test Script
echo   Django Backend + Next.js Frontend
echo ==============================================================================
echo.

::------------------------------------------------------------------------------
:: STEP 1: Check Prerequisites
::------------------------------------------------------------------------------
echo [STEP 1/6] Checking prerequisites...

where python >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH.
    echo         Please install Python 3.9+ from https://python.org
    pause
    exit /b 1
) else (
    echo [OK] Python found: %python%
)

where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo         Please install Node.js 18+ from https://nodejs.org
    pause
    exit /b 1
) else (
    echo [OK] Node.js found: %node%
)

where npm >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed.
    pause
    exit /b 1
) else (
    echo [OK] npm found
)

echo.
echo [STEP 1/6] Prerequisites check complete.
echo.

::------------------------------------------------------------------------------
:: STEP 2: Django Backend Setup
::------------------------------------------------------------------------------
echo [STEP 2/6] Setting up Django backend...

cd backend

:: Check if virtual environment exists
if not exist "venv\Scripts\activate.bat" (
    echo Creating virtual environment...
    python -m venv venv
    if errorlevel 1 (
        echo [ERROR] Failed to create virtual environment.
        pause
        exit /b 1
    )
    echo [OK] Virtual environment created.
) else (
    echo [OK] Virtual environment already exists.
)

:: Activate virtual environment and install dependencies
echo Installing Python dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt
if errorlevel 1 (
    echo [ERROR] Failed to install Python dependencies.
    pause
    exit /b 1
)
echo [OK] Python dependencies installed.

:: Run Django migrations
echo Running Django migrations...
python manage.py migrate
if errorlevel 1 (
    echo [ERROR] Django migrations failed.
    pause
    exit /b 1
)
echo [OK] Django migrations complete.

:: Create superuser if not exists (uses environment variables for credentials)
echo Creating superuser (if not exists)...
echo "Set ADMIN_USER, ADMIN_EMAIL, and ADMIN_PASSWORD environment variables before running."
echo "Example: set ADMIN_USER=admin && set ADMIN_EMAIL=admin@herbbo.pk && set ADMIN_PASSWORD=<secure>"
echo from django.contrib.auth import get_user_model; import os; User = get_user_model(); u=os.environ.get('ADMIN_USER','admin'); e=os.environ.get('ADMIN_EMAIL','admin@herbbo.pk'); p=os.environ.get('ADMIN_PASSWORD'); User.objects.create_superuser(u, e, p) if p and not User.objects.filter(username=u).exists() else None | python manage.py shell
if errorlevel 1 (
    echo [WARNING] Superuser creation skipped (check ADMIN_USER/ADMIN_EMAIL/ADMIN_PASSWORD env vars).
) else (
    echo [OK] Superuser creation attempted. Check Django admin for access.
)

cd ..
echo.
echo [STEP 2/6] Django backend setup complete.
echo.

::------------------------------------------------------------------------------
:: STEP 3: Next.js Frontend Setup
::------------------------------------------------------------------------------
echo [STEP 3/6] Setting up Next.js frontend...

if not exist "node_modules" (
    echo Installing Node.js dependencies...
    npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install Node.js dependencies.
        pause
        exit /b 1
    )
    echo [OK] Node.js dependencies installed.
) else (
    echo [OK] Node.js dependencies already installed.
)

echo.
echo [STEP 3/6] Next.js frontend setup complete.
echo.

::------------------------------------------------------------------------------
:: STEP 4: Start Django Backend Server
::------------------------------------------------------------------------------
echo [STEP 4/6] Starting Django backend server...

cd backend
call venv\Scripts\activate.bat
start "Django Server" cmd /k "python manage.py runserver 8001"
cd ..

echo [OK] Django server starting on http://localhost:8001
echo    Admin: http://localhost:8001/admin/ (use ADMIN_USER/ADMIN_PASSWORD env vars)
echo    API:   http://localhost:8001/api/
echo.

:: Wait a moment for Django to start
timeout /t 3 >nul

::------------------------------------------------------------------------------
:: STEP 5: Start Next.js Frontend
::------------------------------------------------------------------------------
echo [STEP 5/6] Starting Next.js frontend server...

start "Next.js Frontend" cmd /k "npm run dev"

echo [OK] Next.js frontend starting on http://localhost:3000
echo.

::------------------------------------------------------------------------------
:: STEP 6: Open Browser for Testing
::------------------------------------------------------------------------------
echo [STEP 6/6] Opening browser for testing...

timeout /t 2 >nul
start "" "http://localhost:3000"

echo.
echo ==============================================================================
echo   SETUP COMPLETE!
echo ==============================================================================
echo.
echo   Django Backend:    http://localhost:8000
echo   Django Admin:      http://localhost:8000/admin/  (admin / admin123)
echo   API Endpoint:      http://localhost:8000/api/
echo   Next.js Frontend:  http://localhost:3000
echo   WhatsApp Button:   Bottom-right corner of every page
echo.
echo   TESTING CHECKLIST:
echo   1. Homepage loads with banner carousel (left-to-right slide)
echo   2. Products load from Django API at /collection
echo   3. Floating WhatsApp button visible bottom-right
echo   4. Add product to cart, go to checkout
echo   5. Submit order -> posts to Django /api/orders/
echo   6. Order opens WhatsApp chat with prefilled message
echo   7. Login to Django Admin at /admin/ to manage orders/products
echo   8. Update site settings at /api/settings/ via admin
echo.
echo   Press any key to close this setup window...
pause >nul
