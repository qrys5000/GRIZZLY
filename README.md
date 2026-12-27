# GRIZZLY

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

## Do weryfikacji

Odpowiedź trenera po ponownym logowaniu, konflikt dwóch urządzeń oraz aktualizacja instalacji offline w Safari na iPhonie.
