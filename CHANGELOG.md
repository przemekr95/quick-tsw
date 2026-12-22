# Changelog

Zmiany na publicznej stronie, najnowsze na górze. Data to dzień wdrożenia na produkcję (https://siatkowka.tswisla.pl). Historia od 6.11.2026, wcześniejsze zmiany są w `git log`.

## 2026-12-22

### Dodane

- Sponsorzy: logo firmy ASTOR z linkiem do jej strony.
- Klub: pod tabelą ligową sekcja „Zagraj online” z linkiem do naszej gry w siatkówkę plażową.

## 2026-12-12

### Dodane

- Drużyna: po najechaniu na kartę zawodnika lub członka sztabu pojawia się drugie zdjęcie, z efektem zmiany ostrości. Karty bez drugiego zdjęcia bez zmian.

### Zmienione

- Klub: najbliższy mecz wyżej, zaraz pod opisem klubu (nad „Poznaj drużynę”).
- Drużyna: nowe zdjęcia zawodników i sztabu.
- Kontakt: koordynator sekcji (Przemysław Rura) ma swoje zdjęcie zamiast zdjęcia zastępczego.

## 2026-12-01

### Dodane

- Ostatnie wyniki: „Nasza forma” przy nagłówku – 5 ostatnich meczów ligowych (bez sparingów), od najstarszego, liczona z wyników meczów. Forma rywala przy najbliższym meczu bez zmian (z panelu).

## 2026-11-26

### Zmienione

- Najbliższy mecz: zamiast formy Wisły pokazujemy formę rywala z tabeli (wpisaną w panelu admina). Etykieta zmieniona na „Forma rywala”. Gdy rywal nie ma wpisanej formy, zostają kreski.

## 2026-11-24

### Zmienione

- Najbliższy mecz: „Forma” pokazuje wyniki wpisane w panelu admina dla naszej drużyny (tabela wyników). Gdy forma nie jest wpisana, zostają kreski jak dotąd.

## 2026-11-12

### Zmienione

- Tabela ligowa: kolumny jak w MZPS (Lp., Drużyna, Pkt, M, Sety, Małe pkt) i link do źródła. Dane pobiera backend z MZPS.

## 2026-11-11

### Dodane

- Na `/` jest wybór sekcji. Mężczyźni prowadzą do `/mezczyzni/klub`, kobiety na stronę klubu tswisla.pl.
- SEO: każda podstrona ma własny plik HTML z tytułem, opisem, og:* i canonical. Doszły `robots.txt` (blokuje `/api/` i `/konto/`), `sitemap.xml` i dane strukturalne (klub, drużyna, najbliższy mecz).
- Drużyna: aktualne zdjęcie zespołu.

### Zmienione

- Zakładki sekcji mężczyzn przeszły pod `/mezczyzni/…`. Stare adresy przekierowuje serwer.
- Mniejsze zdjęcia zawodników, herb, favicon i tła.
- Herb z poświatą gwiazdy.

### Naprawione

- Pasek sponsorów nie skacze, gdy ładuje się treść zakładki.
- Tabela ligowa jest posortowana według miejsca.
- Gdy zapytanie do API się nie powiedzie, strona pokazuje komunikat zamiast pustej sekcji.

## 2026-11-09

### Dodane

- Link do Strefy zawodnika w stopce. Panel to osobna aplikacja pod `/konto/`.
