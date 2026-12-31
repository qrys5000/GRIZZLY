# GRIZZLY 0.45 · testy bety

| Wersja | Zmiana | Co sprawdzono |
|---|---|---|
| 0.41 | Zapis proponowanej serii po wyborze zapasu 0–4 | Ochrona przed duplikatem, odmowa przy bólu, zachowanie ręcznych zmian i blokada dalszej sugestii po małym zapasie |
| 0.42 | Przełożenie nierozpoczętego treningu | Pomijanie dni zajętych, zachowanie rotacji, odczyt po przeładowaniu, cofanie i brak dostępnych terminów w ciągu 30 dni |
| 0.43 | Porcje 50–150% i bilans całego dnia | Prognoza po porcji 125% zgadza się z zapisem. Nie doliczamy ponownie zjedzonego dania |
| 0.44 | Porównanie dwóch okresów po 7 dni i pasa w ciągu 30 dni | Braki, zera i przyszłe daty pomijane. Zmiana średniej wymaga minimum dwóch pomiarów w każdym okresie |
| 0.45 | Niedzielny przegląd i dobrowolne przypomnienie | Nawigacja do zakupów, lokalna godzina i cykliczność ICS, symulowana odmowa zgody i anulowanie |

## Weryfikacja

- npm test obejmuje 29 skryptów Node, w tym release45.cjs. Usługi sieciowe są symulowane.
- npm run test:chrome obejmuje 8 skryptów interfejsu. ui45.cjs sprawdza szerokości 320, 375, 393, 430 i 1280 px oraz pobranie ICS.
- node mobile-test.cjs uruchamia scenariusze mobilne w Chromium i WebKit. Zmienna WEBKIT45=1 pozwala też uruchomić ui45.cjs w WebKit.
- Testy wykonano na oddzielnych danych. Podgląd HTML ma własny magazyn. Przed przeniesieniem dziennika zachowaj JSON i użyj funkcji sprawdzania kopii.

## Ograniczenia

Sprawdzono przygotowanie zasobów Capacitor, kopiowanie do projektu i rejestrację wtyczek. Kompilacja w Xcode, podpis, dostarczenie powiadomienia i import ICS na iPhonie pozostają do sprawdzenia. Przypomnienia są opcjonalne i dotyczą całego urządzenia. Plik ICS trzeba zaimportować samodzielnie. Nie wdrażano bety na Netlify.
