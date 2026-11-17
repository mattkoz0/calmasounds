# Calma — przegląd SEO, 17.11.2026

Kontynuacja [przeglądu z 29.10](CALMA_SEO_przeglad_2026-10-29.md). Pierwszy przegląd na danych z **API Search Console**, bez ręcznego eksportu. Dane są w [gsc_data/2026-11-17/](gsc_data/2026-11-17/):
- `api/`: wydajność (28 i 90 dni), sprawdzenie stanu indeksowania wszystkich 258 URL-i z sitemap (`inspect.json`) i stan sitemap,
- `linki/`: ręczny eksport raportu „Linki”, którego nie ma w API.

Wydajność obejmuje dane do **16.11**. Od poprawek z 29.10 minęły ok. 3 tygodnie, więc ich efekt może być jeszcze niepełny. To przegląd pośredni, a pełny jest nadal planowany na koniec listopada.

## Ruch z wyszukiwarki

| Urządzenie | Kliknięcia 28 dni (21.10–16.11) | Wyświetlenia | Pozycja | Kliknięcia poprzednie 28 dni | Wyświetlenia | Pozycja |
|---|---:|---:|---:|---:|---:|---:|
| Mobile | 97 | 4 510 | 14,1 | 41 | 2 898 | 13,6 |
| Desktop | 27 | 5 156 | 25,6 | 17 | 2 846 | 28,4 |
| Tablet | 8 | 90 | 9,8 | 2 | 56 | 7,7 |
| **Razem** | **132** | **9 756** | | **60** | **5 800** | |

Kliknięcia tygodniowo: wrzesień 11–15, październik 13–28, listopad **35 i 42**. Średnia pozycja stoi na ok. 19–20 od połowy września. Wzrost dotyczy więc głównie liczby wyświetleń i kliknięć, a nie pozycji średnio dla całej strony.

### Typ strony i język (28 dni)

| Typ | Kliknięcia | Wyświetlenia | Stron z wyświetleniami |
|---|---:|---:|---:|
| Strony produktowe | 104 | 4 852 | 87 |
| Blog | 15 | 4 705 | 46 |
| Strony główne | 13 | 396 | 8 |

| Język | Kliknięcia | Wyświetlenia |
|---|---:|---:|
| EN | 63 | 7 520 |
| FR | 18 | 596 |
| PT-BR | 17 | 480 |
| DE | 13 | 323 |
| ES | 9 | 501 |
| JA | 7 | 322 |
| KO | 3 | 78 |
| PL | 2 | 133 |

**Tłumaczenia dają 52% kliknięć przy 25% wyświetleń.** CTR tłumaczeń to ok. 2,8%, a stron angielskich 0,8%. Wersje językowe mają mniejszą konkurencję i zajmują wyższe pozycje: wiele stron FR, PT-BR, DE i ES jest na pozycjach 4–9.

### Wybrane strony (28 dni, w nawiasie poprzednie 28 dni)

| Strona | Kliknięcia | Wyświetlenia | Pozycja |
|---|---:|---:|---:|
| `/sleep-sounds-app` | 16 (5) | 901 | 16,2 (18,4) |
| `/nature-sounds-app` | 9 (1) | 489 | 8,6 (11,8) |
| `/brown-noise-app` | 8 (1) | 261 | **10,2 (19,0)** |
| `/focus-sounds-app` | 7 (4) | 209 | 11,8 (14,6) |
| `/pt-BR/white-noise-app` | 7 (0) | 62 | 6,1 |
| `/blog/best-sounds-for-studying` | 6 (0) | 311 | 17,6 (27,1) |
| `/de` | 5 (0) | 115 | 4,7 |
| `/rain-sounds-app` | 4 (0) | 65 | 7,1 |
| `/white-noise-app` | 2 (3) | 635 | 30,8 (33,2) |
| `/blog/brown-noise-vs-white-noise-vs-pink-noise` | 0 | 1 362 | 24,6 |
| `/blog/white-noise-for-sleep` | 0 | 694 | 43,4 |
| `/blog/best-sounds-for-sleep` | 2 | 615 | 41,2 |
| `/pink-noise-app` | — | — | Google nie zna adresu |

