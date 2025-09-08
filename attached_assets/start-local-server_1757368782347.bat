@echo off
echo Start local server for Rimost website
echo.
echo Website will be available at: http://localhost:8000
echo.
echo To stop the server, press Ctrl+C
echo.
python -m http.server 8000
pause 