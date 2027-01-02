# 18. Plan pomiaru od wyszukiwania do wartości kohorty

## Teraz, bez zakupu narzędzi

1. Zweryfikować odczyt właściwości o strumieniu G-DKG7861ZMZ. Uruchomienie web_funnel.py przez ~/.play-reader/venv/Scripts/python.exe kończy się obecnie komunikatem o braku zgodnego strumienia. Po uzyskaniu dostępu skrypt wybiera właściwość po identyfikatorze, filtruje po streamId i kanale Organic Search, rozdziela sesje od zdarzeń i eksportuje prywatnie web_funnel.csv oraz web_ai.csv. To przygotowane zapytania, część raportowa nie została sprawdzona z prawdziwym strumieniem. Zestawić sumy z raportem bez landingPage, sprawdzić progi, (other), (not set), strefę czasową i opóźnienie. Lista domen AI jest konserwatywna. Ruch bez referrera pozostanie nieprzypisany.
2. Uzgodnić ze sklepami przychody, zwroty, ponowne pobrania i datę rozliczenia. Na czystych instalacjach testowych sprawdzić po kolei zgodę, uruchomienie SDK, first_open, onboarding_completed, first_sound_played i listening_session_start. Segmentować po platformie, wersji i regionie, uwzględnić wznowienie po braku sieci. Nie obchodzić decyzji o prywatności. Nie wysyłać ręcznie zastępczego first_open.
3. Dla iOS skonfrontować pro_purchase_confirmed z odtworzeniem uprawnień, zakupami testowymi i płatnymi transakcjami. Sprawdzić również Androida. Deduplicować po identyfikatorze transakcji we własnym bezpiecznym rejestrze, wykluczyć restore i test. Nie przesyłać paragonów do GA.

## Minimalny kontrakt techniczny

- Jedna funkcja budująca link w SSR i kliencie także dla /download. Kod strony np. en_sleep lub pl_rain oraz opcjonalny skrót miejsca. Przy małym ruchu agregować ct do rodziny strony. Użyć pt i formatu z oficjalnego generatora [Apple](https://developer.apple.com/help/app-store-connect/view-app-analytics/manage-campaigns/), np. ct=en_sleep. Pełne położenie CTA pozostaje w statystyce WWW.
- Android zachować website/referral/website_download i stabilny utm_content zamiast tekstu etykiety, zweryfikować w [Play Install Referrer](https://developer.android.com/google/play/installreferrer) oraz firstUserManualAdContent. Jeśli automatyczny odczyt działa, nie wdrażać drugiego SDK. Dla zaakceptowanych sesji rozdzielić kod wejścia i kod kliknięcia. Zewnętrzną kampanię z zatwierdzonej listy zachować odrębnie, nie dodawać UTM między stronami własnej domeny. Nie kopiować arbitralnych parametrów ani danych osobowych.
- Jeden store_click na rzeczywisty klik sklepu, oddzielny store_redirect na automatyczną próbę. cta_click dla diagnostyki miejsc, bez dodawania go do wyjść. Parametry store, link_location, cta_id, page_family, locale oraz page_path. Zarejestrować niskokardynalne wymiary po zatwierdzeniu zmian. Sprawdzić enhanced measurement i zdarzenie click. Dla przejścia bez nowej karty przetestować beacon i krótki fallback bez blokowania użytkownika. Przy braku zgody sklep nadal ma działać.
- Testy odbioru na urządzeniach Android, iPhone, iPad i desktop, z wejściem bezpośrednim, z QR, przez blog i /download. Sprawdzić PL i JA, zgodę i odmowę, nową kartę, szybki klik, powrót w historii i brak JS. Porównać docelowy URL, kolejkę, żądanie collect i DebugView na środowisku testowym. Wersja bez JS musi mieć działający link. Brak podwójnego zdarzenia i brak identyfikatorów osoby w URL. Następnie uzgodnić z raportem sklepu po pojawieniu się wystarczających danych.

## Decyzja o skalowaniu

|Etap|Miara i mianownik|Ograniczenie|
|---|---|---|
|GSC → WWW|kliknięcia WEB i osobno sesje Google organic per landing, rynek i urządzenie|czas, zgoda, agregacja i powroty wykluczają relację 1:1|
|WWW → sklep|sesje Organic Search z co najmniej jednym store_click / sesje Organic Search na stronie wejścia|pokazywać także liczbę kliknięć i oddzielnie redirect. Wspólny zasięg wymaga unii sesji|
|Sklep → pobranie|pozyskania / odwiedzający dla tych samych kampanii Play, analogicznie ASC w jego definicjach|progi prywatności, nieznane źródła i inne okna|
|Aktywacja|unikalni z pierwszym samodzielnym odtworzeniem / obserwowalne pierwsze otwarcia w kohorcie|wstrzymać wskaźnik Android do wyjaśnienia anomalii. Oddzielić autoplay|
|Retencja|powracający słuchacze w D1/D7/D30 / osoby aktywowane z pełnym oknem obserwacji|nie przeliczać pobrań na DAU|
|Monetyzacja|pierwszy płatny PRO po zwrotach i przychód reklamowy do dnia t na użytkownika z tej samej kohorty|jednorazowy zakup, nie MRR. Nie naliczać reklam po PRO|

Porównywać podobne rodziny URL i kraje w tych samych dniach tygodnia, zapisywać datę realnego wdrożenia i zewnętrzne zmiany. Przy teście copy główny wynik to odsetek sesji z wyjściem, zabezpieczenia to aktywacja i retencja. Raportować liczniki, mianowniki i przedział Wilsona. Przy małej próbie łączyć rodziny tematyczne i oznaczać niepewność. Nie wyprowadzać indywidualnych instalacji z zapytań GSC ani cytowań AI z samego ruchu referral.
