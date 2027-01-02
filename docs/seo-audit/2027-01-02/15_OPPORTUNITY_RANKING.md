# Co warto testować

Najwyższy wynik 80,31 ma sleep sounds app. Rozdzielić adresy, mierzyć łącznie, zachować skuteczne elementy sleep. Kolejno how do sleep sound apps work offline? 77,54, free sleep sounds app no subscription 77,25, braunes rauschen app 75,49, nature sounds app 74,75, rain sound app 73,53. Ruch na stronę cenową może pochodzić od osób unikających płatności. Samo zainteresowanie modelem płatności nie przesądza o zakupie.

## Metoda

Dla jawnego zapytania 28 dni przypisano stronę z największą ekspozycją pary. Zasadniczy model rank.py używa 13 wag sumujących się do 100. Zmienne od 0 do 1. Uzyskany wynik służy do porządkowania hipotez. Nie jest przewidywanym CVR.

|Składowa|Waga|Skala|
|---|---:|---|
|Widoczność|10|min(ln(1+I)/6, 1)|
|Pozycja|9|4–10 = 1, powyżej 10 do 20 = 0,8, poniżej 4 = 0,45, dalej 0,25|
|CTR|9|min(luka/2, 1)|
|Trend|6|0,5 + 0,5 × ΔI/(I + poprzednie I + 15)|
|Intencja|7|konkurencja 0,45, pytania 0,65, funkcja/aplikacja/zakup 1, inne 0,4|
|Dopasowanie|10|zgodność domenowa 1, brak sygnału 0,55, ryzyko nieadekwatności m.in. medycznej 0,35|
|Instalacja|14|app 1, cecha 0,75, inne 0,22|
|PRO|9|płatność 1, cecha 0,65, free 0,22, reszta 0,38|
|Luka|7|A 1, B 0,32, C 0,85, D 0,8, E 0,1, F 0,7|
|Łatwość|5|A/F 0,4 (M), pozostałe 0,85 (S)|
|Konkurencja|4|1 minus trudność. Proxy z pozycji >20 = 0,85, porównania 0,75, reszta 0,55. Zależne od pozycji, bez płatnego KD. Ocenę ręczną SERP traktować nadrzędnie.|
|Ryzyko|5|1 minus ryzyko. Dwa adresy po ≥10 wyśw. = 0,8, inne 0,2|
|Pewność|5|0,65 × min(I/100,1) + 0,20 za poprzednią widoczność + 0,15 za kliknięcie|

Business Value osobno = 40 × fit + 40 × install + 20 × pro. Confidence to 100 × pewność próby wyszukiwania. Effort i risk w tabeli dotyczą testu frazy, rzeczywiste prace i ryzyka opisuje backlog. Brak danych zakupowych na poziomie frazy. Przy przejściu na 75% wyniku i 25% Business Value pozostaje 9/10 liderów. Analogicznie po nadaniu 25% widoczności pozostaje 9/10. Ranking nie rozstrzyga wyboru wdrożenia przy różnicach ułamków punktu.

## Arkusze prywatne

- keyword_opportunities daje 1707 kandydatów po wyłączeniach. top50 i top_urls (20 różnych URL-i wg najlepszego sygnału) z progiem 15 wyśw. top_install 10 z flagą aplikacji i pełnym dopasowaniem. top_pro pięć z app, ceną i ≥3 wyśw., w tym free/no ads oznacza ryzyko rozminięcia oczekiwań.
- top_ctr 13 zapytań z mierzalną dodatnią luką, ≥50 wyśw., pozycja do 20. reviewed_zero to 10 wybranych działań z metrykami dominującego URL, zero_mention_keywords to dłuższa lista do sprawdzenia. Przed decyzją obejrzeć wszystkie adresy w matches28. top_links pierwsze 20 wg priorytetu i kliknięć źródła, pełne 48 w CSV.
- 25 hipotez content_gap, brak podstaw do rekomendowania teraz osobnego nowego landingu. Najpierw test oceanu, wiatraka i miksera w już istniejących ścieżkach. Najlepszy nowy format to działający mikser, nie kolejny tekst o miksowaniu.
