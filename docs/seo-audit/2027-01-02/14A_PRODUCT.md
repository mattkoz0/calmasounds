# 14A. Co faktycznie dostaje użytkownik

Stan 02.01.2027. Porównano [repo aplikacji, main b7690fd](https://github.com/mattkoz0/calma/tree/b7690fdd19db2ab48d1ff49ea777ea185907e3bd) (pubspec 1.2.6+30), [Google Play US](https://play.google.com/store/apps/details?id=pl.mitysoft.calma&hl=en_US) (aktualizacja 18.12.2026) i [App Store US](https://apps.apple.com/us/app/calma-sleep-sounds-white-noise/id6761824923) (1.2.6). To weryfikacja statyczna źródeł i deklaracji, bez zakupu, odsłuchu całego katalogu i testu binariów. Parametrów Remote Config działających u konkretnego odbiorcy nie odczytano.

|Obszar|Free|PRO|Dowód w repo mattkoz0/calma|
|---|---|---|---|
|Biblioteka|55 bez opłaty|193 łącznie, w tym 138 oznaczonych premium|lib/data/sound_data.dart, policzono flagi isPremium i porównano 193 różne audioPath z drzewem assets/audio/loops. Wszystkie znalezione.|
|Mikser, głośność osobno|3 warstwy, 5 zapisów|6 warstw, 25 zapisów|lib/core/config/tunables.dart 21–25 i 81–88, lib/features/mixer/presentation/screens/mixer_screen.dart 1752 i 5421, lib/services/audio_service.dart 134–154|
|Odtwarzanie|lokalne, tło, timer i stopniowe wyciszenie|także dla całego katalogu|audio_service.dart 741, 1181, 1304–1338, AndroidManifest.xml 79–84 i ios/Runner/Info.plist 88–90|
|Reklamy|baner, dobrowolny film za tymczasowy dostęp do dźwięku, domyślnie 6 h i do 4 odblokowań w ruchomym oknie 12 h|bez reklam|mixer_screen.dart 388–404, 727–730 i 2457, lib/core/config/app_config.dart 30–44|
|Brainwave Lab|Relax, Focus, Sleep|dodatkowo Deep, Creative, Calm, suwaki i Smart Descent|lib/features/mixer/presentation/widgets/binaural_lab_sheet.dart 1245–1308. Dla Smart Descent istnieje też warunek tymczasowego dostępu.|
|Pozostałe rytuały|ćwiczenia oddechowe w Free wg sklepów. Night Sky Ritual potwierdzony jako funkcja aplikacji|brak podstaw do reklamowania całego rytuału jako wyłącznego dla PRO|lib/features/tools/presentation/breath_sync_screen.dart, lib/services/constellation_service.dart i opisy sklepów|
|Płatność|bez abonamentu i obowiązkowego konta Calma, bez określonego końca wersji darmowej|jednorazowy zakup, przywracanie przez sklep|lib/services/purchase_service.dart 102–114, 304, 339–361. Nie obiecywać transferu zakupu między sklepami.|

Oba listingi podają takie same limity miksów i warstw jak wartości domyślne. Remote Config może zmieniać je i limity nagród. W lib/l10n/app_en.arb 326–327 są też stare etykiety z 139 i 38, a wiersz 393 sugeruje nieograniczone miksy. Sprawdzić użycie w UI i przetłumaczone zasoby przed kolejnym wydaniem. To dowód niespójności tekstów źródłowych, nie dowód wyświetlenia każdej z nich.

**Offline** obejmuje sam odsłuch dostępnych warstw z zasobów aplikacji po instalacji, zapisane ustawienia, timer i lokalne generowanie tonów (lib/features/mixer/domain/binaural_generator.dart). Połączenie potrzebne do pobrania aplikacji, obsługi sklepu i przywracania płatności, pobrania reklam oraz nowych parametrów zdalnych i przesyłania analityki. Nie obiecywać świeżej nagrody reklamowej w trybie samolotowym. Na Androidzie tło obsługuje usługa mediaPlayback z kontrolą multimediów, na iOS tryb audio. System, połączenie telefoniczne lub wyjście audio mogą przerwać sesję. iOS ma osobną obsługę ATT w lib/services/att_service.dart. Nie stwierdzono osobnej macierzy limitów per platforma.

**Copy do wykorzystania** na stronie miksera i w sklepie po sprawdzeniu aktywnych limitów

> Start with Steady Rain and Deep Brown Noise. Add Ceiling Fan, turn it down until it sits behind the rain, and save your mix. All three sounds are free and play offline.
>
> Start free with 55 sounds, up to three layers at a time, and five saved mixes. A one-time PRO purchase unlocks all 193 sounds, six layers, and 25 saved mixes. No ads with PRO. No subscription.

Inne przykłady Free to Pure White Noise, Soft Pink Noise, Distant Ocean, Forest Stream, Calm Campfire i Distant Thunderstorm. Room Fan, Winter Cabin Fire i Distant Summer Storm są premium. W porównaniach wyróżniać konkretne połączenie lokalnego miksowania, wersji bez konta i jednorazowego PRO. Bez deklaracji wyłączności rynkowej lub skuteczności klinicznej. W ASO przetestować pierwszy kadr pokazujący trzy bezpłatne suwaki i drugi wyjaśniający zakup. App Store wskazuje English w metadanych języka, choć repo posiada lokalizacje. Sprawdzić deklaracje językowe buildu i widok sklepu PL przed skalowaniem kampanii.
