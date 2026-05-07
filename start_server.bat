@echo off
echo ====================================
echo   VietSky Airlines - Local Server
echo ====================================
echo.

:: Thu 1: Thu Node.js
where node >nul 2>&1
if %ERRORLEVEL% == 0 (
    echo [OK] Tim thay Node.js - Dung npx serve...
    echo Mo trinh duyet: http://localhost:3000
    npx -y serve . -p 3000
    goto :end
)

:: Thu 2: Thu Python 3
where python3 >nul 2>&1
if %ERRORLEVEL% == 0 (
    echo [OK] Tim thay Python3...
    echo Mo trinh duyet: http://localhost:8080
    python3 -m http.server 8080
    goto :end
)

:: Thu 3: Thu Python (alias)
where python >nul 2>&1
if %ERRORLEVEL% == 0 (
    echo [OK] Tim thay Python...
    echo Mo trinh duyet: http://localhost:8080
    python -m http.server 8080
    goto :end
)

:: Thu 4: Thu php
where php >nul 2>&1
if %ERRORLEVEL% == 0 (
    echo [OK] Tim thay PHP...
    echo Mo trinh duyet: http://localhost:8080
    php -S localhost:8080
    goto :end
)

:: Khong co gi - Mo file truc tiep
echo [!] Khong tim thay Python/Node/PHP
echo [!] Mo website truc tiep bang trinh duyet...
start "" "index.html"

:end
pause
