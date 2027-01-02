# Co można, a czego nie można policzyć

**Wpływ całego programu na instalacje i przychód pozostaje nieustalony.** Poniżej test wrażliwości 13 odrębnych jawnych zapytań z top_ctr, bez ekstrapolacji na anonimowe frazy. Przyjmuję stałą liczbę wyświetleń, miesiąc 30 dni i skalowanie 30/28. Konserwatywnie realizuje się 25% luki 11,38 kliknięć, bazowo 70%. Optymistycznie zamiast luki CTR każda z tych fraz awansuje o koszyk, dając modelowo 35,98 kliknięć przed przeliczeniem. To silna hipoteza, zależna od niewielkiej próby 4–5. Możliwy jest także brak efektu lub spadek.

|Wariant|Klik.|Sesje|Wyjścia|Instalacje|Pierwszy odsłuch|Aktywni D7|PRO|USD modelowe|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|Conservative|3,05|2,44|0,12|0,018|0,009|0,001|<0,001|<0,01|
|Base|8,53|7,68|0,92|0,230|0,150|0,030|0,002|0,02|
|Optimistic|38,54|36,62|7,32|2,563|2,051|0,615|0,062|0,64|

Każdy wiersz to hipotetyczna wartość oczekiwana dla jednej miesięcznej kohorty. W szczególności ułamkowy zakup oznacza, że w typowym małym miesiącu prawdopodobne jest zero. D7 liczone od aktywowanych, nie jest to DAU. Nie odnawiać zakupu PRO w kolejnych miesiącach.

|Wyłącznie założenia|Ostrożny|Bazowy|Optymistyczny|
|---|---:|---:|---:|
|Sesje na klik|80%|90%|95%|
|Sesja z wyjściem|5%|12%|20%|
|Instalacja po wyjściu|15%|25%|35%|
|Pierwszy odsłuch po instalacji|50%|65%|80%|
|Aktywny D7 / aktywowany|10%|20%|30%|
|Jednorazowy zakup / aktywowany|0,5%|1,5%|3%|

Przykładowa wartość USD = zakupy × 10 USD + pozostali aktywowani × 0,01 USD za pierwszy miesiąc reklam. To umowne jednostki scenariusza, bez deklaracji ceny, podatków, prowizji lub LTV. Dla kontroli skali GA4 Android raportuje 34,78 USD zakupów i 3 zdarzenia in_app_purchase, a GA4 łącznie ok. 4,40 USD reklam / 391 aktywnych. Dane całej aplikacji nie mierzą nowych kohort SEO. Przy zerowej monetyzacji model daje 0 USD, przy dwa razy większej wartości obu stawek wynik podwaja się. Rzeczywiste stawki, CVR i retencję należy zastąpić pomiarami z 18.

**Większa dźwignia do sprawdzenia.** 444 × 30/28 × 0,90 ≈ 428 hipotetycznych sesji. Przy 25% instalacji po przejściu, podniesienie udziału sesji z wyjściem o 1 pp dałoby ok. 1,07 dodatkowej instalacji miesięcznie, o 3 pp ok. 3,21. Przy 15–35% instalacji ten drugi wynik waha się od 1,93 do 4,50. To odrębna symulacja na już istniejącym ruchu, bez dodawania do tabeli. Dane Play 146/467 są inną populacją. Pomiar obecnego odsetka przejść jest pilniejszy od budowania prognozy przychodu.
