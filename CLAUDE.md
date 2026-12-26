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

## Fonty

- Te same dla EN, PL i UA: nagłówki Geologica, tekst Manrope.
- Lexend Deca tylko dla litery „K” w logo.
- Styl `--text-hero-uk` (106px) tylko dla hero w wersji ukraińskiej.

## Teksty na stronie

- Zawsze bierz teksty z Figmy, osobno dla EN, PL i UA. Nie tłumacz ich samodzielnie.
- Apostrof typograficzny ’ zamiast prostego ' (np. „Let’s talk”).
- Bez długiej pauzy (—).
- Bez kropki na końcu tekstu. Wyjątek: slogan „Think. Design. Paint.” i jego tłumaczenia.

## Struktura

- `src/styles/tokens.css`: tokeny z Figmy, motyw jasny i ciemny, wartości mobilne poniżej 768px.
- `src/styleguide/`: strona `/styleguide`. Listę tokenów czyta z `tokens.css`; token z nowym prefiksem trzeba dopisać w `tokens.ts`.
- `public/cv/`: CV w trzech językach. Adresy są w `cvFiles` w `src/components/navigationItems.ts`.
- Duży niebieski przycisk w kontakcie: adres to `portfolioHref` w `navigationItems.ts`. Dopóki nie ma PDF, prowadzi na Behance i ma tymczasowe teksty z `portfolioOnBehance`; po wpisaniu adresu pliku `.pdf` wrócą teksty z Figmy.
- `src/Page.tsx`: wybiera stronę na podstawie adresu. Nieznany adres to strona 404 (`src/pages/NotFound.tsx`), jej teksty nie są z Figmy.
- `vite.pages.ts`: przy buildzie robi osobny plik html dla każdej strony, z tytułem, opisem i Open Graph. Nową stronę dopisz w `src/pages/pageMeta.ts`. Adres opublikowanej strony podaj w zmiennej `SITE_URL` (Vercel i Netlify robią to same).
- `light-dark()`: build zamienia je dla starszych przeglądarek, więc `color-scheme` na fragmencie strony nie przełącza tokenów. Takie kolory ustaw tam wprost i sprawdź w `npm run preview`.
- Kontrast tekstu: co najmniej 4.5:1, duży tekst 3:1, w obu motywach.
- `src/pages/`: strony. Teksty EN, PL i UA są w `homeContent.ts`, `experienceContent.ts`, `processContent.ts`, `graphicsContent.ts` i `aboutContent.ts`, wybór języka i motywu w `usePreferences.ts`, a tytuł strony i przewijanie do kotwicy (np. `#birdies`) w `usePageStart.ts`.
- Filmy Birdies: kolejność jak w Figmie, lista w `birdiesVideos` w `src/pages/experienceImages.ts`.
- Kolekcje na stronie Grafika i AI: lista zdjęć, filtrów i linków w `src/pages/graphicsImages.ts`, w tej samej kolejności co teksty. Kafelek Chasing Waves ze strony głównej prowadzi do `#posters`.
- Zdjęcia i filmy strony O mnie: listy w `src/pages/aboutImages.ts`, w tej samej kolejności co teksty. Na `school-1.webp` nazwiska innych uczniów są zakryte.
- `src/assets/home/`, `src/assets/experience/`, `src/assets/process/`, `src/assets/graphics/`, `src/assets/about/`: zdjęcia stron, zmniejszone i zapisane jako WebP bez metadanych.

## Komendy

- `npm run dev`: serwer deweloperski
- `npm run build`: sprawdzenie typów i build
- `npm run lint`: linter

Przed commitem uruchom build i lint.
