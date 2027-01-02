# Brak frazy w tekście a brak odpowiedzi

Najlepszy kandydat to wyjaśnienie działania offline. Na /sleep-sounds-app jest obietnica odsłuchu bez sieci, lecz nie ma pełnego wyjaśnienia, co jest zainstalowane lokalnie i do czego nadal trzeba internetu. Pytanie „how do sleep sound apps work offline?” uzyskało na tym adresie 79 wyświetleń, 0 kliknięć i pozycję 5,99. W całej domenie 85/0 i 6,21. Dodać krótkie wyjaśnienie i link do testu offline. Nie powielać długiego FAQ na obu stronach.

## Jak odczytać wyniki

Historia 4113 par query × page. 4094 z treścią (cztery starsze ścieżki po przekierowaniu do tłumaczenia), 19 par z plikami graficznymi bez dokumentu HTML. Okno 28 dni obejmuje 2062 pary. Zapisane pola w fields.json. match.py wydziela main, usuwa nawigację, stopki, elementy ukryte atrybutem i skrypty, osobno mierzy title, description, H1–3, pierwszy akapit, tekst główny z nagłówkami i FAQ, sekcje pytań, alt, kotwice i JSON-LD. FAQ po oznaczeniu sekcji, nie zawsze wykryje nagłówek. Body zawiera powtórzone bloki w main, alt i schema nie zastępują odpowiedzi. Porównanie SSR i renderu na próbie w 07, ukrycia przez CSS i wszystkie odmiany gramatyczne nie zostały wyeliminowane. Weryfikacja kodu w page-en.tsx i sound-landing.tsx, aktualne limity z 14A.

Exact to liczba podciągów bez rozróżnienia wielkości liter, normalized po NFKC, casefold, ujednoliceniu spacji, interpunkcji i whitenoise. Token to część unikalnych słów, important i pola pomijają słowa funkcyjne, bez wymogu kolejności. Semantic to przybliżenie słownikowe po zrównaniu m.in. sleep/sleeping, mixer/mixing i wariantów DE, PL, FR, ES, PT. Dla CJK mierzone znaki, niższa pewność. Wskaźnik nie rozumie negacji, stopnia darmowości ani twierdzeń medycznych. Target jest kandydatem z reguł tematycznych, decyzje w tabeli redakcyjnej mają pierwszeństwo.

|Klasa|Znaczenie i test|
|---|---|
|A|Brak frazy i prawdopodobna luka w odpowiedzi. Offline sprawdzone ręcznie. Niskie pokrycie może oznaczać samą odmianę.|
|B|Brak frazy, odpowiedź zasadniczo jest, zwykle ≥80% po synonimach. Rain sound app 128/0 na /rain-sounds-app jest już naturalnie w liczbie mnogiej.|
|C|Sygnał tylko w metadanych lub polu drugorzędnym. DE braunes rauschen app kostenlos 12/0, obecne Title już komunikuje kostenlos.|
|D|Fraza obecna, słabsze pokrycie nagłówków i pojedyncza wzmianka. Sprawdzić jakość, nie zagęszczać frazy.|
|E|Mocna obecność np. nature sounds app 450/1 na docelowym URL, rozwinąć demonstrację.|
|F|Kandydat do zmiany głównego celu, np. white noise app free no ads prowadzi do sleep. Kierować do white noise z objaśnieniem reklam.|
|G|Poza ofertą lub za mało kontekstu np. android, market, relax rain app. Nie obiecywać dostępu do innej aplikacji.|

W plikach query_page_performance i matches28 pozostają oceny automatyczne oraz wybrane korekty okresu bieżącego. zero_mention_keywords obejmuje reprezentatywny URL zapytania bez znormalizowanej frazy. Wszystkie pary są w matches28. [Ręcznie wybrane działania](reviewed_gaps.csv) ograniczają liczbę testów, w tym świadome pozostawienie poprawnych form. Szczególnie chronić „free sleep sounds app no subscription” (5/91 na sleep i 2/4 na home), mimo braku dosłownego szyku. Nie tworzyć osobnej strony tylko dla tego wariantu.
## Kontrola klasyfikacji

W matches28 po regułach i wyłączeniach A 622, B 1211, C 8, D 7, E 151, F 28, G 35. Dwanaście par łączy ≥50 wyświetleń z brakiem frazy znormalizowanej. Większość to warianty już obsługiwane, w tym dwie kolejności niemieckiego porównania szumów. Nie interpretować 622 jako liczby potrzebnych tekstów. Wybrane przykłady w reviewed_zero wiążą URL zaobserwowany (page) i proponowany (url). Przy bezpłatnej aplikacji bez reklam należy uczciwie wskazać, że Calma wymaga PRO dla stałego usunięcia reklam.
