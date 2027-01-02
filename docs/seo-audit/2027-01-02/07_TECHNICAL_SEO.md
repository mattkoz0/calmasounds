# 07 · Stan techniczny produkcji 2.01.2027

**Najpilniejszy problem dotyczy wejść z urządzeń nieanglojęzycznych.** W language_redirects.csv oba publiczne URL-e /pink-noise-app i /rain-sounds-app zwracają 200 dla EN. Dla każdego z pozostałych siedmiu języków nagłówka Accept-Language następuje 307 → /{locale}/… → 404. Łącznie 14/14 nieudanych prób. Lighthouse powtórzył to dla pink w PL na obu urządzeniach. proxy.ts uruchamia next-intl, a app/[locale]/_components/sound-landing.tsx:74,93 odrzuca język inny niż en. Wyłączyć automatyczny dobór locale dla tych tras, zachować dostęp do oryginału, przetestować także cookie, UTM i przycisk zmiany języka. Unikać odsyłania na stronę główną.

## Pokrycie i weryfikacja

Crawl GET, do czterech równoległych połączeń, wejścia z sitemap.xml i rekurencyjnie z a[href]. 32×8 + 2 = 258 różnych adresów zgodnie z app/sitemap.ts. 258/258 HTTP 200 bez przekierowania dla neutralnego klienta, publiczne HTML zawiera H1 i tekst bez JS. Każdy ma jeden H1, unikalne title, description i H1, własny canonical, zgodne z XML alternates, html lang, x-default i wzajemność. Brak noindex na tej liście. 40 dodatkowych stron 200 poza mapą ma noindex (32 follow i 8 nofollow). Brak zaobserwowanych 5xx i pętli. Audyt obejmuje zidentyfikowane ścieżki dokumentów, bez enumeracji wszystkich parametrów, fragmentów i kombinacji srcset. Blog udostępnia listy przez HTML. Nie znaleziono obowiązkowej paginacji.

robots.txt pozwala wszystkim i podaje obie mapy. 138 URL-i z lastmod, 120 bez (dopuszczalne). /sleep-sounds-app ma datę 19.08.2026 przy zmianie page-en.tsx 02.01.2027 w Git. Sprawdzać istotne zmiany osobno dla tłumaczeń, pominąć niepewne daty. Dostęp techniczny i brak noindex są warunkami wstępnymi. Znajomość przez Google i stan indeksu oceniać przez inspekcje, widoczność i kliknięcia przez GSC. Test losowej ścieżki zakończył się rzeczywistym 404. Sześć stron poniżej 900 znaków w main wymaga kontroli treści w danym języku, sam próg nie dowodzi soft 404.

http_probes.csv używa pl-PL bez cookie. http://calmasounds.com przechodzi 308 → 308 → 307 → /pl. Zewnętrznie promować docelowy HTTPS www. Końcowy slash na sleep dodaje 308 przed 307. UTM zachowany, canonical czysty. Domyślne / i /en testować też przy świadomym wyborze EN.

## Zasoby

- **P1** image-sitemap.xml ma HTTP 200 i niepoprawny XML w linii 8 kol. 59. Surowe & w image:title. W app/image-sitemap.xml/route.ts:61,77 usunąć przestarzały title lub zastosować serializację XML. Dodać test parsera przed publikacją. Po lokalnym escapowaniu do analizy mapa odnosi się do 120 stron i pięciu różnych obrazów (og + 4 EN), wszystkie te pliki dostępne. [Wymagania Google](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps).
- next.config.ts deklaruje noindex dla /_next/image. **Żaden z 22 poprawnych wyników dotyczących obrazów** w media_probes.csv (w tym oryginały oraz warianty optymalizatora) nie wykazał tej dyrektywy. Sprawdzić po zmianie CDN. Nawet przy dyrektywie wariant i oryginał mają oddzielne URL-e. Nie zmieniać nagłówka w ciemno.
- PL page-pl.tsx:868,890,912 odwołuje się do brakujących /blog/noise-colors.jpg, rain-sleep.jpg, sleep-mask.jpg (404, optymalizator 400). Dostarczyć właściwe obrazy lub usunąć odwołania. 8 próbek m4a działa (noindex,nofollow nie blokuje odtwarzania), /green_noise.m4a zwraca 404. Naprawić w blog/brown-noise-vs-white-noise-vs-pink-noise/page-en.tsx:177 lub usunąć odtwarzacz. Sprawdzić odtwarzanie po kliknięciu i ładowanie obrazów po przewinięciu.

## Powtarzanie

W tym katalogu Python 3.12 z requests, beautifulsoup4, lxml, networkx, playwright i lokalnym Chrome. Ustawić AUDIT_PRIVATE na nowy prywatny katalog i uruchomić kolejno crawl.py, extra.py, inventory.py, locales.py, render.py, links.py. Skrypty zapisują ponownie odpowiadające im CSV, pracować na kopii. technical_issues.csv podaje obserwacje, jeden problem może dotyczyć wielu stron i wariantów. language_redirects.csv stanowi osobny test negocjacji języka. Niezależne sondy PSI i CrUX są w locales.py.

