# GRIZZLY 0.45 · prototyp iOS

Projekt generuje lokalną aplikację Capacitor z aktualnego katalogu GRIZZLY-07. Nie pobiera zdalnej wersji strony przy starcie. Identyfikator pl.grizzlycoach.personal jest roboczy.

## Pierwsze uruchomienie na Macu

Z katalogu mobile-ios, z Node 24, npm i Xcode zgodnym z Capacitor 9, wykonaj kolejno:

```sh
npm ci
npm run init
npm run open
```

Przy kolejnych zmianach wykonaj npm run sync i npm run open. W Xcode wybierz własny zespół i dostępny identyfikator w Signing & Capabilities. Katalog ios jest generowany lokalnie i ignorowany przez Git. Zachowaj osobno ewentualne ręczne zmiany. Skrypt configure.cjs zakłada szablon Xcode z przypiętej wersji CLI.

## Testy przed prywatnym użyciem

1. Zacznij od testowych danych. Safari i aplikacja mają osobne magazyny. Wyeksportuj JSON z poprzedniej wersji i zachowaj oryginał. W Postępach sprawdź kopię, porównaj liczby i dopiero potem użyj przywracania.
2. Zweryfikuj uruchomienie w trybie samolotowym, powrót po zablokowaniu telefonu i zapis serii. Sprawdź haptykę, odrzucenie zgody na alerty oraz opcjonalne powiadomienie po zmianie czasu i pominięciu przerwy. Ustawienie powiadomień jest wspólne dla urządzenia.
3. Sprawdź udostępnianie JSON, CSV i ICS do Plików, odmowę dostępu do aparatu oraz skan ze zdjęcia. Nie zakładaj działania logowania, powrotu z linku e-mail i usług chmurowych bez osobnego testu konfiguracji origin i przekierowań.
4. Otwórz niedzielny przegląd. Sprawdź odmowę i akceptację zgody na alerty, zmianę godziny oraz anulowanie. Oddzielnie przetestuj import cyklicznego ICS. Unikaj włączania obu metod jednocześnie.
5. Przed dystrybucją sprawdź ikonę, ekran startowy, raport prywatności Xcode, zgody, przechowywanie danych i podpis. Manifest zawiera deklarację czasu plików dla Filesystem. Nie przesądza o gotowości do dystrybucji.

Na Windows sprawdzono staging, cap copy ios, konfigurację zasobów i rejestrację czterech wtyczek. Pełny cap sync ios wymaga obsługi dowiązania SwiftPM, której zabrakło w środowisku testowym. Brak kompilacji, podpisu i testu fizycznego telefonu.
