# Calma — przegląd SEO, 26.11.2026

Przegląd zaplanowany na koniec listopada. Kontynuuje [przegląd z 29.10](CALMA_SEO_przeglad_2026-10-29.md) i [pośredni z 17.11](CALMA_SEO_przeglad_2026-11-17.md). Dane z API Search Console są w [gsc_data/2026-11-26/api/](gsc_data/2026-11-26/api/): wydajność (dane do 25.11) i sprawdzenie stanu indeksowania 258 URL-i z sitemap. Raportu „Linki” nie eksportowano ponownie.

## Ruch z wyszukiwarki

Porównanie dwóch okresów po 28 dni: 29.10–25.11 wobec 01.10–28.10.

| | Kliknięcia | Wyświetlenia |
|---|---:|---:|
| **Razem** | **170** (75) | **12 096** (6 977) |
| Strony produktowe | 132 (65) | 5 908 (3 470) |
| Blog | 18 (3) | 5 688 (3 330) |
| Strony główne | 20 (7) | 500 (177) |
| EN | 93 (39) | 9 042 (5 338) |
| Tłumaczenia razem | 77 (36) | 3 054 (1 639) |

Kliknięcia tygodniowo: październik 13–28, listopad 35, 42 i **54** (tydzień od 16.11). W tym samym tygodniu średnia pozycja spadła z ok. 19–20 do **14,6**. Ostatni tydzień (23.11) jest jeszcze niepełny.

| Strona | Kliknięcia | Wyświetlenia | Pozycja |
|---|---:|---:|---:|
| `/sleep-sounds-app` | 27 (8) | 1 109 | 13,3 (17,9) |
| `/nature-sounds-app` | 17 (3) | 686 | 7,6 (10,6) |
| `/de` | 9 (1) | 163 | 5,1 |
| `/brown-noise-app` | 7 (4) | 287 | 9,3 (13,7) |
| `/blog/best-sounds-for-studying` | 7 (1) | 423 | 14,2 (21,9) |
| `/pl/tinnitus-sounds-app` | 7 (0) | 89 | 6,2 |
| `/pink-noise-app` | 3 (—) | 123 | 7,7 |
| `/rain-sounds-app` | 3 (2) | 82 | 6,8 |
| `/white-noise-app` | 4 (5) | 611 | 27,9 (31,1) |
| `/tinnitus-sounds-app` | 2 (0) | 328 | 30,3 |
| `/blog/sounds-for-tinnitus-relief` | 0 | 319 | 31,0 |
| `/blog/brown-noise-vs-white-noise-vs-pink-noise` | 0 | 1 467 | 24,0 |
| `/blog/rain-sounds-vs-white-noise` | 1 | 892 | 7,6 |

Do konkretnych fraz da się przypisać tylko 26 ze 170 kliknięć, bo resztę Google ukrywa. „white noise app”: 177 wyświetleń na pozycji 37,8. „free sleep sounds app”: 76 wyświetleń na pozycji 14,8.

**Nowe zjawisko: długie pytania konwersacyjne.** 137 zapytań, 960 wyświetleń, 0 kliknięć. Przykłady:
- „which sleep sound mixer apps let you adjust the volume of each sound?” → `/sound-mixer-app`, pozycja 5,5,
- „which sleep sound apps offer monthly billing without requiring an annual commitment?” → `/best-sleep-sounds-app-without-subscription`, pozycja 3,3.

Najpewniej to AI Mode lub AI Overviews, ale GSC tego nie oznacza. Strony produktowe są w nich dobrze widoczne, tylko nie przekłada się to na kliknięcia.

## Indeksowanie

| Stan | 17.11 | 26.11 |
|---|---:|---:|
| Zindeksowane | 135 | **138** |
| Zeskanowana, niezindeksowana | 100 | 102 |
| Google nie zna adresu | 18 | 12 |
| Wykryta, niezindeksowana | 2 | 3 |
| Duplikaty | 3 | 3 |

| Typ | Zindeksowane |
|---|---:|
| Strony główne | 8 / 8 |
| Strony produktowe | 71 / 122 (wszystkie EN zindeksowane) |
| Blog | 59 / 128 |

| Język | Zindeksowane (17.11) |
|---|---:|
| EN | 33 / 34 (30) |
| KO | 22 / 32 (21) |
| ES | 21 / 32 (18) |
| FR, PT-BR | 14 / 32 (14) |
| PL | 13 / 32 (15) |
| JA | 11 / 32 (15) |
| DE | 10 / 32 (8) |

