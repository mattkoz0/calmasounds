# 14. Od wejścia z wyszukiwarki do przychodu

**Najpilniejsza decyzja**. Odzyskać pomiar strony i zdiagnozować lukę Androida przed oceną zwrotu z SEO. W tym samym oknie 3–28 grudnia 2026 Play wykazał 191 Daily User Installs, GA4 Android 2 first_open oraz 128 użytkowników first_sound_played i 128 onboarding_completed. Instalacja, otwarcie i odtworzenie są różnymi zachowaniami. Rozbieżność uniemożliwia użycie first_open jako wiarygodnego mianownika. Manifest Android 37 i Info.plist 187 domyślnie wyłączają analytics storage. lib/services/analytics_service.dart 12–32 buforuje własne eventy do decyzji o zgodzie. Hipoteza do testu to utrata automatycznego zdarzenia na starcie, także po zmianach wersji. Nie wykazano przyczyny.

## Dostęp i wyniki

Analytics Admin API zwróciło w 525157063 m.in. dwa strumienie WEB, żaden nie odpowiada produkcyjnemu G-DKG7861ZMZ. W odczytanej liście kont brak pasującej właściwości, Windsor udostępnia tylko aplikację i oddzielny Color, który wyłączono z analizy. Nie zidentyfikowano autoryzowanego dostępu do raportów App Store Connect. Potrzebny dostęp Viewer do usługi ze strumieniem G-DKG7861ZMZ lub eksport sesji i zdarzeń oraz eksport Campaigns z ASC. Brak danych o sesjach Organic Search, zaangażowaniu, współczynniku przejścia do sklepów i odesłaniach ChatGPT, Perplexity, Gemini i Copilot. Nie oznacza to zera. Brak obserwowalnych zakupów lub instalacji przypisanych konkretnym zapytaniom.

GA4 Data API 525157063, 3–30.12.2026, 28 dni, wszystkie kanały. USD potwierdzone w Admin API. Dane dotyczą aktywności w okresie, nie kohorty nowych użytkowników.

|System|Aktywni|Nowi|Użytkownicy z listening_session_start|Zapisali miks|Zakupy USD|Reklamy USD|
|---|---:|---:|---:|---:|---:|---:|
|Android|271|2|235|24|34,78|3,21|
|iOS|120|32|105|11|0|1,19|
|Łącznie|391|34|340|35|34,78|4,40|

Łączny totalRevenue przed zaokrągleniem 39,172652 USD. Wartość raportowana przez GA, bez uzgodnienia z rozliczeniami sklepów. Android ma 3 in_app_purchase i 3 pro_purchase_confirmed, iOS 4 pro_purchase_confirmed przy zerowych przychodach zakupowych w GA. Nie sumować zdarzeń. Sprawdzić przywrócenia oraz walidację po stronie sklepu (purchase_service.dart 530–533 przekazuje flagę restored).

|Kraj|Aktywni|Przychód USD|Interpretacja|
|---|---:|---:|---|
|US|192|24,55|21,98 z zakupów, pierwszy rynek do testu|
|CA|29|0,93|można ponownie wykorzystać treść EN|
|DE|18|12,89|12,80 z zakupów, mała próba uzasadnia test, nie ekstrapolację|
|AU|15|0,18|EN|
|PL|14|0,03|lokalny test jakości|
|ES|9|0,05|bez przypisanego zakupu|
|BR|6|0,03|mała próba|
|FR / JP / KR|4 / 4 / 4|0,02 / <0,01 / 0,17|za mało do porównania konwersji|

Play, suma dziennych pól store_performance, 3–26.12 (ostatni dzień eksportu) 467 odwiedzających i 146 pozyskań, 31,3%. Wszystkie wiersze zgrupowane jako Other. Nie deduplikuje osób pomiędzy dniami, nie jest to CVR ruchu SEO. Raport installs obejmuje więcej dni i ma inną definicję.

**Rzeczywisty ślad strony**. firstUserSource=website, medium=referral, campaign=website_download w grudniowym oknie obejmuje 3 aktywnych Android, 0 nowych. Dwa oznaczenia treści pochodzą ze sleep_sounds_app, jedno z rain_sounds_app. Od 04.07 do 30.12 dla źródła website widoczne łącznie 85 listening_session_start (49 rain, 36 sleep), 180 ad_impression z ok. 0,411 USD, bez pro_purchase_confirmed. To dowód docierania niektórych znaczników do aplikacji. Te wartości wskazują stronę kliknięcia, nie potwierdzają wejścia organicznego. Warianty CTA mogą dzielić dane.

## Test produkcji

tracking_check.py i tracking_check.csv. Chrome 390 × 844, 02.01.2027, syntetyczny klik wszystkich pasujących kotwic po hydratacji, zablokowano nawigację i zewnętrzne skrypty, odczytano kolejkę dataLayer i wynikowy href. Brak wysyłki do GA i sklepów. Przy akceptacji tag G-DKG7861ZMZ i zdarzenia na /, /sleep-sounds-app (EN, JA, PL) i /best-sleep-sounds-app-without-subscription. Przy odmowie na EN brak tagu i zdarzeń dla 8 kliknięć, nadal dopisywane są parametry sklepu. Nie potwierdzono odbioru w GA WEB.

- app/[locale]/layout.tsx 124–125 montuje po jednym komponencie śledzenia i loadera. _components/analytics-loader.tsx czeka na localStorage lub zdarzenie zgody, dopiero wtedy włącza analitykę, odmawiając trzech zgód reklamowych. Klik przed inicjalizacją może nie wejść do kolejki.
- _components/conversion-tracking.tsx 31–83 używa delegacji capture i sprząta listener. Hero EN może emitować cta_click i store_click dla jednego kliknięcia, co potwierdza CSV. To dwa różne sygnały, nie dwa wyjścia. link_location rozróżnia atrybut i kontenery, przy braku danych wpada do page. link_text po filtrze ASCII traci lokalne znaki, np. trzy identyczne ct w JA. page_path to bieżąca ścieżka. Parametrów z adresu wejścia utm_source=audit i utm_campaign=example nie przeniesiono w bezpośrednim referrer. Istniejący referrer lub pt/ct pozostaje.
- 5 z 14 testowanych kotwic Apple po zgodzie miało ct ponad limit 30 znaków, np. sleep_sounds_app_download_on_app_store. Kod przycina dopiero przy 60. [Apple Campaigns](https://developer.apple.com/help/app-store-connect/view-app-analytics/manage-campaigns/) podaje też próg 5 na metrykę w zakresie dat. Nie dowodzi to odrzucenia konkretnego kliknięcia. Sprawdzić pt z linkiem generowanym przez ASC.
- download/_components/download-client.tsx 15–88 odczytuje własne UTM, ustawia ct na kampanię, dla urządzeń mobilnych wykonuje assign i próbuje store_redirect z callbackiem i timeoutem 250 ms. Bez gtag następuje natychmiastowe wyjście. To oddzielny tor, nie store_click. Na desktopie ręczny link ponownie podlega logice globalnej. Test automatycznego przekierowania wymaga osobnego przypadku z mobilnym UA.

Prywatne dowody w ~/calma-private-20270102/ (mobile_*.csv, installs_*overview.csv, store_performance_*). Skrypt mobile_metrics.py korzysta z interpretera i modułów ~/.play-reader, bez zmian kont. Daty w ga.date_range i miesiąc pobrania Play zmienić razem przy kolejnym pomiarze.
