# Gdzie zmiana wyniku może przynieść kliknięcia

Własna krzywa 90 dni na query × device. Pozycję ciągłą grupuję do kolejnej górnej granicy (np. 5,64 → 6–10). Dla danego koszyka CTR wygładzony = (kliknięcia + 300 × CTR całej próby)/(wyświetlenia + 300). 300 to parametr regularyzacji wybrany ze względu na małe grupy, bez walidacji predykcyjnej. Osobne przekroje curves według urządzenia, brandu, intencji app, kraju oraz na page × device wg języka i rodziny z 500 pseudoobserwacjami koszyka. Nie krzyżuję wszystkich przekrojów na 148 jawnych kliknięciach. Ocena dla zapytania używa krzywej ogólnej i pozycji 28 dni. Krzywa dla stron używa niezależnego mianownika.

|Pozycja|Klik./wyśw.|Wygładzony CTR|
|---|---:|---:|
|1|9/163|2,35%|
|2|10/170|2,52%|
|3|13/244|2,73%|
|4–5|30/570|3,66%|
|6–10|57/6082|0,92%|
|11–15|10/2345|0,45%|
|16–20|11/3086|0,38%|
|21–30|7/5507|0,15%|
|31–50|1/4211|0,06%|
|51–100|0/1457|0,11%|

Niemonotoniczność przy małych próbach jest ostrzeżeniem. Nie wyciągać wniosków o spadku CTR po awansie. Poza 100 brak sensownej próby. <50 wyśw. oznaczono small, a nawet 100 wyśw. to często oczekiwanie poniżej jednego kliknięcia. Brak danych o wyglądzie każdego SERP i przepisaniu tytułów przez Google. Te same dni biorą udział w estymacji, wyniki służą selekcji testów.

- **Stała pozycja**. expected_clicks = I × CTR koszyka, gap = max(0, expected_clicks − kliknięcia). „sleep sounds app” 387 × 0,922% ≈ 3,57, faktycznie 1, luka 2,57. DE unterschied braunes und weißes rauschen +1,42. Wszystkie 13 niepowtarzających się fraz ≥50 z dodatnią luką do poz. 20 daje 11,38 kliknięcia w 28 dniach. To wybór dodatnich odchyleń, obciążony w górę.
- **Sama zmiana pozycji**. rank_only = I × dodatnia część różnicy CTR sąsiedniego lepszego i obecnego koszyka. Dla sleep sounds app +10,60 przy przejściu do 4–5. Wynik wrażliwy na granice. Dla nature sounds app 15,69 awans o koszyk daje tylko +0,31. Sprawdzać realny rozkład dzienny. Nie dodawać obu scenariuszy ani szans URL do query.
- **Decyzje**. Strona sleep ma 128/6061 i CTR 2,11%, więc testować przede wszystkim Title home i zakres cenowy strony bez abonamentu. DE poradnik 1/1376, poz. 7,80 oraz rain vs white 4/1455, poz. 6,55 mają luki ok. 17 i 15 wg krzywej wszystkich stron, podatnej na różnicę intencji. Pierwszy test to konkretny opis porównania i dwa odsłuchy. DE brown 0/225, poz. 9,04, poczekać na recrawl po 02.01. White noise app 0/219 na poz. 28,47 wymaga wzmocnienia treści i linkowania przed oceną Title. Przy 12 wyświetleniach „free sleep sounds app no ads” wynik 0 nie dowodzi problemu.

[Title, H1, description i kolejność testów](proposed_titles_descriptions.csv). Wdrożyć pojedynczą zmianę na adres, porównać urządzenia i kraje przy zbliżonej pozycji i ocenić również wyjścia do sklepów.
