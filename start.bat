@echo off
echo Starting SQL Easy Query...

echo Starting Backend Server...
start "SQL Easy Query - Backend" cmd /k "cd backend && if not exist .venv (echo Creating virtual environment... && python -m venv .venv && call .venv\Scripts\activate && pip install -r requirements.txt) else (call .venv\Scripts\activate) && uvicorn app:app --reload"

echo Starting Frontend Server...
start "SQL Easy Query - Frontend" cmd /k "cd frontend && if not exist node_modules (echo Installing dependencies... && npm install) && npm run dev"

echo Both servers have been launched in separate windows!
echo Please wait a moment for them to initialize, then open http://localhost:5173 in your browser.
pause
