# Wzrost obejmuje zapytania o aplikację

Na 3482 jawne frazy historii zbudowano flagi wielokrotne. Ostatnie 28 dni względem poprzednich obejmuje 1058 nowych, 493 niewidocznych ponownie, 311 rosnących (306 nonbrand), 250 malejących i 105 stabilnych wg wyświetleń. Największe zmiany to sleep sounds app +334, nature sounds app +258, free sleep sounds app +198, what is white noise −167, pink noise vs. white noise −60. Brak wiersza w API nie dowodzi utraty rankingu.

|Segment|Fraz|Klik./wyśw. 28 dni|Interpretacja|
|---|---:|---:|---|
|app|573|53/6118|wcześniej 26/2484. Rosną także frazy bliskie instalacji|
|app i free|226|32/2217|wcześniej 18/918. Podać limity przed CTA|
|app i brak abonamentu|8|7/115|wcześniej 3/76. Duży udział jednej frazy|
|app i offline|2|0/96|pokazać działanie po instalacji|
|app i dźwięk|284|13/2961|wcześniej 5/1201|
|app i platforma|54|11/298|etykiety sklepów iOS i Android|
|app i konkurent|10|0/38|bez kolejnych porównań teraz|
|pytanie i app|44|0/279|pokazać czynność|
|pytanie i offline|2|0/86|instrukcja, nie obietnica|
|pytanie i porównanie|93|0/274|odsłuch A/B|
|4+ i komercyjne|373|33/3521|0,94%|
|app lub zakup na 4–20|348|36/4701|zbiór do testów|
|≥50 wyśw. bez kliknięć|17|0/1503|odfiltrować niskie pozycje|

Frazy 4+, 5+, 6+, 8+, 10+ słów mają kolejno 41/7116, 21/3829, 12/2037, 0/344 i 0/110. Zbiory zagnieżdżone. Długość sama nie wskazuje wartości. Brand prawdopodobny 2/51, samo calma bez mocnego kontekstu lub inne niepewne użycia 0/51, pozostałe 85/11 247, w tym mobile 66/5611. Segmentacja może pomylić nazwy i pospolite słowa.

NFKC i casefold, reguły w analysis_gsc.py i regex.csv dla ośmiu języków. Filtry lokalne Python, nie wklejać Unicode \w bezpośrednio do GSC. Przykład RE2 dla wyszukiwania offline `(?i)(offline|without wi[ -]?fi|bez internetu|ohne internet|sin internet|hors ligne|sem internet|オフライン|오프라인)`. Dla długości EN `^(\S+\s+){3,}\S+$`. JA i KO rozpoznawane także po fragmentach bez granic wyrazów, zapytania ze znakami CJK wyłączone z progów. Dla języków łacińskich lokalizacja URL jest proxy, kraj nie określa języka.

N-gramy 2–5 zliczane raz na frazę. Historia white noise 779 wariantów / 22 465 wyśw., noise app 133 / 5074, brown noise 249 / 4585. Spacje nie segmentują dobrze JA. 45 klastrów TF-IDF znakowych 3–5 i MiniBatchKMeans z interpretacją intencji przez audytora. Widoczne osobne rodziny klasyfikacji deszczu, koloru do pracy, personalizacji miksu, maskowania dźwięków i pytań o tryb ciemny. Część grup miesza języki, klastry leksykalne nie przesądzają o sensie. Frazy market, zapytania o DiGA i redukcję aktywną wykluczyć z oferty. Long tail nie oznacza AI. Eksporty all_keywords, intent, ngrams, clusters i cluster_summary.