**Weszło do indeksu 15 stron**, m.in.:
- `/pink-noise-app` i `/blog/white-noise-for-babies` (17.11 Google ich nie znał),
- `/baby-sleep-sounds-app`,
- `/es/blog/guided-breathing-techniques` (przepisany 29.10),
- `/de/white-noise-app` i `/fr/brown-noise-app`.

**Wypadło z indeksu 12 stron.** Prawie wszystkie Google ostatnio skanował w lipcu lub sierpniu, więc nie usunął ich po nowej ocenie, tylko porządkuje stare wpisy. Najwięcej jest wśród porównań `calma-vs-*` i stron `/press` w tłumaczeniach.

**Nadal nie są zindeksowane:**
- `/blog/best-free-white-noise-app` (EN): Google nie zna adresu, choć strona zwraca 200, ma poprawny canonical, jest w sitemap i ma link z `/blog`.
- `/es/blog/binaural-beats-for-sleep-and-focus`: ostatnie skanowanie 29.08, więc poprawka z 29.10 nie została jeszcze odczytana.
- `/ko/white-noise-app`, `/ko/nature-sounds-app`, `/ko/tinnitus-sounds-app`: Google traktuje je jako duplikaty `/ko/brown-noise-app` (ostatnie skanowanie w maju).

Z 69 niezindeksowanych artykułów tylko 5 miało jakiekolwiek wyświetlenia w ostatnich 28 dniach.

## Przyczyna duplikatów KO: szablonowa treść tłumaczeń

Wszystkie cztery koreańskie strony produktowe (brown, white, nature, tinnitus) mają **ten sam H1** „가장 편안한 주파수와 빈틈없는 소음 차단”. `/ko/nature-sounds-app` ma **92%** tekstu wspólnego z `/ko/brown-noise-app`.

Pomiar ten sam dla wszystkich języków: maksymalny udział wspólnych 4-gramów (ciągów 4 słów) między parami stron produktowych.

| Język | Najwyższe nakładanie | Para |
|---|---:|---|
| EN | 19% | brown ~ white |
| JA | 32% | brown ~ tinnitus |
| FR | 36% | white ~ tinnitus |
| DE, ES | 38% | brown ~ nature / nature ~ tinnitus |
| PT-BR | 43% | brown ~ nature |
| PL | **68%** | brown ~ nature |
| KO | **86%** | brown ~ nature |

Angielskie strony produktowe przepisano 7.10 osobno dla każdego produktu, a tłumaczenia nadal pochodzą ze wspólnego szablonu. Na przykład niemieckie H1 to wszędzie „Eine [X] App für besseren Schlaf und mehr Ruhe”. Związek z indeksowaniem nie jest jednoznaczny: DE ma 38% nakładania i najgorsze indeksowanie, a KO 86% i jedno z lepszych. Jasny jest tylko przypadek duplikatów KO.

## Stan zadań z 17.11

| Zadanie | Stan |
|---|---|
| Ręczne zgłoszenie do indeksacji (pink, white-noise-for-babies, baby-sleep, guided-breathing ES) | Zindeksowane |
| Ręczne zgłoszenie `/blog/best-free-white-noise-app` | Nadal „Google nie zna adresu” |
| Ręczne zgłoszenie stron KO | Bez zmian; ostatnie skanowanie w maju |
| Linki z calmacolor.app, sereo.cc, pay-clear.com do konkretnych stron produktowych | **Nie zrobione**: wszystkie trzy linkują tylko do `/` |
| Katalogi aplikacji i porównania (AlternativeTo, Product Hunt) | Brak danych, bo raport „Linki” nie był eksportowany |
| Linki wewnętrzne do `/blog/sounds-for-tinnitus-relief`, `/pink-noise-app`, `/rain-sounds-app` | **Nie zrobione**: od 17.11 nie było zmian w kodzie |

## Wnioski

1. **Ruch rośnie trzeci miesiąc z rzędu**: 75 → 170 kliknięć w 28 dni, a w ostatnim pełnym tygodniu poprawiła się też średnia pozycja. Wzrost dają głównie strony produktowe EN i strony główne tłumaczeń.
2. **Indeksowanie się ustabilizowało** (135 → 138). Google indeksuje nowe i zgłoszone strony, a usuwa stare, dawno nieskanowane. Wszystkie strony produktowe EN są zindeksowane.
3. **Niezindeksowane tłumaczenia artykułów nie warto teraz ruszać.** Prawie żadna z nich nie ma wyświetleń, więc noindex lub usunięcie z sitemap niczego nie zmieni w ruchu. Decyzja z 17.11 o zostawieniu tłumaczeń pozostaje aktualna.
4. **Duplikaty KO to konkretny błąd treści** do poprawy w kodzie.
5. **Brak linków zewnętrznych pozostaje głównym ograniczeniem** dla `/white-noise-app` (pozycja 28–38) i `/tinnitus-sounds-app` (30). Te strony nie ruszają się mimo poprawek treści.

