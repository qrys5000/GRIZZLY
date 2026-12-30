# GRIZZLY 0.40 · audyt bety

Uzupełnienie AUDIT-033.md. Dane testowe, bez zapisu do produkcyjnej bazy.

| Wersja | Zmiana | Kontrola |
|---|---|---|
| 0.34 | Korekta przerwy o 15 s i pomijanie | Termin po korekcie i anulowaniu, powrót do sesji |
| 0.35 | Ostrzeżenie o niepełnej sesji i podsumowanie | Liczba powtórzeń, brakujące ćwiczenia, zakończenie sesji |
| 0.36 | Godziny posiłków i treningu | Walidacja i odczyt po przeładowaniu |
| 0.37 | Zakupy na trzy dni | Zmiana ilości unieważnia zaznaczenie, odhaczanie nie dopisuje zapasów. Stan resetuje się przy zmianie dnia |
| 0.38 | Porównanie kopii przed przywróceniem | Poprawny i błędny plik, brak zmian przy podglądzie, przywracanie i cofnięcie |
| 0.39 | Kontrola dostępności offline | Brak zasobu, aktualizacja starej pamięci, ponowne otwarcie offline w Chromium |
| 0.40 | Prototyp Capacitor | Zasoby lokalne, rejestracja wtyczek, symulacja alertów. Ograniczenia opisano w mobile-ios/README.md |

## Odtworzenie

- npm test uruchamia 28 skryptów Node. Chmura i usługi zewnętrzne są symulowane.
- npm run test:chrome wymaga Playwright i Chrome. Obejmuje siedem skryptów interfejsu. Kontrola zakupów i godzin przechodzi między zakładkami Dziś i Dieta.
- node mobile-test.cjs wymaga Playwright z Chromium i WebKit. Test używa osobnego serwera lokalnego. Po dodaniu drugiego pola JSON rozdzielono test podglądu i przywracania. WebKit na Windows nie zastępuje testu na iPhonie.

Przed przeniesieniem dziennika zachowaj kopię JSON. Plik HTML otwierany osobno nie przejmuje danych ze strony i nie testuje instalacji PWA. Nie zmieniano wdrożenia Netlify.
