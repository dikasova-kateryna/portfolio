import type { Lang } from '../components/LanguageSwitch.tsx'
import type { ProblemSolutionProps } from '../components/ProblemSolution.tsx'
import type { ProcessStep } from '../components/ProcessSteps.tsx'
import type { Stat } from '../components/Stats.tsx'
import type { TimelineItemProps } from '../components/TimelineItem.tsx'
import type { WorkProjectProps } from '../components/WorkProject.tsx'

type CaseStudy = {
  stats: Stat[]
  story: ProblemSolutionProps
  processLabel: string
  process: ProcessStep[]
  screensLabel: string
}
type Job = Pick<TimelineItemProps, 'date' | 'title' | 'role' | 'description'>
type Banner = { eyebrow: string; title: string; description: string }

type ExperienceContent = {
  hero: { eyebrow: string; title: string; lead: string }
  caseStudies: string
  rowelo: CaseStudy & { lightTheme: string; darkTheme: string }
  eduOsemka: CaseStudy
  commercial: string
  commercialStats: Stat[]
  killaFactory: Job
  /** Added to the names of projects that are not published yet. */
  soon: string
  skyfall: Omit<WorkProjectProps, 'image' | 'number' | 'title' | 'href' | 'newTab'>
  unity: Job
  earlier: Job
  ownProjects: { eyebrow: string; title: string }
  birdies: Banner
  video: string
  animation: string
  woodies: Banner
  art: Banner
}

export const experienceLinks = {
  skyfall: 'https://www.behance.net/gallery/240900337/Skyfall-Escape',
  sixty: 'https://www.behance.net/gallery/224129161/SIXTY',
  best30: 'https://www.behance.net/gallery/234135611/30BEST-app',
  lala: 'https://www.behance.net/gallery/229795493/LALA-app',
}

