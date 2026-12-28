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
- `public/cv/`: CV w trzech językach. Adresy są w `cvFiles` w `src/components/navigationItems.ts`. Nazwa pliku to nazwa po pobraniu (`Kateryna-Dikasova-CV-EN.pdf`).
- `public/portfolio/`: portfolio w PDF, pobierane dużym niebieskim przyciskiem w kontakcie. Adresy są w `portfolioHref` w `navigationItems.ts`; na razie PL i UA mają ten sam angielski plik.
- `src/assets/logos/`: logotypy narzędzi (WebP 64px). Tag dostaje logo po nazwie narzędzia z `src/components/toolLogos.ts`.
- Efekt pojawiania się przy przewijaniu: `src/pages/useReveal.ts` (lista bloków) i `src/styles/reveal.css`, wartości w tokenach `--motion-reveal-*`. Blok z nowej sekcji dopisz do listy. Wyłączony przy `prefers-reduced-motion`.
- Liczby odliczane do wartości: `src/components/CountUp.tsx` (w HTML zawsze jest prawdziwa wartość, odliczanie rysuje CSS), używany w `Stats`, `Comparison` i `AboutSection`. Ruch pętli AI (impuls po kolei, unoszenie, najechanie) jest w `LoopSteps.css` i `useLoopPulse.ts`, wartości w tokenach `--motion-loop-*`; teksty kółek leżą nad wszystkimi kółkami, żeby rosnące kółko nie zakryło słowa, zdjęć w „Ścieżce” w `LifePath.css`, wartości w tokenach `--motion-*`.
- Wspólny ruch strony: `src/styles/motion.css` (przejścia między stronami i motywami, linki, przyciski, plamy światła, zdjęcia po najechaniu). Słupki „Before / With AI” są w `Comparison.css`, malowane linie w `ProcessSteps.css`. Wszystko wyłączone przy `prefers-reduced-motion`.
- `src/Page.tsx`: wybiera stronę na podstawie adresu. Nieznany adres to strona 404 (`src/pages/NotFound.tsx`), jej teksty nie są z Figmy.
- `vite.pages.ts`: przy buildzie robi osobny plik html dla każdej strony, z tytułem, opisem i Open Graph. Nową stronę dopisz w `src/pages/pageMeta.ts`. Adres opublikowanej strony podaj w zmiennej `SITE_URL` (Vercel i Netlify robią to same).
- `light-dark()`: build zamienia je dla starszych przeglądarek, więc `color-scheme` na fragmencie strony nie przełącza tokenów. Takie kolory ustaw tam wprost i sprawdź w `npm run preview`.
- Kontrast tekstu: co najmniej 4.5:1, duży tekst 3:1, w obu motywach.
- `src/pages/`: strony. Teksty EN, PL i UA są w `homeContent.ts`, `experienceContent.ts`, `processContent.ts`, `graphicsContent.ts` i `aboutContent.ts`, wybór języka i motywu w `usePreferences.ts`, a tytuł strony i przewijanie do kotwicy (np. `#birdies`) w `usePageStart.ts`.
- Filmy Birdies: kolejność jak w Figmie, lista w `birdiesVideos` w `src/pages/experienceImages.ts`.
- Kolekcje na stronie Grafika i AI: lista zdjęć, filtrów i linków w `src/pages/graphicsImages.ts`, w tej samej kolejności co teksty. Każda kolekcja to folder (`src/components/CollectionFolder.tsx`): kliknięcie rozpakowuje zdjęcia do paska na całą szerokość. Pliki: `nazwa-1`, `nazwa-2`… w kolejności paska (880px wysokości) i te same z końcówką `-small` (400px) do zamkniętego folderu; w liście podaj szerokości przy wysokości 440px i trzy zdjęcia, które wystają z folderu. Na zdjęciach `light-*` znaczek Gemini jest odcięty. Poniżej 1024px mniejszy folder, pasek 300px i podpisy `tap`. Sam folder i lot prac są wspólne ze stroną główną: `src/components/Folder.tsx` i `useUnzip.ts`. Kafelek Chasing Waves ze strony głównej prowadzi do `#posters`.
- „Beyond UI” na stronie głównej: dwa banery (`ImageBanner` z `half`) prowadzą do `#birdies` i `#woodies` na stronie Doświadczenie, a trzy prace są w folderze `src/components/WorksFolder.tsx` (lista w `src/pages/homeWorks.tsx`). Po rozpakowaniu folder znika, „Zip back” pakuje prace z powrotem. Przy `prefers-reduced-motion` są same prace, bez folderu.
- Szklana notatka z pinezką w „Historii” (O mnie): pole `note` etapu w `aboutContent.ts`, styl `.art-note` w `ArtStory.css`.
- Zdjęcia i filmy strony O mnie: listy w `src/pages/aboutImages.ts`, w tej samej kolejności co teksty. Na `school-1.webp` nazwiska innych uczniów są zakryte.
- `src/assets/home/`, `src/assets/experience/`, `src/assets/process/`, `src/assets/graphics/`, `src/assets/about/`: zdjęcia stron, zmniejszone i zapisane jako WebP bez metadanych.

## Komendy

- `npm run dev`: serwer deweloperski
- `npm run build`: sprawdzenie typów i build
- `npm run lint`: linter

Przed commitem uruchom build i lint.
