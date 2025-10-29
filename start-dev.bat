@echo off
setlocal

echo ===================================================
echo 🚀 Iniciando entorno React Native + Emulador Android
echo ===================================================

:: [1] Cerrar Metro y ADB previos
echo [1/6] Cerrando procesos anteriores...
taskkill /F /IM node.exe >nul 2>&1
adb kill-server >nul 2>&1

:: [2] Iniciar Metro en nueva ventana
echo [2/6] Iniciando Metro en una nueva ventana...
cd C:\appStreaming
start cmd /k "npx react-native start --reset-cache"

:: [3] Iniciar servidor ADB
echo [3/6] Iniciando servidor ADB...
adb start-server >nul 2>&1

:: [4] Verificar si el emulador está corriendo
echo [4/6] Verificando emulador...
set "deviceConnected="
for /f "skip=1 tokens=1" %%i in ('adb devices') do (
  if not "%%i"=="" (
    set deviceConnected=true
  )
)

if defined deviceConnected (
  echo ✅ Emulador ya detectado.
) else (
  echo ⚠️  No se detectó emulador. Iniciando Pixel_XL_Pro_API_34...
  cd %LOCALAPPDATA%\Android\Sdk\emulator
  start emulator -avd Pixel_XL_Pro_API_34
  echo Esperando 25 segundos a que arranque el emulador...
  timeout /t 25 >nul
)

:: [5] Ejecutar la app
echo [5/6] Ejecutando la app en el emulador...
cd C:\appStreaming
npx react-native run-android

echo [6/6] ✅ Todo listo. Metro, Emulador y App funcionando.
pause