/** The texts of the experience page, from the EN, PL and UA screens in Figma. */
export const experienceContent: Record<Lang, ExperienceContent> = {
  en: {
    hero: {
      eyebrow: 'Experience / 02',
      title: 'Experience',
      lead: 'From first wireframes to handoff. Experience in digital projects built together with developers',
    },
    caseStudies: 'CASE STUDIES',
    rowelo: {
      stats: [
        { value: '4', label: 'user interviews' },
        { value: '12', label: 'survey answers' },
        { value: '2', label: 'usability tests' },
        { value: '126', label: 'screens designed' },
      ],
      story: {
        problemLabel: 'The problem',
        problem:
          'Renting a city bike in Kraków was confusing: people didn’t know where a free bike was and got lost in the rental steps',
        solutionLabel: 'Solution',
        solution:
          'A clear flow from map search and QR scan to payment and ride history, built on a simple design system',
        resultLabel: 'Result',
        result:
          'Real-time station view with the number of free bikes, so users instantly see where to go',
      },
      processLabel: 'Process',
      process: [
        { title: 'Research', tags: ['Interviews', 'Survey'] },
        { title: 'Define', tags: ['Personas', 'User flow'] },
        { title: 'Design', tags: ['Wireframes', 'Design system'] },
        { title: 'Test', tags: ['Prototype', 'Usability test'] },
      ],
      screensLabel: 'Design system & screens',
      lightTheme: 'Light theme',
      darkTheme: 'Dark theme',
    },
    eduOsemka: {
      stats: [
        { value: '4', label: 'interviews: 2 parents & 2 students' },
        { value: '3', label: 'testers' },
        { value: '2', label: 'roles: student & admin' },
        { value: '52', label: 'screens designed' },
      ],
      story: {
        problemLabel: 'The problem',
        problem:
          '8th graders, parents and teachers had no clear view of exam progress, and teachers had no time for individual feedback',
        solutionLabel: 'Solution',
        solution:
          'Role-based dashboards for students and admins, weekly tests and AI feedback on every answer',
        resultLabel: 'Result',
        result:
          'Teachers get instant feedback for each student: less time checking, more effective learning',
      },
      processLabel: 'Process',
      process: [
        { title: 'Research', tags: ['Interviews', 'Survey'] },
        { title: 'Define', tags: ['Personas', 'User flow'] },
        { title: 'Design', tags: ['Wireframes', 'UI'] },
        { title: 'Prototype', tags: ['Figma Make', 'AI'] },
      ],
      screensLabel: 'Screens',
    },
    commercial: 'COMMERCIAL EXPERIENCE',
    commercialStats: [
      { value: '2', label: 'companies: Unity iOS & KillaFactory' },
      { value: '6', label: 'mobile apps & games' },
      { value: '2+', label: 'years in product teams' },
    ],
    killaFactory: {
      date: '05.2025 – 07.2025',
      title: 'KillaFactory',
      role: 'UI/UX & 2D Designer',
      description: 'UI and 2D assets for mobile games',
    },
    soon: 'soon',
    skyfall: {
      description:
        'A story-driven detective game about a plane crash: read the clues and solve puzzles to move on',
      roleLabel: 'My role',
      role: 'Designed the full flow: 46 screens with colour themes. Chose visuals, fonts and colours; used AI for texts and images',
      tags: [{ label: 'Figma', icon: 'F' }, { label: 'Mobile' }, { label: 'UI' }],
      linkLabel: 'View case study',
    },
    unity: {
      date: '09.2024 – 04.2025',
      title: 'Unity iOS',
      role: 'UI/UX & 2D Designer',
      description: 'UI and 2D assets for mobile apps, plus a shared component library',
    },
    earlier: {
      date: '07.2022 – 11.2023',
      title: 'Co-founder & 2D Designer',
      role: 'Digital projects',
      description:
        'Product concepts, 2D illustrations and visual materials for my own projects',
    },
    ownProjects: { eyebrow: 'Own projects', title: 'Characters we created' },
    birdies: {
      eyebrow: 'Own project · NFT',
      title: 'Birdies',
      description:
        'NFT collection of 100+ birds. Team of 3. I owned all visuals: style, characters and animations',
    },
    video: 'Video',
    animation: 'animation',
    woodies: {
      eyebrow: 'Own project · NFT',
      title: 'Woodies',
      description:
        'Our second NFT collection on Solana. Three character styles, same team. This one was profitable',
    },
    art: {
      eyebrow: '2D illustration',
      title: 'Art',
      description:
        'Fan art (NFT, series, films) plus custom digital drawings and animations',
    },
  },
  pl: {
    hero: {
      eyebrow: 'Doświadczenie / 02',
      title: 'Doświadczenie',
      lead: 'Od pierwszych wireframe’ów po handoff. Doświadczenie w projektach cyfrowych tworzonych razem z developerami',
    },
    caseStudies: 'CASE STUDIES',
    rowelo: {
      stats: [
        { value: '4', label: 'wywiady z użytkownikami' },
        { value: '12', label: 'odpowiedzi w ankiecie' },
        { value: '2', label: 'testy użyteczności' },
        { value: '126', label: 'zaprojektowanych ekranów' },
      ],
      story: {
        problemLabel: 'Problem',
        problem:
          'Wypożyczenie roweru miejskiego w Krakowie było mylące: ludzie nie wiedzieli, gdzie jest wolny rower, i gubili się w kolejnych krokach',
        solutionLabel: 'Rozwiązanie',
        solution:
          'Jasny flow od wyszukiwania na mapie i skanu QR po płatność i historię przejazdów, oparty na prostym design systemie',
        resultLabel: 'Wynik',
        result:
          'Podgląd stacji na żywo z liczbą wolnych rowerów, dzięki czemu użytkownik od razu wie, dokąd iść',
      },
      processLabel: 'Proces',
      process: [
        { title: 'Badania', tags: ['Wywiady', 'Ankieta'] },
        { title: 'Definiowanie', tags: ['Persony', 'User flow'] },
        { title: 'Projekt', tags: ['Wireframes', 'Design system'] },
        { title: 'Testy', tags: ['Prototyp', 'Test użyteczności'] },
      ],
      screensLabel: 'Design system i ekrany',
      lightTheme: 'Jasny motyw',
      darkTheme: 'Ciemny motyw',
    },
    eduOsemka: {
      stats: [
        { value: '4', label: 'wywiady: 2 rodziców i 2 uczniów' },
        { value: '3', label: 'testerów' },
        { value: '2', label: 'role: uczeń i admin' },
        { value: '52', label: 'zaprojektowanych ekranów' },
      ],
      story: {
        problemLabel: 'Problem',
        problem:
          'Ósmoklasiści, rodzice i nauczyciele nie widzieli jasno postępów przed egzaminem, a nauczyciele nie mieli czasu na indywidualny feedback',
        solutionLabel: 'Rozwiązanie',
        solution:
          'Dashboardy dla uczniów i adminów, cotygodniowe testy i feedback od AI do każdej odpowiedzi',
        resultLabel: 'Wynik',
        result:
          'Nauczyciele od razu dostają feedback dla każdego ucznia: mniej sprawdzania, skuteczniejsza nauka',
      },
      processLabel: 'Proces',
      process: [
        { title: 'Badania', tags: ['Wywiady', 'Ankieta'] },
        { title: 'Definiowanie', tags: ['Persony', 'User flow'] },
        { title: 'Projekt', tags: ['Wireframes', 'UI'] },
        { title: 'Prototyp', tags: ['Figma Make', 'AI'] },
      ],
      screensLabel: 'Ekrany',
    },
    commercial: 'PRACA KOMERCYJNA',
    commercialStats: [
      { value: '2', label: 'firmy: Unity iOS i KillaFactory' },
      { value: '6', label: 'aplikacje mobilne i gry' },
      { value: '2+', label: 'lata w zespołach produktowych' },
    ],
    killaFactory: {
      date: '05.2025 – 07.2025',
      title: 'KillaFactory',
      role: 'UI/UX & 2D Designer',
      description: 'UI i grafiki 2D do gier mobilnych',
    },
    soon: 'wkrótce',
    skyfall: {
      description:
        'Fabularna gra detektywistyczna o katastrofie samolotu: czytaj wskazówki i rozwiązuj zagadki, aby iść dalej',
      roleLabel: 'Moja rola',
      role: 'Zaprojektowałam cały flow: 46 ekranów z motywami kolorystycznymi. Dobrałam stylistykę, fonty i kolory; AI użyłam do tekstów i grafik',
      tags: [{ label: 'Figma', icon: 'F' }, { label: 'Mobile' }, { label: 'UI' }],
      linkLabel: 'Zobacz case study',
    },
    unity: {
      date: '09.2024 – 04.2025',
      title: 'Unity iOS',
      role: 'UI/UX & 2D Designer',
      description:
        'UI i grafiki 2D do aplikacji mobilnych oraz wspólna biblioteka komponentów',
    },
    earlier: {
      date: '07.2022 – 11.2023',
      title: 'Co-founder & 2D Designer',
      role: 'Projekty cyfrowe',
      description:
        'Koncepcje produktów, ilustracje 2D i materiały wizualne do własnych projektów',
    },
    ownProjects: { eyebrow: 'Własne projekty', title: 'Postacie, które stworzyliśmy' },
    birdies: {
      eyebrow: 'Własny projekt · NFT',
      title: 'Birdies',
      description:
        'Kolekcja NFT ponad 100 ptaków. Zespół 3 osób. Odpowiadałam za całą warstwę wizualną: styl, postacie i animacje',
    },
    video: 'Wideo',
    animation: 'animacja',
    woodies: {
      eyebrow: 'Własny projekt · NFT',
      title: 'Woodies',
      description:
        'Nasza druga kolekcja NFT na Solanie. Trzy style postaci, ten sam zespół. Ta przyniosła zysk',
    },
    art: {
      eyebrow: 'Ilustracja 2D',
      title: 'Sztuka',
      description:
        'Fan arty (NFT, seriale, filmy) oraz cyfrowe rysunki i animacje na zamówienie',
    },
  },
  uk: {
    hero: {
      eyebrow: 'Досвід / 02',
      title: 'Досвід',
      lead: 'Від перших wireframes до handoff. Досвід у цифрових проєктах, створених разом із розробниками',
    },
    caseStudies: 'КЕЙСИ',
    rowelo: {
      stats: [
        { value: '4', label: 'інтерв’ю з користувачами' },
        { value: '12', label: 'відповідей в опитуванні' },
        { value: '2', label: 'юзабіліті-тести' },
        { value: '126', label: 'спроєктованих екранів' },
      ],
      story: {
        problemLabel: 'Проблема',
        problem:
          'Орендувати міський велосипед у Кракові було складно: люди не знали, де вільний велосипед, і плуталися в кроках оренди',
        solutionLabel: 'Рішення',
        solution:
          'Зрозумілий flow від пошуку на мапі та сканування QR до оплати й історії поїздок на основі простої дизайн-системи',
        resultLabel: 'Результат',
        result:
          'Станції в реальному часі з кількістю вільних велосипедів, тож користувач одразу бачить, куди йти',
      },
      processLabel: 'Процес',
      process: [
        { title: 'Дослідження', tags: ['Інтерв’ю', 'Опитування'] },
        { title: 'Визначення', tags: ['Персони', 'User flow'] },
        { title: 'Дизайн', tags: ['Wireframes', 'Дизайн-система'] },
        { title: 'Тестування', tags: ['Прототип', 'Юзабіліті-тест'] },
      ],
      screensLabel: 'Дизайн-система та екрани',
      lightTheme: 'Світла тема',
      darkTheme: 'Темна тема',
    },
    eduOsemka: {
      stats: [
        { value: '4', label: 'інтерв’ю: 2 батьків і 2 учнів' },
        { value: '3', label: 'тестувальників' },
        { value: '2', label: 'ролі: учень і адмін' },
        { value: '52', label: 'спроєктованих екранів' },
      ],
      story: {
        problemLabel: 'Проблема',
        problem:
          'Восьмикласники, батьки та вчителі не бачили чіткого прогресу підготовки, а вчителі не мали часу на індивідуальний фідбек',
        solutionLabel: 'Рішення',
        solution:
          'Дашборди для учнів і адмінів, щотижневі тести та AI-фідбек до кожної відповіді',
        resultLabel: 'Результат',
        result:
          'Вчителі одразу отримують фідбек щодо кожного учня: менше перевірок, ефективніше навчання',
      },
      processLabel: 'Процес',
      process: [
        { title: 'Дослідження', tags: ['Інтерв’ю', 'Опитування'] },
        { title: 'Визначення', tags: ['Персони', 'User flow'] },
        { title: 'Дизайн', tags: ['Wireframes', 'UI'] },
        { title: 'Прототип', tags: ['Figma Make', 'AI'] },
      ],
      screensLabel: 'Екрани',
    },
    commercial: 'КОМЕРЦІЙНИЙ ДОСВІД',
    commercialStats: [
      { value: '2', label: 'компанії: Unity iOS і KillaFactory' },
      { value: '6', label: 'мобільні застосунки та ігри' },
      { value: '2+', label: 'роки в продуктових командах' },
    ],
    killaFactory: {
      date: '05.2025 – 07.2025',
      title: 'KillaFactory',
      role: 'UI/UX & 2D Designer',
      description: 'UI та 2D-асети для мобільних ігор',
    },
    soon: 'скоро',
    skyfall: {
      description:
        'Сюжетна детективна гра про авіакатастрофу: читай підказки й розв’язуй головоломки, щоб іти далі',
      roleLabel: 'Моя роль',
      role: 'Спроєктувала весь flow: 46 екранів із колірними темами. Обрала візуал, шрифти й кольори; AI використала для текстів і зображень',
      tags: [{ label: 'Figma', icon: 'F' }, { label: 'Мобільний' }, { label: 'UI' }],
      linkLabel: 'Дивитися кейс',
    },
    unity: {
      date: '09.2024 – 04.2025',
      title: 'Unity iOS',
      role: 'UI/UX & 2D Designer',
      description:
        'UI та 2D-асети для мобільних застосунків і спільна бібліотека компонентів',
    },
    earlier: {
      date: '07.2022 – 11.2023',
      title: 'Co-founder & 2D Designer',
      role: 'Цифрові проєкти',
      description:
        'Концепції продуктів, 2D-ілюстрації та візуальні матеріали для власних проєктів',
    },
    ownProjects: { eyebrow: 'Власні проєкти', title: 'Персонажі, яких ми створили' },
    birdies: {
      eyebrow: 'Власний проєкт · NFT',
      title: 'Birdies',
      description:
        'NFT-колекція з понад 100 птахів. Команда з 3 людей. Я відповідала за весь візуал: стиль, персонажів і анімації',
    },
    video: 'Відео',
    animation: 'анімація',
    woodies: {
      eyebrow: 'Власний проєкт · NFT',
      title: 'Woodies',
      description:
        'Наша друга NFT-колекція на Solana. Три стилі персонажів, та сама команда. Ця принесла прибуток',
    },
    art: {
      eyebrow: '2D-ілюстрація',
      title: 'Мистецтво',
      description:
        'Фан-арти (NFT, серіали, фільми), а також цифрові малюнки й анімації на замовлення',
    },
  },
}
