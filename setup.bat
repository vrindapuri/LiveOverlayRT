@echo off
REM RTSP Livestream Overlay Manager - Setup Script (Windows)
REM This script helps set up the development environment

echo.
echo ==========================================
echo RTSP Livestream Overlay Manager - Setup
echo ==========================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js v14 or higher.
    echo         Download from: https://nodejs.org/
    exit /b 1
)

REM Check if Python is installed
where python >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Python is not installed. Please install Python 3.8 or higher.
    echo         Download from: https://www.python.org/downloads/
    exit /b 1
)

REM Check if MongoDB is running
sc query MongoDB | find "RUNNING" >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [WARNING] MongoDB doesn't appear to be running.
    echo          Please start MongoDB: net start MongoDB
    echo.
)

echo [OK] Prerequisites check passed!
echo.

REM Setup Backend
echo [INFO] Setting up Backend...
cd "RSTP Backend"

if not exist ".env" (
    echo [INFO] Creating .env file...
    if exist ".env.example" (
        copy .env.example .env >nul
    ) else (
        echo MONGO_URI=mongodb://localhost:27017/ > .env
    )
)

echo [INFO] Installing Python dependencies...
pip install -r requirements.txt

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Backend setup failed. Please check errors above.
    exit /b 1
)

echo [OK] Backend setup complete!
cd ..

REM Setup Frontend
echo.
echo [INFO] Setting up Frontend...
cd RSTP

echo [INFO] Installing Node.js dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Frontend setup failed. Please check errors above.
    exit /b 1
)

echo [OK] Frontend setup complete!
cd ..

echo.
echo ==========================================
echo Setup complete!
echo ==========================================
echo.
echo To start the application:
echo   1. Terminal 1 - Backend:  cd "RSTP Backend" ^&^& python app.py
echo   2. Terminal 2 - Frontend:  cd RSTP ^&^& npm start
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.

pause
