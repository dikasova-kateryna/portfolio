# Portfolio

Strona portfolio w React + TypeScript + Vite, budowana krok po kroku z projektu w Figmie.

## Zasady

- Używaj tylko tokenów z `src/styles/tokens.css`, nie wpisuj kolorów ani odstępów ręcznie.
- Każdy nowy komponent dodaj do styleguide'u.
- Każdy komponent i ekran rób na osobnej gałęzi.
- Commit rób dopiero, gdy potwierdzę, że wynik jest dobry.
- Opisy commitów pisz po polsku, krótko i konkretnie.
- Przed cofnięciem lub usunięciem zmian zawsze zapytaj.
- Nigdy nie używaj `git push --force`.
- Nie commituj haseł ani kluczy API.

## Struktura

- `src/styles/tokens.css`: tokeny z Figmy, motyw jasny i ciemny, wartości mobilne poniżej 768px, fonty dla języka ukraińskiego (`:lang(uk)`).
- `src/styleguide/`: strona `/styleguide`. Listę tokenów czyta z `tokens.css`; token z nowym prefiksem trzeba dopisać w `tokens.ts`.
- `src/Page.tsx`: wybiera stronę na podstawie adresu.
- `src/App.tsx`, `src/App.css`, `src/index.css`: ekran startowy Vite, do zastąpienia. Nie wzoruj się na jego stylach.

## Komendy

- `npm run dev`: serwer deweloperski
- `npm run build`: sprawdzenie typów i build
- `npm run lint`: linter

Przed commitem uruchom build i lint.
