# Combo 2X 2.5.4

Site oficial e downloads do **Combo 2X 2.5.4** (Free e Plus) e do **APK Free 2.5.5** para Android 8+, servidos em https://combo2x.cv/ via GitHub Pages. O Combo Dumper é exclusivo do Plus.

## Downloads (release v2.5.4)

| Edição | Arquivo | Tamanho | SHA-256 |
| --- | --- | --- | --- |
| Free (Windows x64, sem Combo Dumper) | [Combo2X-Free-v2.5.4.exe](https://github.com/iago2024/combo2x/releases/download/v2.5.4/Combo2X-Free-v2.5.4.exe) | 441.245.184 bytes | `f84bb19e40e4778364f1fb77540df31aea0da633fc2c6d0257e01f94fc2054b5` |
| Plus (Windows x64) | [Combo2X-Plus-v2.5.4.exe](https://github.com/iago2024/combo2x/releases/download/v2.5.4/Combo2X-Plus-v2.5.4.exe) | 485.729.280 bytes | `bba531b36daee42de855065bf2b6205d49f61c684b292473c0b43be2c67da3b8` |
| APK Free (Android 8+) | [ComboCodexDev-Android-v2.5.5.apk](https://github.com/iago2024/combo2x/releases/download/v2.5.4/ComboCodexDev-Android-v2.5.5.apk) | 2.201.319 bytes | `fea5e09ac900bb2115128c0bc6733e480a43045f4fd9acecbc6ffd85638b4010` |

## Atualização automática

- Manifesto: https://combo2x.cv/versao.json
- Os executáveis 2.5.4 verificam o manifesto ao abrir e baixam a versão nova direto dos assets da release.
- Para publicar uma versão nova: crie a release com os exes, atualize `versao.json`, `index.html` (links de fallback e textos de versão) e envie para `main`.

## Estrutura

- `index.html`, `styles.css`, `app.js`, `assets/` — site estático (sem os executáveis).
- `versao.json` — manifesto com URLs absolutas dos assets da release `v2.5.4`.
- `CNAME` — `combo2x.cv`; `.nojekyll` — desativa o Jekyll.

Os executáveis não ficam no repositório: são assets da release [`v2.5.4`](https://github.com/iago2024/combo2x/releases/tag/v2.5.4) (limite de 2 GB por arquivo no GitHub Releases).
