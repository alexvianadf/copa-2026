@echo off
title Gerar APK Copa 2026
chcp 65001 >nul

echo ============================================
echo  Gerar APK - Copa do Mundo 2026 by Alex Viana
echo ============================================
echo.
echo Escolha uma opção:
echo.
echo [1] Baixar Gradle e compilar APK (requer Android SDK)
echo [2] Abrir no Android Studio (recomendado)
echo [3] Usar PWABuilder.com (mais rápido, sem Android SDK)
echo.

set /p opcao="Opção: "

if "%opcao%"=="1" (
    echo.
    echo Verificando Android SDK...
    if not exist "local.properties" (
        echo ERRO: Crie o arquivo local.properties apontando para seu SDK.
        echo.
        echo Copie local.properties.template e edite:
        echo   sdk.dir=C:\\Users\\SEU_USUARIO\\AppData\\Local\\Android\\Sdk
        pause
        exit /b
    )
    echo Compilando APK...
    call gradlew assembleRelease
    echo.
    echo APK gerado em: app\build\outputs\apk\release\
    pause
)

if "%opcao%"=="2" (
    echo.
    echo 1. Abra o Android Studio
    echo 2. File ^> Open ^> selecione a pasta apk-celular/
    echo 3. Build ^> Build Bundle(s) / APK(s) ^> Build APK(s)
    echo 4. O APK estará em app\build\outputs\apk\debug\
    echo.
    pause
)

if "%opcao%"=="3" (
    echo.
    echo ============================================
    echo  PWABuilder.com - SEM PRECISAR DE SDK!
    echo ============================================
    echo.
    echo 1. Faça o build do site:
    echo    npm run build
    echo.
    echo 2. Faça o deploy para um servidor HTTPS
    echo    (Netlify, Vercel, GitHub Pages, etc.)
    echo.
    echo 3. Acesse https://pwabuilder.com
    echo.
    echo 4. Digite a URL do seu site e clique em Start
    echo.
    echo 5. Escolha "Android" e baixe o APK
    echo.
    echo Pronto! APK assinado e pronto para instalar.
    echo.
    pause
)
