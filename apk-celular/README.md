# 📱 APK Celular — Copa do Mundo 2026

## Método 1: PWABuilder (Rápido — 5 minutos)

**Sem precisar instalar nada.** Ideal para produção.

```bash
# 1. Build do site
cd ..
npm run build

# 2. Faça deploy em servidor HTTPS
#    (Netlify, Vercel, GitHub Pages, Render, etc.)

# 3. Acesse https://pwabuilder.com
#    Digite a URL do seu site
#    Clique em "Start" → "Android" → "Download APK"
```

## Método 2: Android Studio

**Requer Android SDK (grátis).** Ideal para testar local.

1. Baixe e instale o [Android Studio](https://developer.android.com/studio)
2. Abra o Android Studio → `File > Open > apk-celular/`
3. No arquivo `MainActivity.java`, altere `APP_URL` para o IP do seu servidor local:
   ```java
   private static final String APP_URL = "http://192.168.0.120:5173";
   ```
4. `Build > Build APK(s)`
5. O APK estará em `app/build/outputs/apk/debug/`

## Método 3: Gradle via linha de comando

1. Configure o `local.properties` apontando para seu Android SDK
2. Execute `build-apk.bat` e escolha opção 1

---

> **Nota:** O APK WebView (Este método) funciona com HTTP local para testes.
> Para publicar na Play Store, use o PWABuilder (TWA) com site em HTTPS.
