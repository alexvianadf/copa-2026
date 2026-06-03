@echo off
REM Gera o APK Android via Trusted Web Activity (Bubblewrap)
REM Pré-requisitos: Node.js, Java 17+, Android SDK

echo Instalando Bubblewrap...
npm install -g @pwabuilder/cli

echo Gerando o projeto Android TWA...
pwabuilder create android --manifest twa-manifest.json --output .

echo Assine o APK com:
echo jarsigner -keystore seu-keystore.jks app-release-unsigned.apk alias-name
echo zipalign -v -p 4 app-release-unsigned.apk app-aligned.apk
echo apksigner sign --ks seu-keystore.jks --out copa-2026.apk app-aligned.apk

echo Projeto TWA gerado em android-twa/
