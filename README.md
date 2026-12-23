# kcsoft.pl – źródło strony

Strona firmowa KC Soft hostowana na **Cloudflare Pages** (projekt `kcsoft`, wdrożenia „direct upload”, gałąź produkcyjna `main`).

## Zawartość

| Katalog | Co to jest |
|---|---|
| `site/` | Pełna paczka strony (34 pliki) – dokładnie to, co wgrywa się do Cloudflare Pages: `index.html`, `panel-biura/`, `404.html`, `sitemap.xml`, `robots.txt`, `favicon.ico`, `logo/`, `screenshots/`, `fonts/` (czcionki lokalne zamiast Google Fonts). |
| `worker/` | Worker `kcsoft-kontakt` obsługujący formularze (strona główna i `/panel-biura/`). Kod **odtworzony** z opisu wdrożenia – przed nadpisaniem porównaj z wersją w panelu Cloudflare. |

Stan w repo: produkcja z 2026-12-09 (wdrożenie `dfd0d574`, oficjalne logo z metalicznym „KC”, `?v=kc3`).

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

- Wersja na `kcsoft.pl` ma e-maile obfuskowane przez Cloudflare – oryginalny HTML pobieraj z `*.kcsoft-25t.pages.dev`.
- `logo/symfonia.bmp` nie jest już używany (zastąpił go `symfonia.webp`), zostawiony bez zmian, bo jest w aktualnej paczce.