Do konkretnych fraz da się przypisać tylko ok. 17 ze 132 kliknięć. Pozostałe Google ukrywa, bo te zapytania mają zbyt mało wyświetleń. Fraza „white noise app” ma 182 wyświetlenia na pozycji 37,7 (w baseline 32,9).

## Indeksowanie (sprawdzenie 258 URL-i z sitemap)

| Stan | Liczba |
|---|---:|
| Zindeksowane | **135** |
| Zeskanowana, ale jeszcze niezindeksowana | **100** |
| Google nie zna adresu | 18 |
| Wykryta, obecnie niezindeksowana | 2 |
| Duplikat (KO) | 3 |

W baseline z 23.10 „zeskanowanych, niezindeksowanych” adresów z sitemap było 76. Tamta liczba pochodzi z raportu zbiorczego, a obecna ze sprawdzenia każdego adresu osobno, więc porównanie jest przybliżone. **Poprawy nie widać.**

| Język | Zindeksowane / w sitemap |
|---|---:|
| EN | 30 / 34 |
| KO | 21 / 32 |
| ES | 18 / 32 |
| PL, JA | 15 / 32 |
| FR, PT-BR | 14 / 32 |
| DE | **8 / 32** |

Według typu: strony główne 8 z 8, strony produktowe 75 ze 122, blog **52 ze 128**.

**Strony poprawione 29.10:**
- strony główne `/de`, `/fr` i `/pt-BR` są zindeksowane, a `/de` i `/fr` już dają kliknięcia,
- `/es/blog/green-noise-for-sleep` i `/es/blog/how-to-build-a-bedtime-routine` są zindeksowane,
- `/es/blog/guided-breathing-techniques` jest zeskanowany 17.11, ale niezindeksowany,
- `/es/blog/binaural-beats-for-sleep-and-focus` jest niezindeksowany i ostatnio skanowany 29.08.

Google nie zna albo nie zeskanował kilku stron EN, mimo że są w sitemap od tygodni lub miesięcy i linkuje do nich blog oraz stopka:

| Strona | Opublikowana | Stan |
|---|---|---|
| `/pink-noise-app` | 07.10 | Google nie zna adresu |
| `/blog/white-noise-for-babies` | maj | Google nie zna adresu |
| `/blog/best-free-white-noise-app` | maj | Wykryta, niezeskanowana |
| `/baby-sleep-sounds-app` | kwiecień | Zeskanowana 07.08, niezindeksowana |

**Duplikaty KO:** Google wybrał `/ko/brown-noise-app` jako stronę kanoniczną dla `/ko/white-noise-app`, `/ko/nature-sounds-app` i `/ko/tinnitus-sounds-app`. Ostatnie skanowanie było w maju, więc ta ocena jest nieaktualna.

## Linki (eksport z 17.11)

**Linki zewnętrzne:** 12 domen. Prawie wszystkie to linki „developer website” z listingów w sklepach (apple.com 217 stron, google.com 92), z własnych stron (calmacolor.app 79, sereo.cc 20, pay-clear.com 8) i z agregatorów aplikacji. Jedyne linki, które mogą być redakcyjne, to reddit.com (8 stron).

| Strona docelowa | Linki | Domeny |
|---|---:|---:|
| `/` | 438 | 12 |
| `/de` | 6 | 1 |
| `/pl` | 1 | 1 |

**Na żadną stronę produktową ani artykuł nie prowadzi link z zewnątrz.** Anchor texty to nazwa marki, „developer website” w różnych językach i opis aplikacji ze sklepu. Słów kluczowych w nich nie ma.

**Linki wewnętrzne:** strona główna ma 91, artykuły EN 44–63, strony produktowe ok. 34–35. Mało linków mają:
- `/blog/sounds-for-tinnitus-relief`: 3,
- `/rain-sounds-app`: 24,
- `/pink-noise-app`: brak w raporcie.

