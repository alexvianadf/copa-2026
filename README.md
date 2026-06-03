# 🏆 Copa do Mundo 2026 — by Alex Viana

Aplicação web progressiva (PWA) para acompanhar a Copa do Mundo 2026 ao vivo, com dados em tempo real, design responsivo e compatível com celular, tablet e Android TV.

## 📱 Plataformas

| Plataforma | Tipo | Tecnologia |
|---|---|---|
| Web | PWA | Vite + React + PWA |
| Android (celular/tablet) | APK nativo | Trusted Web Activity (TWA) |
| Android TV | APK nativo | WebView + foco D-pad |

## 🚀 Stack

| Tecnologia | Versão | Motivo |
|---|---|---|
| Vite | 8.x | Build ultra-rápido |
| React | 19.x | Componentes reativos |
| React Router | 6.x | Navegação SPA |
| vite-plugin-pwa | 1.x | PWA + Service Worker |
| flag-icons | 7.x | Bandeiras SVG otimizadas |
| Animotion CSS | — | Animações GPU (0 JS) |
| worldcup26.ir API | — | Dados ao vivo grátis |

## 📁 Estrutura

```
copa-2026/
├── src/
│   ├── components/      # Componentes React
│   ├── data/            # Dados estáticos (grupos, jogos, times)
│   ├── hooks/           # Hooks (useLiveScores, useTVFocus)
│   ├── pages/           # Páginas da aplicação
│   ├── styles/          # CSS (global, TV focus, animações)
│   └── utils/           # API helpers, timezone, constantes
├── public/              # Assets estáticos, manifest, ícones
├── android-twa/         # APK Android (TWA/Bubblewrap)
├── android-tv/          # APK Android TV (WebView)
└── package.json
```

## 🎯 Funcionalidades

- [x] Tabela dos 12 grupos com classificação
- [x] Cards de jogos por rodada com horário de Brasília
- [x] Status ao vivo (AO VIVO, Hoje, Encerrado)
- [x] Contagem regressiva para o próximo jogo
- [x] Chaveamento completo do mata-mata
- [x] Destaque para jogos do Brasil
- [x] Design responsivo (TV, tablet, celular)
- [x] Navegação por D-pad (Android TV)
- [ ] Placar ao vivo via API (quando a Copa começar)
- [ ] Push notifications para início de jogos

## 🔧 Como usar

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build
npm run preview

# Gerar ícones PNG (requer sharp)
npm run generate-icons
```

## 📱 Gerando APKs

### Android (TWA — celular/tablet)

```bash
cd android-twa
.\build-twa.bat
```

O Bubblewrap gerará o APK assinado em `android-twa/app-release.apk`.

### Android TV

Abra `android-tv/` no Android Studio e execute Build > Build APK.

## 🌐 API

A API utilizada é a [worldcup26.ir](https://worldcup26.ir) — gratuita, sem chave, com dados ao vivo durante a Copa.

Fallback automático para dados estáticos caso a API esteja offline.

## 📄 Licença

MIT
