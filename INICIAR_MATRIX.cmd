@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0INICIAR_MATRIX.ps1"
if errorlevel 1 (
  echo Falha ao iniciar o Matrix CE.
  exit /b 1
)
endlocal
