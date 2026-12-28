# GRIZZLY 0.11 · prywatna beta

Mobilny dziennik treningów i posiłków z opcjonalną analizą AI. Działa lokalnie, a zalogowany użytkownik może ręcznie zapisać lub pobrać pełną kopię w Supabase.

## Uruchomienie

Z katalogu projektu uruchom `python -m http.server 8080 --bind 127.0.0.1 --directory GRIZZLY-07`, a następnie otwórz http://127.0.0.1:8080. Lokalne środowisko nie znajduje się na liście źródeł trenera.

## Testy

Node.js 24 · `npm test` · bez instalacji zależności. Testy obejmują dziennik, konflikty synchronizacji, uprawnienia, CORS i pamięć offline. Usługi zewnętrzne są symulowane.

## Wdrożenie

- Netlify publikuje wyłącznie GRIZZLY-07. Używaj jednego adresu. Osobne adresy mają osobne dzienniki. Przed zmianą adresu wykonaj eksport JSON.
- Przy zmianie aplikacji zwiększ wersję cache w GRIZZLY-07/sw.js i zsynchronizuj sw07.js używany w teście.
- setup07.sql zawiera schemat projektu. Publiczna konfiguracja w app.js wskazuje na istniejący projekt.
- grizzly-coach.ts wdrażaj jako oddzielną funkcję Supabase. Sprawdza token i ID użytkownika. GRIZZLY_USER_ID i OPENAI_API_KEY przechowuj tylko w sekretach Supabase.
- Analiza wysyła pytanie i skrót danych do OpenAI przez Supabase. Może generować koszty.

## Dzienniki i prywatność

Przed aktualizacją wyeksportuj kopię JSON. Dziennik urządzenia zawiera dotychczasowe wpisy i jest widoczny bez logowania. Po zalogowaniu aplikacja otwiera oddzielny dziennik dla danego konta i projektu Supabase. Po odświeżeniu wraca do dziennika urządzenia. Sprawdzaj nazwę profilu u góry ekranu.

- Jeśli masz kopię w chmurze, zaloguj się i wybierz **Pobierz** przed edycją. Przy pierwszym logowaniu pusty dziennik konta nie oznacza utraty starej kopii.
- Jeśli masz dane tylko na urządzeniu, po zalogowaniu przywróć wcześniej wyeksportowany plik. Import zastępuje cały aktywny dziennik. Najpierw zabezpiecz jego zawartość.
- Wpisy lokalne pozostają w przeglądarce bez szyfrowania. Do testów używaj osobnych profili przeglądarki lub własnych urządzeń. Nie udostępniaj hasła ani kopii dziennika.
- Trener API jest przeznaczony dla właściciela. Raporty tygodniowe i miesięczne powstają lokalnie. Sprawdź treść przed wklejeniem do czatu.
- Skaner przetwarza zdjęcie lokalnie. Wyszukanie numeru korzysta z [Open Food Facts](https://world.openfoodfacts.org/) (ODbL). Porównaj wynik z etykietą.

## Testy przed zaproszeniem kolejnych osób

- [ ] Sprawdź dwa konta testowe w Supabase i brak dostępu do cudzych kopii, używając wyłącznie fikcyjnych danych.
- [ ] Potwierdź odmowę dostępu do płatnej analizy dla drugiego konta.
- [ ] Na iPhonie sprawdź start offline, aktualizację i powrót do właściwego konta.
- [ ] Porównaj trzy skany z etykietami produktów i sprawdź obsługę kodu bez wyników.
- [ ] Przygotuj osobne cele i plan startowy dla nowych użytkowników.
