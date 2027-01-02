# Ruch prawie się podwoił na dotychczasowych stronach

WEB, dni pełne. TOP oznacza liczbę jawnych zapytań o średniej pozycji do wskazanego progu, kumulacyjnie. CTR to suma kliknięć podzielona przez sumę wyświetleń, pozycja ważona wyświetleniami. Aktywność = zwrócony URL z wyświetleniem. Kolumna jawne podaje kliknięcia i wyświetlenia.

|Okno 2026|Klik.|Wyśw.|CTR|Poz.|URL|Fraz|TOP 3/5/10/20/50|Jawne|
|---|---:|---:|---:|---:|---:|---:|---|---|
|25–31 XII|155|9892|1,57%|10,61|116|894|84/135/336/518/833|33 / 3666|
|4–31 XII|444|29046|1,53%|11,60|145|1724|186/314/692/1061/1588|87 / 11349|
|6 XI–3 XII|223|14894|1,50%|16,01|165|1159|112/165/328/596/1057|46 / 7231|
|3 X–31 XII|781|53601|1,46%|14,57|204|2449|281/439/900/1363/2215|148 / 23836|
|5 VII–2 X|100|20151|0,50%|30,62|209|1470|33/46/90/210/834|4 / 11463|
|5 VII–31 XII|881|73752|1,19%|18,95|244|3066|298/463/920/1404/2462|152 / 35299|
|15 III–31 XII|904|93183|0,97%|20,09|265|3482|300/463/923/1462/2725|156 / 49960|

**28 vs 28**. Kliknięcia +99,1%, wyświetlenia +95,0%, pozycja lepsza o 4,41, CTR +0,03 pp. Jawne 19,6% kliknięć i 39,1% wyświetleń. Brak 357 kliknięć i 17 697 wyświetleń w wymiarze query. Nie można rozdzielić wkładu anonimizacji i innych ograniczeń. 90 vs 90 to +681% kliknięć z małej bazy i +166% wyświetleń.

- 128 wspólnych adresów dało +206 kliknięć, 17 nowych w danych +15, 37 zanikających 0 utraconych kliknięć. 93% przyrostu pochodzi z dotychczasowej grupy. Nowa widoczność może oznaczać powrót lub zmianę sluga. /sleep-sounds-app 53 → 128, rain 5 → 39, nature 22 → 36. Nie ma podstaw do kopiowania landingów na kolejne dziesiątki dźwięków.
- Rodziny URL, poprzednie → obecne kliknięcia i obecne wyświetlenia. Produkt 179 → 369 / 18 607. Home 22 → 52 / 1311. Blog 22 → 23 / 9634. Dwa porównania marek 0 → 0 / 158. Pozostałe użytkowe 0 / 5. Grupowanie po stronie daje inne wyświetlenia niż agregacja właściwości z powodu wielu wyników na SERP.
- Mobile 174 → 361 / 19 081, CTR 1,89%, poz. 9,14. Desktop 42 → 67 / 9537, 0,70%, 16,75. Tablet 7 → 16 / 428. Priorytet dla telefonu, przy interpretacji CTR kontrolować pozycję.

## Indeksowanie

258 adresów mapy dostępnych przez bezpośredni crawl bez negocjacji języka. Z pełnego zrzutu 02.01 Google zna 243, w tym 166 PASS (64,3%), 76 zeskanowanych poza indeksem, 1 wykryty poza indeksem, 15 nieznanych. 141 dokładnych URL-i z mapy ma wyświetlenia w 28 dniach, 57 kliknięcia tj. co najmniej jedno kliknięcie na każdym z 57 URL-i. Pozostałe cztery rekordy to dwa fragmenty home, /support i stary slug DE. 10 adresów miało wyświetlenia mimo późniejszego NEUTRAL. Odmienny czas pomiaru wyjaśnia możliwość takich różnic. Zapis inspection_join zawiera obie perspektywy. Ponowny odczyt /es w czasie audytu pokazał już PASS. Nie uśredniać zrzutów.

## Wdrożenia

GitHub Production deployments i git log, czas UTC. 26 XI 6937d88 zawiera lokalizację linków i zmiany KO. W sześciu dniach poprzedzających vs sześciu od dnia wdrożenia 54/3297 → 70/4298. 6 XII 91d1e38 i 1a04701, tytuły i linki do sleep, 80/4706 → 84/5367. 26 XII f0837e4, soft 404, linki, llms.txt, IndexNow, 77/6276 → 141/8768. Daty GSC nie pokrywają się godzinowo z UTC, krótkie okna obejmują święta i zmiany popytu. Brak grupy kontrolnej i dat ponownego crawlu dla każdej zmiany. 2 I 4e4ff0d z limitami Free i tytułami DE poza okresem. Nie przypisuję zmian pojedynczym wdrożeniom.

Pliki prywatne trends, segments, dates, deploys, inspection_join, query_change28/90 i page_change28/90.