Raport pokazuje tylko 30 stron, bo Google liczy linki wewnętrzne z próbki. Tłumaczeń prawie tam nie ma, ale w kodzie linki do nich są.

## Wnioski

1. **Ruch rośnie.** W 4 tygodnie liczba kliknięć wzrosła 2,2 raza, głównie dzięki stronom produktowym i wersjom językowym. Najwięcej zyskały `/brown-noise-app` (pozycja 19 → 10) i `/nature-sounds-app`.
2. **Indeksowanie się nie poprawiło.** Zindeksowana jest połowa adresów z sitemap, a z bloga tylko 41%. Google nie poznał nawet niektórych starych stron EN, które mają linki wewnętrzne. To wskazuje na bardzo oszczędne skanowanie domeny, a nie na problem techniczny.
3. **Głównym ograniczeniem jest brak linków z zewnątrz.** Do stron produktowych i artykułów nie prowadzi żaden link, a wszystkie istniejące wskazują na stronę główną. To może tłumaczyć zarówno słabe indeksowanie, jak i to, że `/white-noise-app` stoi na pozycji ok. 31.
4. **Masowy noindex tłumaczeń z planu z 29.10 nie jest dobrym pomysłem.** Tłumaczenia dają połowę kliknięć. Słabo radzą sobie głównie tłumaczenia artykułów.
5. **Blog ma dużo wyświetleń i mało kliknięć.** Artykuły „white noise for sleep” i „best sounds for sleep” są na pozycjach ok. 41–43, a porównanie brown/white/pink na ok. 25.

## Do zrobienia

**Ręcznie w GSC** (Sprawdzanie URL → „Poproś o zindeksowanie”, limit ok. 10 dziennie):
- `/pink-noise-app`
- `/blog/white-noise-for-babies`
- `/blog/best-free-white-noise-app`
- `/baby-sleep-sounds-app`
- `/ko/white-noise-app`, `/ko/nature-sounds-app`, `/ko/tinnitus-sounds-app`
- `/es/blog/guided-breathing-techniques`

**Linki z zewnątrz (priorytet):**
- Na calmacolor.app, sereo.cc i pay-clear.com linkować do konkretnych stron produktowych (np. `/white-noise-app`, `/sleep-sounds-app`) z opisowym tekstem linku, a nie tylko do strony głównej.
- Profile i wpisy w katalogach oraz porównaniach aplikacji: AlternativeTo, Product Hunt, listy „best white noise apps”.
- Wątki na Reddit, w których link do konkretnej strony naprawdę odpowiada na pytanie.

**W kodzie (niski koszt):**
- Więcej linków wewnętrznych do `/blog/sounds-for-tinnitus-relief`, `/pink-noise-app` i `/rain-sounds-app`, np. z `/tinnitus-sounds-app` i z artykułów o kolorach szumu.

**Do decyzji na przeglądzie pod koniec listopada:**
- Tłumaczenia artykułów bez wyświetleń w danym języku od 3 miesięcy: zdjąć z sitemap i dać noindex czy zostawić. Strony produktowe zostają we wszystkich językach.
- Niemiecki ma zindeksowane tylko 8 z 32 stron. Przed ewentualnym wycofaniem warto przejrzeć jakość tych tłumaczeń.
- `/white-noise-app`: porównanie z konkurencją z pierwszej strony wyników, punkt otwarty od 29.10.

Pozostałe otwarte tematy z [przeglądu 29.10](CALMA_SEO_przeglad_2026-10-29.md#otwarte-tematy) są bez zmian.

## Jak powtórzyć pomiar

```
C:\Users\mattk\.play-reader\venv\Scripts\python.exe C:\Users\mattk\.play-reader\sc.py perf --site sc-domain:calmasounds.com --dims page --days 28
C:\Users\mattk\.play-reader\venv\Scripts\python.exe C:\Users\mattk\.play-reader\sc.py inspect --site sc-domain:calmasounds.com
```

Raportu „Linki” nie ma w API, więc trzeba go eksportować ręcznie do `gsc_data/<data>/linki/`.
