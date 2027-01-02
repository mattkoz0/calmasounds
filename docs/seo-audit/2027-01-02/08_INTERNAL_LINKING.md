# 08 · Linki wewnętrzne

**47 z 258 adresów nie dostało ani jednego linku z innej strony** w grafie 298 dokumentów. Po osiem wersji /press, /offline-sleep-sounds-app, /best-sleep-sounds-app-without-subscription, /calma-vs-calm i /calma-vs-bettersleep oraz siedem tłumaczeń /white-noise-brown-noise-pink-noise. W EN porównanie szumów ma jeden odsyłacz. W całej mapie 58 URL-i bez linków z main. Brak wejść z grafu nie wyklucza odkrycia przez sitemap lub hreflang.

internal_edges.csv zawiera 10 600 wystąpień, w tym odnośniki do własnej strony i kotwice. url_inventory.csv pomija samoodwołania w licznikach. refs i outgoing to unikalne strony. context obejmuje main poza header, nav i footer, również karty oraz powtarzalne CTA. common to pozostałe linki szablonu. PageRank pr na grafie prostym, tłumienie 0,85, 90 iteracji, równomierny podział masy z węzłów końcowych. depth od /, local_depth od startu języka (8 na poziomie 0, 143 na 1, 60 na 2, 47 bez ścieżki). Same linki HTML nie zapewniają przechodzenia z EN do innych języków. Warto udostępnić wybór języka przez a href.

render_sample.csv potwierdza w Chrome po uruchomieniu JS brak odsyłaczy do czterech stron zakupowych na 42 stronach (home, sleep, white, mixer i best-free-white-noise-app ×8 oraz /blog i /press EN). Widok 390×844, wyłączone zasoby zewnętrzne, obrazy, fonty i multimedia. Nie wykryto poziomego przepełnienia ani błędu pageerror. To test DOM, nie pełny test wizualny.

## Projekt

internal_link_opportunities.csv podaje 48 propozycji w ośmiu językach, wraz z fragmentem rozpoznawczym i tekstem linku. W EN zacząć od śródtytułów „Listen completely offline” i „Skip the monthly subscription” na /sleep-sounds-app. Pozostałe wersje mogą wymagać dodania sekcji. Dalej połączyć poradnik kosztów z porównaniami produktów, stronę białego szumu z porównaniem kolorów, a opis aplikacji ze stroną prasową. W lokalizacjach sprawdzić naturalność z redaktorem. Nie wstawiać całej listy w każdą stopkę.

Utrzymać osobno klaster snu (poradnik → sleep → offline / cena → porównania), barw szumu (artykuł → porównanie → próbki → mikser) i skupienia (nauka → focus → miks). Kryterium po wdrożeniu to link kontekstowy, status 200 i osiągalność z lokalnego startu dla każdego z 47 URL-i. Potem mierzyć kliknięcia do sklepów i widoczność docelowych stron.

