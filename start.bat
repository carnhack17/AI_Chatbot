@echo off
REM AI Pet Assistant - Quick Start Script (Windows)

echo.
echo 🐾 AI Pet Assistant - Quick Start
echo ==================================
echo.

REM Check if Node.js is installed
where node >/dev/null 2>/dev/null
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js not found!
    echo Install from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js found: %NODE_VERSION%
echo.

REM Check if npm is installed
where npm >/dev/null 2>/dev/null
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm not found!
    echo Install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✅ npm found: %NPM_VERSION%
echo.

REM Check if .env exists
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ✅ .env created!
    echo.
    echo ⚠️  IMPORTANT: Edit .env and add your Claude API key:
    echo    ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE
    echo.
    echo Get your API key from: https://console.anthropic.com/account/keys
    echo.
)

REM Check if node_modules exists
if not exist node_modules (
    echo 📦 Installing dependencies... (this may take a few minutes^)
    call npm install
    echo.
    echo ✅ Dependencies installed!
    echo.
)

REM Check if .env has API key
findstr /M "sk-ant" .env >/dev/null 2>/dev/null
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  WARNING: No API key found in .env!
    echo Please edit .env and add:
    echo    ANTHROPIC_API_KEY=sk-ant-v1-YOUR_KEY_HERE
    echo.
    echo Then run: npm start
    pause
    exit /b 1
)

echo 🚀 Starting AI Pet Assistant...
echo.
call npm start
