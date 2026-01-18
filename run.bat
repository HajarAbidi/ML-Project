
@REM # Lancer l'API FastAPI

@echo off
call .venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
