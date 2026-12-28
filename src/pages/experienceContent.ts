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
          'Kraków has no public city bike rental: there are e-scooters, but no bikes. ROWELO is a concept of a brand that could work in Kraków and other cities',
        solutionLabel: 'Solution',
        solution:
          'A bike rental app based on a competitor analysis: I found weak spots in existing apps and fixed them in a clear flow from map search and QR scan to payment and ride history',
        resultLabel: 'Result',
        result:
          'Real-time station view with the number of free bikes, so users instantly see where to go',
      },
      processLabel: 'Process',
      process: [
        {
          title: 'Research',
          tags: [
            'Interviews',
            'Survey',
            'Desk research',
            'Benchmark',
            'Competitor analysis',
            'Card sorting',
          ],
        },
        {
          title: 'Define',
          tags: [
            'Personas',
            'User flow',
            'Affinity map',
            'Empathy map',
            'CJM',
            'How Might We',
          ],
        },
        {
          title: 'Design',
          tags: [
            'Wireframes',
            'Design system',
            'User stories',
            'IA',
            'MoSCoW',
            'Light & dark theme',
          ],
        },
        {
          title: 'Test',
          tags: [
            'Prototype',
            'Usability test',
            'Heuristic evaluation',
            'Iterations',
            'Claude + Figma MCP',
          ],
        },
      ],
      screensLabel: 'Design system & screens',
      lightTheme: 'Light theme',
      darkTheme: 'Dark theme',
    },
    eduOsemka: {
      stats: [
        { value: '4', label: 'interviews: 2 parents & 2 students' },
        { value: '3', label: 'testers' },
        { value: '3', label: 'subjects with weekly AI-graded tests' },
        { value: '52', label: 'screens designed' },
      ],
      story: {
        problemLabel: 'The problem',
        problem:
          '8th graders need better results and stronger exam preparation. Teachers and parents should see all progress together, and teachers shouldn’t get extra work',
        solutionLabel: 'Solution',
        solution:
          'A student dashboard, weekly tests and AI feedback on every answer. The system assigns tests, grades them and sends reminders on its own',
        resultLabel: 'Result',
        result:
          'Teachers and parents see the whole progress together, and AI gives instant feedback, so teachers spend less time checking and students learn more effectively',
      },
      processLabel: 'Process',
      process: [
        {
          title: 'Research',
          tags: [
            'Interviews',
            'Survey',
            'Desk research',
            'Benchmark',
            'Competitor analysis',
            'Card sorting',
          ],
        },
        {
          title: 'Define',
          tags: [
            'Personas',
            'User flow',
            'Affinity map',
            'Empathy map',
            'CJM',
            'How Might We',
          ],
        },
        {
          title: 'Design',
          tags: [
            'Wireframes',
            'UI',
            'Design system',
            'User stories',
            'IA',
            'MoSCoW',
          ],
        },
        {
          title: 'Prototype',
          tags: [
            'Figma Make',
            'AI',
            'Figma prototype',
            'Usability test',
            'Iterations',
          ],
        },
      ],
      screensLabel: 'Screens',
    },
    commercial: 'COMMERCIAL EXPERIENCE',
    commercialStats: [
      { value: '2', label: 'companies: Unity iOS & KillaFactory' },
      { value: '20+', label: 'mobile apps & games' },
      { value: '2+', label: 'years in product teams' },
    ],
    killaFactory: {
      date: '05.2025 – 07.2025',
      title: 'KillaFactory',
      role: 'UI/UX & 2D Designer',
      description:
        'UI and 2D assets for mobile games. I designed flows and final screens in Figma, prepared assets for developers and worked with the team on regular calls',
    },
    soon: 'soon',
    skyfall: {
      description:
        'A story-driven detective game about a plane crash: read the clues and solve puzzles to move on',
      roleLabel: 'My role',
      role: 'Designed the full flow: 46 screens with colour themes. Chose visuals, fonts and colours; used AI for texts and images. Worked closely with developers and the team, with regular calls on tasks and progress',
      tags: ['Figma', 'Mobile', 'UI'],
      linkLabel: 'View case study',
    },
    unity: {
      date: '09.2024 – 04.2025',
      title: 'Unity iOS',
      role: 'UI/UX & 2D Designer',
      description:
        'UI and 2D assets for mobile apps, plus a shared component library. I worked from wireframes to final UI in Figma and built clickable prototypes and components that sped up handoff for developers',
    },
    earlier: {
      date: '07.2022 – 11.2023',
      title: 'Co-founder & 2D Designer',
      role: 'Digital projects',
      description:
        'Product concepts, 2D illustrations and visual materials for my own projects. In a team of 3 I owned all visuals of our NFT collections: style, characters and animations, from idea to release',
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
          'W Krakowie nie ma publicznej wypożyczalni rowerów miejskich: są hulajnogi, ale brak rowerów. ROWELO to koncepcja marki, która mogłaby działać w Krakowie i innych miastach',
        solutionLabel: 'Rozwiązanie',
        solution:
          'Aplikacja do wypożyczania rowerów oparta na analizie konkurencji: znalazłam słabe punkty istniejących aplikacji i poprawiłam je w jasnym flow od mapy i skanu QR po płatność i historię przejazdów',
        resultLabel: 'Wynik',
        result:
          'Podgląd stacji na żywo z liczbą wolnych rowerów, dzięki czemu użytkownik od razu wie, dokąd iść',
      },
      processLabel: 'Proces',
      process: [
        {
          title: 'Badania',
          tags: [
            'Wywiady',
            'Ankieta',
            'Desk research',
            'Benchmark',
            'Analiza konkurencji',
            'Card sorting',
          ],
        },
        {
          title: 'Definiowanie',
          tags: [
            'Persony',
            'User flow',
            'Mapa podobieństw',
            'Mapa empatii',
            'CJM',
            'How Might We',
          ],
        },
        {
          title: 'Projekt',
          tags: [
            'Wireframes',
            'Design system',
            'User stories',
            'IA',
            'MoSCoW',
            'Motyw jasny i ciemny',
          ],
        },
        {
          title: 'Testy',
          tags: [
            'Prototyp',
            'Test użyteczności',
            'Ocena heurystyczna',
            'Iteracje',
            'Claude + Figma MCP',
          ],
        },
      ],
      screensLabel: 'Design system i ekrany',
      lightTheme: 'Jasny motyw',
      darkTheme: 'Ciemny motyw',
    },
    eduOsemka: {
      stats: [
        { value: '4', label: 'wywiady: 2 rodziców i 2 uczniów' },
        { value: '3', label: 'testerów' },
        { value: '3', label: 'przedmioty z testami sprawdzanymi przez AI' },
        { value: '52', label: 'zaprojektowanych ekranów' },
      ],
      story: {
        problemLabel: 'Problem',
        problem:
          'Ósmoklasiści potrzebują lepszych wyników i lepszego przygotowania do egzaminu. Nauczyciele i rodzice powinni razem widzieć cały postęp, a nauczyciele nie powinni mieć więcej pracy',
        solutionLabel: 'Rozwiązanie',
        solution:
          'Dashboard ucznia, cotygodniowe testy i feedback od AI do każdej odpowiedzi. System sam przydziela testy, sprawdza je i wysyła przypomnienia',
        resultLabel: 'Wynik',
        result:
          'Nauczyciele i rodzice widzą razem cały postęp, a AI daje natychmiastowy feedback, więc nauczyciele mniej sprawdzają, a uczniowie uczą się skuteczniej',
      },
      processLabel: 'Proces',
      process: [
        {
          title: 'Badania',
          tags: [
            'Wywiady',
            'Ankieta',
            'Desk research',
            'Benchmark',
            'Analiza konkurencji',
            'Card sorting',
          ],
        },
        {
          title: 'Definiowanie',
          tags: [
            'Persony',
            'User flow',
            'Mapa podobieństw',
            'Mapa empatii',
            'CJM',
            'How Might We',
          ],
        },
        {
          title: 'Projekt',
          tags: [
            'Wireframes',
            'UI',
            'Design system',
            'User stories',
            'IA',
            'MoSCoW',
          ],
        },
        {
          title: 'Prototyp',
          tags: [
            'Figma Make',
            'AI',
            'Prototyp w Figmie',
            'Test użyteczności',
            'Iteracje',
          ],
        },
      ],
      screensLabel: 'Ekrany',
    },
    commercial: 'PRACA KOMERCYJNA',
    commercialStats: [
      { value: '2', label: 'firmy: Unity iOS i KillaFactory' },
      { value: '20+', label: 'aplikacje mobilne i gry' },
      { value: '2+', label: 'lata w zespołach produktowych' },
    ],
    killaFactory: {
      date: '05.2025 – 07.2025',
      title: 'KillaFactory',
      role: 'UI/UX & 2D Designer',
      description:
        'UI i grafiki 2D do gier mobilnych. Projektowałam flow i finalne ekrany w Figmie, przygotowywałam assety dla developerów i pracowałam z zespołem na regularnych callach',
    },
    soon: 'wkrótce',
    skyfall: {
      description:
        'Fabularna gra detektywistyczna o katastrofie samolotu: czytaj wskazówki i rozwiązuj zagadki, aby iść dalej',
      roleLabel: 'Moja rola',
      role: 'Zaprojektowałam cały flow: 46 ekranów z motywami kolorystycznymi. Dobrałam stylistykę, fonty i kolory; AI użyłam do tekstów i grafik. Ściśle współpracowałam z developerami i zespołem, mieliśmy regularne calle o zadaniach i postępach',
      tags: ['Figma', 'Mobile', 'UI'],
      linkLabel: 'Zobacz case study',
    },
    unity: {
      date: '09.2024 – 04.2025',
      title: 'Unity iOS',
      role: 'UI/UX & 2D Designer',
      description:
        'UI i grafiki 2D do aplikacji mobilnych oraz wspólna biblioteka komponentów. Pracowałam od wireframe’ów po finalne UI w Figmie, tworzyłam klikalne prototypy i komponenty, które przyspieszyły handoff dla developerów',
    },
    earlier: {
      date: '07.2022 – 11.2023',
      title: 'Co-founder & 2D Designer',
      role: 'Projekty cyfrowe',
      description:
        'Koncepcje produktów, ilustracje 2D i materiały wizualne do własnych projektów. W zespole 3 osób odpowiadałam za całą stronę wizualną kolekcji NFT: styl, postacie i animacje, od pomysłu po premierę',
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
          'У Кракові немає публічного прокату міських велосипедів: є самокати, але велосипедів немає. ROWELO це концепція бренду, який міг би працювати в Кракові та інших містах',
        solutionLabel: 'Рішення',
        solution:
          'Застосунок для оренди велосипедів на основі аналізу конкурентів: я знайшла слабкі місця в наявних застосунках і виправила їх у зрозумілому flow від мапи та сканування QR до оплати й історії поїздок',
        resultLabel: 'Результат',
        result:
          'Станції в реальному часі з кількістю вільних велосипедів, тож користувач одразу бачить, куди йти',
      },
      processLabel: 'Процес',
      process: [
        {
          title: 'Дослідження',
          tags: [
            'Інтерв’ю',
            'Опитування',
            'Desk research',
            'Benchmark',
            'Аналіз конкурентів',
            'Card sorting',
          ],
        },
        {
          title: 'Визначення',
          tags: [
            'Персони',
            'User flow',
            'Affinity map',
            'Мапа емпатії',
            'CJM',
            'How Might We',
          ],
        },
        {
          title: 'Дизайн',
          tags: [
            'Wireframes',
            'Дизайн-система',
            'User stories',
            'IA',
            'MoSCoW',
            'Світла й темна тема',
          ],
        },
        {
          title: 'Тестування',
          tags: [
            'Прототип',
            'Юзабіліті-тест',
            'Евристична оцінка',
            'Ітерації',
            'Claude + Figma MCP',
          ],
        },
      ],
      screensLabel: 'Дизайн-система та екрани',
      lightTheme: 'Світла тема',
      darkTheme: 'Темна тема',
    },
    eduOsemka: {
      stats: [
        { value: '4', label: 'інтерв’ю: 2 батьків і 2 учнів' },
        { value: '3', label: 'тестувальників' },
        { value: '3', label: 'предмети з тестами, які перевіряє AI' },
        { value: '52', label: 'спроєктованих екранів' },
      ],
      story: {
        problemLabel: 'Проблема',
        problem:
          'Восьмикласникам потрібні кращі результати й краща підготовка до іспиту. Вчителі та батьки мають бачити весь прогрес разом, а вчителі не мають отримувати більше роботи',
        solutionLabel: 'Рішення',
        solution:
          'Дашборд учня, щотижневі тести та AI-фідбек до кожної відповіді. Система сама призначає тести, перевіряє їх і надсилає нагадування',
        resultLabel: 'Результат',
        result:
          'Вчителі й батьки бачать весь прогрес разом, а AI дає миттєвий фідбек, тож вчителі менше перевіряють, а учні вчаться ефективніше',
      },
      processLabel: 'Процес',
      process: [
        {
          title: 'Дослідження',
          tags: [
            'Інтерв’ю',
            'Опитування',
            'Desk research',
            'Benchmark',
            'Аналіз конкурентів',
            'Card sorting',
          ],
        },
        {
          title: 'Визначення',
          tags: [
            'Персони',
            'User flow',
            'Affinity map',
            'Мапа емпатії',
            'CJM',
            'How Might We',
          ],
        },
        {
          title: 'Дизайн',
          tags: [
            'Wireframes',
            'UI',
            'Дизайн-система',
            'User stories',
            'IA',
            'MoSCoW',
          ],
        },
        {
          title: 'Прототип',
          tags: [
            'Figma Make',
            'AI',
            'Прототип у Figma',
            'Юзабіліті-тест',
            'Ітерації',
          ],
        },
      ],
      screensLabel: 'Екрани',
    },
    commercial: 'КОМЕРЦІЙНИЙ ДОСВІД',
    commercialStats: [
      { value: '2', label: 'компанії: Unity iOS і KillaFactory' },
      { value: '20+', label: 'мобільні застосунки та ігри' },
      { value: '2+', label: 'роки в продуктових командах' },
    ],
    killaFactory: {
      date: '05.2025 – 07.2025',
      title: 'KillaFactory',
      role: 'UI/UX & 2D Designer',
      description:
        'UI та 2D-асети для мобільних ігор. Проєктувала flow і фінальні екрани у Figma, готувала асети для розробників і працювала з командою на регулярних дзвінках',
    },
    soon: 'скоро',
    skyfall: {
      description:
        'Сюжетна детективна гра про авіакатастрофу: читай підказки й розв’язуй головоломки, щоб іти далі',
      roleLabel: 'Моя роль',
      role: 'Спроєктувала весь flow: 46 екранів із колірними темами. Обрала візуал, шрифти й кольори; AI використала для текстів і зображень. Тісно працювала з розробниками й командою, у нас були регулярні дзвінки щодо задач і прогресу',
      tags: ['Figma', 'Мобільний', 'UI'],
      linkLabel: 'Дивитися кейс',
    },
    unity: {
      date: '09.2024 – 04.2025',
      title: 'Unity iOS',
      role: 'UI/UX & 2D Designer',
      description:
        'UI та 2D-асети для мобільних застосунків і спільна бібліотека компонентів. Працювала від вайрфреймів до фінального UI у Figma, робила клікабельні прототипи й компоненти, які пришвидшили handoff для розробників',
    },
    earlier: {
      date: '07.2022 – 11.2023',
      title: 'Co-founder & 2D Designer',
      role: 'Цифрові проєкти',
      description:
        'Концепції продуктів, 2D-ілюстрації та візуальні матеріали для власних проєктів. У команді з 3 людей я відповідала за весь візуал наших NFT-колекцій: стиль, персонажів і анімації, від ідеї до релізу',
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
