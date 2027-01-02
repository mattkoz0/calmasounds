# Realizacja i weryfikacja

[24 zadania z pełnymi kryteriami](implementation_backlog.csv). Priorytety według niezależnych problemów i szans wdrożeniowych, nie według liczby trafień URL. P0 3 (utrata wejść lub blokada wiarygodnego rozliczenia), P1 13, P2 7, P3 1. Osobno technical_issues zawiera 192 obserwacje automatyczne P1 55 i P2 137, w tym 47 stron bez linków również obecnych w 58 bez kontekstu. Testy negocjacji języka w osobnym language_redirects. Nie sumować różnych poziomów. Pole parallel grupuje wspólny obszar pracy, różne litery mogą iść równolegle przy spełnionych zależnościach. „18” przy A04 oznacza raport pomiarowy. Ścieżki bez prefiksu zwykle względem app/[locale], pliki aplikacji w repo calma wg 14A. S lokalny tekst lub test, M komponent albo kilka tras, L wiele warstw lub platform.

|Fala|Zadania|Warunek przejścia|
|---|---|---|
|0|A01–06 język, web, aplikacja, kampanie, XML i media|Równoległe ścieżki. Test macierzy języków, parser i GET niezależnie od dostępu Analytics.|
|1|A07–09 porównania, home, koszty|Weryfikacja limitów i widocznych CTA, zapis punktu odniesienia.|
|2|A10–11 graf|Wpiąć sprawdzone cele w tekst lokalny, ponowić graf.|
|3|A12–13 offline i CTR|Offline połączyć w jednej zmianie z A10, porównania po ponownym crawlu.|
|4|A14–15 mikser, natura i white|Mikser jako pierwszy eksperyment produktowy z pomiarem obu sklepów.|
|5|A16–17 poradniki i test tematu|Rozwijać tylko ścieżki z odrębną potrzebą.|
|6|A18–20 języki|Wspólne CTA i błędy PL można naprawić już z falą 0.|
|7|A21–22 wydawca i daty|Źródła i wiarygodny lastmod można poprawić niezależnie.|
|8|A23–24 wydajność i uzgodnienie|Pomiar od początku, ocena efektu po pojawieniu się porównywalnych danych.|

## Dwa rodzaje odbioru

Przed scaleniem wykonać testy z CSV na podglądzie, porównać diff rendered HTML i href, koszt transferu, ścieżki zgody i jeden klik logiczny. Po autoryzowanym wydaniu powtórzyć smoke testy na docelowych URL, oznaczyć SHA i datę. Natychmiast wycofać zmianę powodującą 404, utratę parametrów, złą płatność lub niezgodną obietnicę.

Wpływ SEO oceniać dopiero po nowym crawlu oraz pełnych danych dla porównywalnych dni tygodnia, kraju, platformy i pozycji. Dla testu demo możliwy kontrolowany podział ruchu w obrębie tego samego URL z zachowaniem identycznej podstawowej odpowiedzi, bez rozróżniania botów. Dla Title porównać zmianę do niezmienionych LP o podobnym trendzie, dokumentować sezonowość. Główny KPI krótkoterminowy to udział organicznych sesji z wyjściem. Guardrails to kliknięcia całego klastra, jakość pierwszego odsłuchu, błędy i LCP. Docelowo liczyć koszt pracy na dodatkowego aktywowanego i przychód kohort. Przy małej próbie podać przedział niepewności i odroczyć rozstrzygnięcie bez wymuszania terminu. Nie łączyć automatycznie kilku zmian tytułu na jednym URL.
