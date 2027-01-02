# 11 · Lokalizacja

34 URL-e EN i po 32 dla PL, DE, ES, FR, JA, KO, PT-BR. Języki i alternates zgadzają się technicznie. Brak identycznych title, description i H1 w mapie. Zlokalizowano końcowy slug sześciu artykułów w PL, DE, ES, FR i PT-BR. JA i KO zachowują angielskie ścieżki. Nie ma podstaw do masowej migracji slugów. Wartość lokalizacji rozliczać przez wyniki stron i sklepów, nie przez samą liczbę tłumaczeń.

**Największa luka to niespójny język przy decyzji o instalacji.** Na 77 stronach (11 artykułów × 7 lokalizacji) w main występuje „Explore sleep soundscapes with Calma” i dalszy tekst EN. Wymusić komplet wartości w blog/_components/article-page.tsx:183 i testować je po renderze. Pole en_blocks wskazuje pokrycie identycznymi blokami >35 znaków. Na wszystkich 63 nieangielskich stronach z wykrytym wzorcem screenshots/N_en.png występują pliki EN. Podmieniać najpierw tam, gdzie ruch przekłada się na wejścia do sklepu. Ręczna weryfikacja treści grafik pozostaje do wykonania.

- PL wymaga pilnej redakcji. /pl/brown-noise-app i /pl/nature-sounds-app mają Jaccarda 0,874 dla zbiorów 10-znakowych fragmentów main, różne H1 i tę samą sekcję „Aplikacja z białym szumem” oraz identyczny opis. Sprawdzić page-pl.tsx w brown-noise-app:100, nature-sounds-app:66 (także schema:49), tinnitus-sounds-app:98. Zastąpić powielony materiał przykładem użycia odpowiedniego dźwięku. „Pięknie prosta” brzmi jak kalka. Preferować „Połącz deszcz z szumem liści i ustaw głośność każdego dźwięku osobno”.
- DE „Schlaf-App” jest szerokie. Uściślić „Schlafgeräusche offline” tam, gdzie intencją jest odsłuch. ES „maravillosamente simple”, FR „élégante” i PT-BR „lindamente simples” na stronach sleep zajmują miejsce na konkretną cechę. Testować odpowiednio „sonidos para dormir sin conexión”, „sons pour dormir hors connexion”, „sons para dormir offline”.
- JA i KO mają autentyczny tekst w lokalnym piśmie, np. 睡眠音アプリ oraz 수면 유도 소리 앱. Wszystkie sześć dokumentów poniżej 900 znaków należy do tych języków. Sprawdzać instrukcję, przykład miksu, tryb offline i CTA zamiast narzucać angielski limit słów.

Ocena jakości językowej jest próbkowa. Hipotezy wyrażeń wymagają walidacji GSC. Dane rynkowe analizować oddzielnie od kosztu zmian. Wspólny komponent CTA naprawia siedem rynków jednocześnie, indywidualne grafiki i nowe artykuły mają koszt per locale.

**CTA na home.** Wszystkie osiem wersji mają lokalne atrybuty alt dla obu znaczków sklepowych (np. „Pobierz z Google Play”, „Im App Store laden”, „Google Playで手に入れよう”), przy współdzielonych plikach graficznych. Pole cta w inventory obejmuje tekst węzła, więc link zawierający sam obraz może dać puste pole pomimo obecności alt. Do kontroli obecności odsyłaczy używać stores i sprawdzać adres, dostępność oraz tekst alternatywny.
## Kolejność inwestycji

GSC WEB 4–31 XII według języka strony, łączna inspekcja 02.01. Pozycja i CTR z rekordów page. Ranking to kolejność pracy redakcyjnej z uwzględnieniem kosztu ponownego użycia komponentu i sygnału z aplikacji. Błędy PL i wspólny CTA można naprawić od razu.

|Kolejność|Klik./wyśw.|CTR|Poz.|PASS|Działanie|
|---|---:|---:|---:|---:|---|
|1 EN|312/21970|1,42%|13,04|33/34|sleep, rain, mikser, Free/PRO|
|2 DE|38/2925|1,30%|7,51|21/32|porównanie i brown po ponownej indeksacji|
|3 FR|28/1341|2,09%|8,91|19/32|wspólny CTA i lokalne przykłady|
|4 PT-BR|21/831|2,53%|6,44|13/32|sprawdzić odrzucone focus i relaxing, unikalność i linki|
|5 JA|17/598|2,84%|8,00|17/32|grafiki i stabilne kody CTA|
|6 ES|12/1527|0,79%|8,83|23/32|intencja study, lokalny opis|
|7 PL|12/361|3,32%|6,78|17/32|naprawić brown, nature i zdjęcia przed ekspansją|
|8 KO|4/162|2,47%|7,65|23/32|utrzymać tłumaczenia bez nowych szablonów|

Kraje według kliknięć i wyświetleń GSC, przy remisie według wyświetleń. USA 178/13059, DE 36/2901, FR 21/1049, UK 19/1715, BR 19/1136, IN 17/651, JP 17/607, CA 16/936, PL 13/385, ES 12/930, AU 10/603. Do testów przychodowych najpierw USA i Niemcy, następnie Kanada jako tańsze rozszerzenie EN. GA4 aplikacji ze wszystkich kanałów 3–30 XII wykazało w USA 192 aktywnych i 24,55 USD, DE 18 i 12,89 USD, CA 29 i 0,93 USD, PL 14 i 0,034 USD, FR 4 i 0,017 USD, BR 6 i 0,027 USD, JP 4 i 0,003 USD. Nieliczne transakcje mogą odwrócić kolejność, zwłaszcza w DE. Nie dzielić tych przychodów przez kliknięcia GSC. Dane w arkuszach international_performance, segments i mobile_country.
