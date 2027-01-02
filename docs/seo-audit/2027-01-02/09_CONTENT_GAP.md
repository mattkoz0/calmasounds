# Które treści mają prowadzić do instalacji

**Pierwszy test na istniejącym URL.** Na [/sound-mixer-app](https://www.calmasounds.com/sound-mixer-app) już jest odpowiedź o suwakach, limitach i trybie offline, instrukcja w trzech krokach oraz po dwa linki do sklepów. Brakuje możliwości sprawdzenia działania przed instalacją. W wynikach dla „free ambient sound mixer” użytkownik znajdzie narzędzia online. Sam kolejny opis funkcji nie rozwiąże tej różnicy.

## Dowód i skala

[25 intencji, próby wyników i metryki](content_gap.csv) pochodzą z oddzielnych wyszukiwań 02.01.2027 i jawnych zapytań GSC WEB do 31.12.2026. Okno 28 dni obejmuje 04–31.12. Historia z widocznymi wierszami dat rozpoczyna się 15.03.2026. W kolumnie regex_AND znak + łączy grupy wymagane jednocześnie, | oznacza warianty wewnątrz grupy. Filtry badają fragmenty tekstu, więc dają szerszy sygnał tematyczny niż dosłowna fraza (kolumny exact). Przykładowo „bettersleep vs calm” nie przesądza o poszukiwaniu alternatywy. Grupy się przecinają. Zero oznacza brak sygnału w jawnych wierszach, a wolumen rynku jest N/A. Oceny W, Ś, N oznaczają wysoki, średni lub niski poziom dopasowania, intencji instalacji, możliwości sprzedaży PRO lub ryzyka kanibalizacji. To oceny redakcyjne oparte na zgodności funkcji, celu wyszukiwania i alternatywnych URL-ach. Priorytet instalacyjny mają pytania o aplikację, PRO te o płatność lub funkcje dodatkowe. Konkurencję opisuje format wyników w CSV i [analiza SERP](10_COMPETITOR_RESEARCH.md).

| Sygnał w zapytaniach | Wyśw. / kliknięcia 28 dni | Decyzja |
|---|---:|---|
| sleep + app + subscription |106 / 7| Podstrona o płatnościach ma uzasadnić wybór planu. Skrócić wstęp „What is Calma?”, zastąpić „best” porównaniem wersji. Na stronie ogólnej zostawić krótkie wyjaśnienie i link. |
| mix + sleep |104 / 0| Udostępnić dwie warstwy z osobną głośnością i jednym przyciskiem Stop. |
| sleep + offline lub wariant bez sieci |90 / 0| Zastąpić „100% offline” oraz „Zero Data Usage” testem odtwarzania i listą funkcji sieciowych. |
| offline white noise app (dokładnie) |11 / 0| Zachować /white-noise-app. Dodać sprawdzalny przykład pod „Works offline”. |
| nauka + dźwięk |239 / 4| Przenieść CTA blisko próbek i sprawdzić, czy użytkownicy docierają do sklepu. |
| porównania white/brown oraz pink/brown |546 / 0 oraz 333 / 0| Najpierw porównanie odsłuchowe w istniejącym artykule. Konkurencja informacyjna jest silna, związek z PRO słabszy. |

## Kontrola jakości i decyzje redakcyjne

[Kontrola URL po URL](content_quality.csv) obejmuje 298 plików z canonical, w tym 40 użytkowych. W głównej treści HTML pominięto semantyczne nagłówki strony, menu, stopki i aside. Liczby elementów są wskazówkami do recenzji. Zewnętrzny link po odjęciu sklepów, sieci społecznościowych i promowanych aplikacji nie gwarantuje źródła naukowego. Brak audio oznacza brak elementu audio w badanym fragmencie SSR, wciąż możliwy jest odtwarzacz po interakcji. Ocena języka i aktualności wymaga lektury, szczegółowe przykłady poniżej dotyczą EN. Nie oceniano wszystkich tekstów przez native speakerów.

* **Wybór produktu.** Wszystkie 16 lokalizacji dwóch porównań z Calm i BetterSleep ma w treści jeden link Google Play, zero Apple i zero kandydatów na źródło zewnętrzne. Przycisk „Try Calma Free” w app/[locale]/calma-vs-calm/page-en.tsx prowadzi wprost do Play. Obok dodać App Store we wszystkich wariantach obu tras. Zamienić oceny typu „expensive” na kryteria wyboru, dodać datę i odnośniki do ofert. Dwa kryteria ważniejsze od długości tekstu to model płatności i zakres treści mówionych.
* **Treści produktowe.** Tylko 6 z 90 stron sklasyfikowanych jako produkt ma audio w badanym HTML. To white i brown EN/KO oraz rain i pink EN. Wdrożyć współdzielony komponent najpierw tam, gdzie odsłuch rozstrzyga wybór. W /white-noise-brown-noise-pink-noise są opisy kolorów bez odsłuchu, natomiast wpis porównawczy EN ma już cztery audio i tabelę. Strona produktu powinna oferować mieszanie, wpis przełączanie A/B i wyjaśnienie różnicy.
* **Blog.** 62 ze 120 wersji artykułów nie mają bezpośredniego linku Apple w badanym HTML, tyle samo Play. Wszystkie osiem wariantów best-sounds-for-studying zawiera trzy próbki bez bezpośredniego CTA sklepowego. Po odsłuchu zaprosić do stworzenia własnego miksu. Usunąć obietnicę „Focus Superpower” i zastąpić ją neutralnym testem preferencji. Wątki niemowląt, ADHD i szumów usznych wymagają weryfikacji źródeł i bezpiecznego języka przed dalszą promocją. Sekcję innych produktów MiTySoft trzymać za ścieżką do Calmy.
* **Rozwój.** /nature-sounds-app obejmuje ocean i las. Spośród nowych stron najpierw sprawdzić ocean (9 wyświetleń grupy z app, 3 dokładne, zero kliknięć). Uruchomić najpierw Distant Ocean jako sekcję z osobnym pomiarem. Nowy URL rozważyć dopiero przy powtarzalnej widoczności samodzielnych fraz, użyciu próbki i przejściach do sklepu. Dla lasu, kominka, wiatraka i burzy niewiele dowodów na osobną stronę. Dodać opcje w istniejących miksach. Generator binauralny wymaga rzeczywistego narzędzia i zgodności z zakresem PRO. Wstrzymać.

## Treści do testu w EN-US

W app/[locale]/<trasa>/page-en.tsx stosować tekst po potwierdzeniu bieżących limitów aplikacji. Każdy wariant ma jedno zadanie.

| Trasa, miejsce | H2 | Tekst |
|---|---|---|
| sound-mixer-app po instrukcji | Try a two-sound mix | Start with Steady Rain. Bring in Deep Brown Noise a little at a time, then turn the rain down. Like the balance? Save your mix in the Calma app. |
| best-sleep-sounds-app-without-subscription przed FAQ | What can I use for free? | Mix up to three sounds from a library of 55 and save five mixes for free. A one-time PRO purchase unlocks all 193 sounds, six layers and 25 saved mixes. |
| offline-sleep-sounds-app zamiast obietnicy zerowego transferu | Will my mix play in airplane mode? | Try it before you travel. Open Calma, choose a free sound, switch on airplane mode and press play. Purchases and rewarded ads need a connection. |
| white-noise-app po Works offline | Can I play white noise without an account? | Open Calma and choose Pure White Noise. You can listen offline without creating a Calma account. |
| blog/best-sounds-for-studying po próbkach | Which sound fits your study session? | Try the same reading task with rain and then with brown noise. Pick the sound you notice less, or blend the two in Calma. |
| nature-sounds-app po Mix nature sounds your way | Try ocean waves with light rain | Start with Distant Ocean, then add a little Light Rainfall. Both sounds are included in the free app. |

## Architektura i test

[Mapa tematów i URL-i](keyword_url_mapping.csv) ustala główną odpowiedź. Link prowadzi od potrzeby do funkcji i sklepu. Sen → aplikacja → offline albo warunki zakupu. Nauka → przykłady → focus → mikser. Kolory → porównanie → konkretny kolor → mikser. Natura → deszcz lub przykładowy miks. Porównania marek → tabela Free/PRO. Przy zmianie testować jedną ścieżkę naraz na danym URL. Próbki ładować po działaniu użytkownika, zapewnić sterowanie klawiaturą i osobne etykiety, rejestrować start, zmianę drugiej warstwy i przejście do sklepu. Porównać udział sesji organicznych z przejściem do sklepu wśród wszystkich sesji testu i kontroli na tej samej platformie. Samo odtworzenie nie potwierdza instalacji.

Odtworzenie po crawlu i pobraniu GSC wymaga Python, lxml i polecenia `python content_study.py <katalog_prywatny>`. Ręcznie dobrane źródła w serp_snapshot.json trzeba odświeżać osobno.
