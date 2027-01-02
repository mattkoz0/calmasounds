# Zakres i odtworzenie • 2 stycznia 2027

Repo mattkoz0/calmasounds HEAD i origin 4e4ff0d, na początku czysty katalog. GitHub Deployments Production wskazał success o 11:02:37 UTC, przed audytem. Dlatego GSC do 31 grudnia mierzy poprzednie wersje. Porównanie obecnego HTML z historycznymi zapytaniami służy wybraniu następnych testów. Weryfikacja aplikacji i publicznych listingów w 14A. Bez modyfikacji produkcji, kont, publikowania i płatnych zapytań.

## Dostęp

- Istniejący klient ~/.play-reader/sc.py projektu TrafnePrzetargi, lista witryn Search Console API, uprawnienie restricted do sc-domain:calmasounds.com, bez odrębnych prefiksów. Calma Color wyłączona. Dostęp także do URL Inspection. Lokalny komplet 258 inspekcji z gsc_data/2027-01-02/api/inspect.json oraz ponowna próba API w repeat_inspection.csv. Wersja danych przy konkretnym URL zależy od godziny inspekcji. W sitemaps.json ostatnie pobranie mapy 24.12, 258 zgłoszeń, 0 błędów. Pole indexed z tego pliku nie służy do obliczenia liczby zindeksowanych.
- Search Analytics WEB final, okres od zapytania 490 dni wstecz do 31.12. Pierwszy zwrócony dzień 15.03, pierwsze wyświetlenia 17.03. Stan all wskazał firstIncompleteDate 01.01.2027, 25 kliknięć i 1204 wyświetlenia tego dnia wyłączono razem z 02.01. Daty GSC Pacific, okna w 02. Osobne zapytania dla 14 układów wymiarów × 7 okresów, także date × query × page. Stronicowanie po 25 000, maksymalnie 27 775 wierszy w pliku. Kontrola historii date × query i query po 49 960 wyśw., odpowiednio z page po 50 410. Filtry prywatności i wybór głównych wierszy nadal ograniczają obserwację. [Metoda Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data).
- IMAGE oddzielnie, w historii 9 kliknięć / 35 231 wyśw., ostatnie 28 dni 2 / 1358. W historii /sound-mixer-app 3 / 6593, /sleep-sounds-app 3 / 5582. VIDEO, NEWS, Discover i Google News bez raportowanych kliknięć i wyświetleń. Brak dowodu wpływu nagłówka obrazów na zmianę popytu.
- GA4 Data i Admin, zdarzenia Firebase przez 525157063 i raporty Play z istniejącego konta. Brak właściwości z produkcyjnym strumieniem WEB na liście dostępów. Brak raportów App Store Connect, Bing Webmaster Tools i panelu Vercel. Brak podstaw do podawania liczby cytowań AI lub komercyjnych wolumenów. Raporty 10, 13, 14 i 18 opisują źródła, ograniczenia i procedurę pomiarową.

## Procedura lokalna

Eksporty prywatne i skoroszyt są obok repo w ~/calma-private-20270102. W raportach pozostają wybrane agregaty i rekomendacje. Traktuj dokumentację jako wewnętrzną. Eksportów nie dodawaj do Git. Skrypty zapisują wyniki pod tymi samymi nazwami. Dla nowego przebiegu skopiuj katalog skryptów do nowej daty i użyj nowego katalogu roboczego.

PowerShell z katalogu repo, po ustawieniu zmiennych $d na katalog audytu, $p na pełną ścieżkę prywatną, $i na aktualny plik inspect.json z klienta sc.py. Python 3.12 z pandas, numpy, scikit-learn, BeautifulSoup4, lxml, requests, xlsxwriter i openpyxl. Klient Google w oddzielnym venv. W tym przebiegu dodatkowe pakiety są pod $p/lib. Zewnętrzny gh wymaga odczytu deployments.

```powershell
$env:AUDIT_PRIVATE=$p
$env:PYTHONPATH="$p/lib"
& "$HOME/.play-reader/venv/Scripts/python.exe" "$d/fetch.py" $p
& "$HOME/.play-reader/venv/Scripts/python.exe" "$d/verify_sources.py" $p $i
python -B "$d/crawl.py"
python -B "$d/match.py" $p $i
python -B "$d/rank.py" $p $i
python -B "$d/content_study.py" $p
python -B "$d/book.py" $p
```

match i rank uruchamiają analysis_gsc. Plik 0_ to cała dostępna historia, minus w nazwie oznacza poprzednie okno. Odśwież także osobne testy według 07–14 i 18. Ręczne oceny, przykłady SERP, progi, zakresy mobile i opisy w Markdown wymagają ponownego przeglądu. Skrypt skoroszytu łączy dostępne pliki, nie pobiera brakujących źródeł.
## Dodatkowe kontrole

Ponowna inspekcja API objęła 33 adresy. Zmienił się jeden werdykt, /es z NEUTRAL do PASS. Tabela 02 i 11 korzysta ze spójnego punktu odniesienia 258, bez częściowej aktualizacji. Dla sezonowego porównania można odtworzyć sześciodniowe okna, zestawiając deploys.csv z dates.csv.

Przy odtwarzaniu wykonywać narzędzia techniczne z katalogu skryptów zgodnie z 07, bo zapisują część CSV względem bieżącego katalogu. Po wygenerowaniu internal_link_opportunities oraz rank uruchomić dodatkowo python recommendations.py z argumentem katalogu prywatnego. Pliki backlog.py i recommendations.py materializują redakcyjne propozycje tego audytu. Odświeżyć je przed użyciem w innym okresie. Skoroszyt wymaga także CSV mobile z 14. Zawiera 51 arkuszy wraz ze spisem, źródłowe przekroje dzienne pozostają w oddzielnych CSV.
