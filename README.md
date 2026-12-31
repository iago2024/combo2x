# Combo 2X 2.5.4

Site oficial e downloads do **Combo 2X 2.5.4** (Free e Plus), servidos em https://combo2x.cv/ via GitHub Pages.

## Downloads (release v2.5.4)

| Edição | Arquivo | Tamanho | SHA-256 |
| --- | --- | --- | --- |
| Free | [Combo2X-Free-v2.5.4.exe](https://github.com/iago2024/combo2x/releases/download/v2.5.4/Combo2X-Free-v2.5.4.exe) | 485.729.280 bytes | `ce14f8999572814e315d6606c66e898ffe3bbbcec8907dcf9ffb24ae85b9b59c` |
| Plus | [Combo2X-Plus-v2.5.4.exe](https://github.com/iago2024/combo2x/releases/download/v2.5.4/Combo2X-Plus-v2.5.4.exe) | 485.729.280 bytes | `bba531b36daee42de855065bf2b6205d49f61c684b292473c0b43be2c67da3b8` |

## Atualização automática

- Manifesto: https://combo2x.cv/versao.json
- Os executáveis 2.5.4 verificam o manifesto ao abrir e baixam a versão nova direto dos assets da release.
- Para publicar uma versão nova: crie a release com os exes, atualize `versao.json`, `index.html` (links de fallback e textos de versão) e envie para `main`.

## Estrutura

- `index.html`, `styles.css`, `app.js`, `assets/` — site estático (sem os executáveis).
- `versao.json` — manifesto com URLs absolutas dos assets da release `v2.5.4`.
- `CNAME` — `combo2x.cv`; `.nojekyll` — desativa o Jekyll.

Os executáveis não ficam no repositório: são assets da release [`v2.5.4`](https://github.com/iago2024/combo2x/releases/tag/v2.5.4) (limite de 2 GB por arquivo no GitHub Releases).
