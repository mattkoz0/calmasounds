# 13 · Wydajność

Lighthouse 12.2.1 w Chrome 2.01.2027, pojedynczy przebieg na konfigurację, 18 prób, 16 zakończonych pomiarem. Symulacja laboratoryjna z tej maszyny, możliwe równoległe obciążenie. PSI bez klucza HTTP 429, CrUX 403. W app/[locale]/layout.tsx jest SpeedInsights, brak danych panelu. Brak terenowego INP, LCP i CLS p75. Nie można orzec zaliczenia CWV.

|Strona końcowa|Mobile pkt|LCP ms|TBT ms|Desktop pkt|LCP ms|
|---|---:|---:|---:|---:|---:|
|/ EN|97|2565|18|100|668|
|/pl/sleep-sounds-app|99|2247|27|100|540|
|/pl/blog|96|2701|62|100|668|
|/pl/blog/najlepsze-dzwieki-do-snu|98|2430|25|100|595|
|/pl/calma-vs-calm|98|2381|17|100|533|
|/pink-noise-app EN|96|2763|32|100|624|
|/pl bez przekierowania|97|2594|21|100|703|

Polskie ustawienia Chrome kierowały domyślnie na PL. Dwie próby pink zakończyły się 404, dlatego dla pink i / powtórzono test z en-US. Dla / przez przekierowanie na PL mobile uzyskał 95 i LCP 2869 ms. Różnicy między przebiegami nie przypisywać samemu 307. lab_results.csv zawiera też FCP, TTFB (server-response-time głównego dokumentu), transfer w KiB, typy zasobów i liczbę żądań. CLS = 0 we wszystkich udanych pomiarach. Na mobile JS ok. 176–177 KiB, fonty 52–68 KiB, 30–43 żądania. W próbie bez interakcji brak zewnętrznych hostów w logu żądań. Po akceptacji analityki powtórzyć test.

**Kolejność działań.** Naprawić 404 językowe i uszkodzone media przed optymalizacją czasu. W page-en.tsx:329–334 i analogicznych home video preload metadata nie wyklucza transferu demo.mp4 (459 KiB na /pl mobile). Przetestować poster oraz preload none do interakcji, sprawdzić LCP, odtworzenia i kliknięcia sklepowe przy stałym języku. blog/_components/audio-player.tsx:75 ma preload none, próba pink EN bez kliknięcia przesłała 0 KiB mediów. Zachować to zachowanie. Nie preloadować wszystkich zrzutów. Zweryfikować sizes i lazy loading poniżej pierwszego ekranu. Nie dodawać preload przed identyfikacją zasobu LCP w konkretnym widoku.

258/258 dokumentów miało x-vercel-cache MISS i private no-cache no-store. Obserwacja odpowiada dynamicznemu podawaniu HTML. Nie rozstrzyga o metodzie kompilacji poszczególnych tras. Przy niskich czasach odpowiedzi w próbie nie ma uzasadnienia do pilnej zmiany cache. Próba render_sample nie wykazała pageerror, ograniczenia opisuje 08. Reprodukcja w PowerShell przez lab.ps1 oraz lab-en.ps1 z parametrem OutputRoot zgodnym z AUDIT_PRIVATE, następnie python lab.py. Wymaga narzędzia lighthouse.cmd w npm cache lub PATH.
