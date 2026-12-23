<img src="brand/kcsoft-logo-poziom.webp" alt="KC Soft" width="420">

# Logowanie i publikacja strony kcsoft.pl

Stan na 2026-12-23. Strona działa na Cloudflare Pages w projekcie `kcsoft`. Nową wersję wgrywa się ręcznie jako plik ZIP. Zmiana w GitHub sama nie zmienia strony.

> **Ważne przed najbliższą publikacją.** 2026-12-23 strona na kcsoft.pl była nowsza niż kopia na dysku i niż katalog `site/` w GitHub. W obu kopiach brakuje m.in. produktów „Kontrola jakości danych”, „KeyCopy” i „KeySee Kontrola”, a na dysku także strony `/panel-biura/` i folderu `fonts`. Wgranie którejkolwiek z nich usunie te rzeczy ze strony. Najpierw trzeba uzupełnić pliki do stanu strony na żywo.

## 1. Dane logowania

| Co | Wartość |
|---|---|
| Adres | https://dash.cloudflare.com/login |
| Login | Konto Google właściciela strony. Adres celowo pominięto, bo to repozytorium jest publiczne; jest w kopii dokumentu na dysku. |
| Hasło | Hasło do konta Google. Do Cloudflare wchodzi się przez Google, więc nie ma tu osobnego hasła. |
| Projekt | `kcsoft` (Workers & Pages) |

Hasła nie zapisuj w tym dokumencie ani w GitHub. Trzymaj je w menedżerze haseł. Sama strona kcsoft.pl nie ma panelu logowania.

## 2. Logowanie

1. Otwórz https://dash.cloudflare.com/login.
2. Kliknij przycisk z adresem właściciela z ikoną Google. Jeśli go nie widać, wybierz logowanie przez Google i wskaż to konto.
3. Potwierdź logowanie w Google hasłem albo kluczem dostępu (passkey).
4. Jeśli logowanie się nie udaje, użyj linku **Trouble signing in?**. Hasło do Google odzyskuje się na https://accounts.google.com/signin/recovery.

## 3. Przygotowanie pliku ZIP

Nowa wersja zastępuje poprzednią w całości. Czego nie ma w ZIP-ie, tego nie będzie na stronie.

1. Przygotuj folder z kompletem plików strony. W GitHub jest to katalog `site/` w repozytorium [kcsoft-www](https://github.com/krzysztofcytryniak/kcsoft-www).
2. Sprawdź, czy folder zawiera:
   - pliki `index.html`, `404.html`, `robots.txt`, `sitemap.xml` i `favicon.ico`,
   - foldery `logo`, `screenshots`, `fonts` i `panel-biura`,
   - folder `video`, do którego odwołuje się obecna strona.
3. Wejdź do środka folderu, zaznacz wszystko (Ctrl+A) i spakuj do ZIP. `index.html` musi leżeć bezpośrednio w ZIP-ie, a nie w podfolderze.
4. Zapisz plik jako `D:\Spectra\SpectraHelp\_kcsoft-www\kcsoft-strona-www.zip`. Starszy ZIP zachowaj pod inną nazwą.
5. Nie pakuj całego folderu `_kcsoft-www`. Są w nim kopie zapasowe i ta dokumentacja, a wszystko z ZIP-a staje się publiczne.

Limit przy wgrywaniu w przeglądarce to 1000 plików i 25 MiB na jeden plik.

## 4. Publikacja

1. Zaloguj się i przejdź do **Workers & Pages** → `kcsoft` → **Create deployment**.
2. Najpierw wybierz **Preview** i wpisz nazwę gałęzi, np. `test`. Przeciągnij ZIP i zatwierdź wdrożenie przyciskiem **Save and Deploy** lub **Deploy site**, zależnie od wersji panelu.
3. Otwórz adres podglądu, który pokaże Cloudflare, i sprawdź stronę.
4. Utwórz kolejne wdrożenie z tym samym ZIP-em, tym razem jako **Production**.

## 5. Sprawdzenie po publikacji

1. Otwórz https://kcsoft.pl i odśwież przez Ctrl+F5.
2. Sprawdź menu, logo, listę produktów i linki do instrukcji.
3. Otwórz https://kcsoft.pl/panel-biura/.
4. Wyślij próbną wiadomość z formularza i sprawdź, czy doszła.
5. Zapisz opublikowane pliki w katalogu `site/` w GitHub, żeby repozytorium zgadzało się ze stroną.

## 6. Powrót do poprzedniej wersji

1. W projekcie `kcsoft` otwórz **Deployments**.
2. Na liście **All deployments** znajdź starsze wdrożenie produkcyjne i kliknij menu z trzema kropkami.
3. Wybierz **Rollback to this deployment** i potwierdź.

Wdrożeń typu Preview nie można tak przywrócić.

## Źródła

- [Cloudflare: Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)
- [Cloudflare: Rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/)

Kroki w panelu opisano według dokumentacji Cloudflare. Ekran logowania sprawdzono 2026-12-23.

---
© KC Soft · kcsoft.pl · KeySee – **Widzimy** to, co jest **kluczowe**