## Do zrobienia

**W kodzie tej strony:**
1. Przepisać koreańskie strony nature, white i tinnitus tak, żeby każda miała własny H1 i treść odpowiadającą produktowi (wzorem stron EN). Potem zgłosić je w GSC.
2. Linki wewnętrzne do `/blog/sounds-for-tinnitus-relief` (z `/tinnitus-sounds-app`) oraz do `/pink-noise-app` i `/rain-sounds-app` (z artykułów o kolorach szumu i deszczu).
3. Później: polskie strony brown i nature (68% wspólnego tekstu).

**Poza kodem tej strony:**
4. Na calmacolor.app, sereo.cc i pay-clear.com linki do konkretnych stron produktowych z opisowym tekstem, np. „white noise app” → `/white-noise-app`, „tinnitus sounds app” → `/tinnitus-sounds-app`.
5. Wpisy w katalogach i porównaniach aplikacji (AlternativeTo, Product Hunt).
6. Ponownie zgłosić w GSC `/blog/best-free-white-noise-app` i `/es/blog/binaural-beats-for-sleep-and-focus`.

## Wykonane 26.11 (punkty 1 i 2)

**Koreańskie strony produktowe.** Przepisane wszystkie cztery strony: brown, white, nature i tinnitus. Brown też, bo zawierała ten sam tekst o białym szumie.
- Każda strona ma teraz własny tytuł meta, H1, wstęp, karty funkcji, linki do artykułów i FAQ odpowiadające angielskiemu odpowiednikowi.
- Wspólny tekst między parami stron spadł z 60–92% do 13–21%, czyli do poziomu stron EN.
- FAQ w HTML i w JSON-LD pochodzi z jednej tablicy, więc obie wersje są zgodne.
- Linki do artykułów prowadzą teraz do `/ko/blog/...`. Wcześniej strony KO (i nadal FR) linkowały do wersji angielskich.

**Linki wewnętrzne w treści (EN).**
- `/tinnitus-sounds-app`: we wstępie linki do artykułu o szumach usznych oraz do stron white, pink i brown.
- `/blog/brown-noise-vs-white-noise-vs-pink-noise`: zdanie z linkiem do artykułu o szumach usznych.
- `/blog/rain-sounds-vs-white-noise`: „pink noise” prowadzi do `/pink-noise-app`.
- `/nature-sounds-app`: „steady rain” prowadzi do `/rain-sounds-app`.

Sprawdzenie: lint, `npm run build`, `seo:audit` (258 URL-i, 0 problemów) i `seo:verify` przeszły.

**Po publikacji:** zgłosić w GSC indeksację `/ko/white-noise-app`, `/ko/nature-sounds-app`, `/ko/tinnitus-sounds-app` i `/ko/brown-noise-app`.

**Linki wewnętrzne w tłumaczeniach (naprawione 26.11).** Problem nie dotyczył tylko FR, ale wszystkich 7 języków. Według sprawdzenia produkcji z 26.11:
- ok. 15 adresów w każdym języku prowadziło do wersji angielskich (`/` i `/blog/...`),
- w FR, ES, DE i PT-BR po 6 adresów miało poprawny prefiks, ale angielski slug, który przekierowuje na przetłumaczony.

Źródła i poprawki:
- **Ścieżka tematyczna w artykułach** (`app/[locale]/blog/_components/article-page.tsx`) nie lokalizowała adresów. Teraz używa tej samej funkcji `getLocalizedHref` co reszta komponentu.
- **Strony produktowe i `bio`** miały wpisane na sztywno `href="/"` oraz `/blog/...` bez prefiksu albo z angielskim slugiem. Poprawionych 153 linków w 64 plikach: prefiks języka i slug według `pathnamesMapping` z `app/utils/seo.ts`. Pliki, które używają `Link` z next-intl, nie były ruszane, bo on sam lokalizuje adresy. `/rain-sounds-app` i `/pink-noise-app` istnieją tylko po angielsku, więc linki do nich zostały bez zmian.

Po zmianach sprawdzenie lokalnej wersji wszystkich 258 adresów z sitemap pokazało 0 linków do złego języka, 0 przekierowań i 0 błędów.

Kolejny pomiar: druga połowa grudnia, tą samą metodą (komendy w [przeglądzie z 17.11](CALMA_SEO_przeglad_2026-11-17.md#jak-powtórzyć-pomiar)), z porównaniem dwóch okresów po 28 dni.
