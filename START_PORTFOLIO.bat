@echo off
setlocal
cd /d "%~dp0"
title NIRESH B PORTFOLIO V7
if not exist "index.html" (
  echo ERROR: index.html was not found.
  echo Extract the complete ZIP and run this file from the extracted root folder.
  pause
  exit /b 1
)
if not exist "serve_portfolio.py" (
  echo ERROR: serve_portfolio.py is missing. Please re-extract the complete ZIP.
  pause
  exit /b 1
)
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 serve_portfolio.py
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    python serve_portfolio.py
  ) else (
    echo Python was not found. Install Python 3 and try again.
    pause
    exit /b 1
  )
)
if errorlevel 1 pause
