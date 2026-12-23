# kcsoft.pl – źródło strony

Strona firmowa KC Soft hostowana na **Cloudflare Pages** (projekt `kcsoft`, wdrożenia „direct upload”, gałąź produkcyjna `main`).

## Zawartość

| Katalog | Co to jest |
|---|---|
| `site/` | Pełna paczka strony (35 plików) – dokładnie to, co wgrywa się do Cloudflare Pages: `index.html`, `panel-biura/`, `404.html`, `sitemap.xml`, `robots.txt`, `favicon.ico`, `logo/`, `screenshots/`, `video/`, `fonts/` (czcionki lokalne zamiast Google Fonts). |
| `worker/` | Worker `kcsoft-kontakt` obsługujący formularze (strona główna i `/panel-biura/`). Kod **odtworzony** z opisu wdrożenia – przed nadpisaniem porównaj z wersją w panelu Cloudflare. |

Stan w repo: strona na żywo z 2026-12-23, pobrana z `kcsoft-25t.pages.dev` (adresy e-mail odkodowane do postaci sprzed obfuskacji Cloudflare).

## Wdrożenie strony

Pełna instrukcja (logowanie, publikacja, powrót do starszej wersji): [docs/PUBLIKACJA.md](docs/PUBLIKACJA.md).

Każde wdrożenie musi zawierać **wszystkie** pliki z `site/` (direct upload nie dokłada brakujących plików z poprzedniej wersji).

1. Spakuj zawartość katalogu `site/` (pliki w korzeniu zipa, nie folder `site`):
   ```bash
   cd site && zip -r ../kcsoft.zip . && cd ..
   ```
2. Cloudflare → Workers & Pages → `kcsoft` → *Create deployment* → wgraj `kcsoft.zip`.
   Najpierw na gałąź podglądu (inną niż `main`), przeklikaj menu i formularz, potem produkcja.

Alternatywnie z wiersza poleceń: `npx wrangler pages deploy site --project-name kcsoft --branch <gałąź>`.

## Worker formularza

```bash
cd worker
npx wrangler secret put TO_ADDRESS   # zweryfikowany adres odbiorcy
npx wrangler deploy
```
Adres: `https://kcsoft-kontakt.krzysztof-cytryniak.workers.dev/`. CORS: `kcsoft.pl` i `*.kcsoft-25t.pages.dev`. Pole `website` to pułapka na boty.

## Uwagi

- Wersja na `kcsoft.pl` ma e-maile obfuskowane przez Cloudflare – wersja na `kcsoft-25t.pages.dev` również, więc po pobraniu trzeba je odkodować.
- `logo/symfonia.bmp` nie jest już używany (zastąpił go `symfonia.webp`), zostawiony bez zmian, bo jest w aktualnej paczce.
