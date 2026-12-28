import type { ArtStoryProps } from '../components/ArtStory.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { LifePathPoint } from '../components/LifePath.tsx'
import type { ProfileHeroProps } from '../components/ProfileHero.tsx'
import type { SkillAreaProps } from '../components/SkillArea.tsx'
import type { Stat } from '../components/Stats.tsx'
import type { TimelineItemProps } from '../components/TimelineItem.tsx'

type Item = Pick<TimelineItemProps, 'date' | 'title' | 'role'>
type Intro = { eyebrow: string; title: string; description: string }

type AboutContent = {
  hero: Omit<ProfileHeroProps, 'photo'>
  path: { title: string; points: Pick<LifePathPoint, 'date' | 'place' | 'description'>[] }
  timeline: {
    title: string
    education: string
    schools: Item[]
    work: string
    jobs: Item[]
  }
  story: Omit<ArtStoryProps, 'media'>
  skills: {
    title: string
    stats: Stat[]
    languages: Intro & { ukrainian: string; polish: string; english: string; native: string }
    areas: Intro & { items: SkillAreaProps[] }
  }
  outside: string
}

/** The names that are the same in every language. */
const designTools = [
  'Figma',
  'Figma Make',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Lightroom',
]
const researchTools = ['FigJam', 'Miro', 'Jira']
const visualTools = ['Midjourney', 'Gemini', 'Fal.ai', 'LoRA']
const codeTools = ['Claude', 'ChatGPT', 'Figma MCP', 'Prompting', 'Vibe coding']

/** The texts of the page, from the EN, PL and UA screens in Figma. */
export const aboutContent: Record<Lang, AboutContent> = {
  en: {
    hero: {
      eyebrow: 'About me',
      title: ['Hi, I’m', 'Kateryna'],
      lead: 'Junior UI/UX designer from Kraków. Art school, IT school, UX at SWPS, and still painting',
      stats: [
        { value: '3', label: 'languages' },
        { value: '3', label: 'schools: art, IT, UX' },
        { value: '2+', label: 'years in product teams' },
      ],
    },
    path: {
      title: 'FROM UKRAINE TO KRAKÓW',
      points: [
        {
          date: '2020',
          place: 'Ukraine',
          description: 'Mykolaiv. Art school and my first drawings',
        },
        {
          date: '2023',
          place: 'IT School GOiT',
          description:
            'UI/UX course and my first projects: CaLose, MindFull, Cafe Carolina',
        },
        {
          date: '2024',
          place: 'Kraków',
          description: 'Moved to study UX Design at SWPS University',
        },
        {
          date: '2024-2025',
          place: 'Unity iOS & KillaFactory',
          description:
            'First commercial work: UI and 2D assets for mobile games and apps',
        },
        {
          date: '2024-2027',
          place: 'SWPS',
          description: 'Started UX Design studies at SWPS University',
        },
        {
          date: 'Today',
          place: 'Looking for a job',
          description: 'Ready for an internship or a junior role in a product team',
        },
      ],
    },
    timeline: {
      title: 'LEARNING & WORK',
      education: 'Education',
      schools: [
        {
          date: '2024 – present',
          title: 'SWPS University',
          role: 'UX Design / Advertising Graphics and Multimedia',
        },
        { date: '2023 – 2024', title: 'IT School GOiT', role: 'UI/UX Design' },
        {
          date: '2020 – 2022',
          title: 'Art school',
          role: 'Children’s Art School, Mykolaiv, Ukraine',
        },
      ],
      work: 'Work',
      jobs: [
        { date: '05.2025 – 07.2025', title: 'KillaFactory', role: 'UI/UX & 2D Designer' },
        { date: '09.2024 – 04.2025', title: 'Unity iOS', role: 'UI/UX & 2D Designer' },
        {
          date: '07.2022 – 11.2023',
          title: 'Own project',
          role: 'Co-founder & 2D Designer',
        },
      ],
    },
    story: {
      eyebrow: 'Art school · Painting',
      title: ['Where it all', 'started'],
      lead: 'From a brush at art school to pixels and screens',
      videoLabel: 'Video',
      steps: [
        {
          title: 'Art school',
          videoTitle: 'Art school · video',
          note: 'I also helped paint murals at the largest zoo in Ukraine, and the mayor of my city gave me a letter of thanks for it. The video is from there',
        },
        { title: 'Painting', videoTitle: 'Painting · video' },
        { title: 'Digital art', videoTitle: 'Digital art · video' },
      ],
    },
    skills: {
      title: 'LANGUAGES & SKILLS',
      stats: [
        { value: '3', label: 'languages I work in' },
        { value: '20', label: 'tools I use daily' },
        { value: '2+', label: 'years in product teams' },
        { value: '7', label: 'AI series created' },
      ],
      languages: {
        eyebrow: 'Languages',
        title: 'Three languages, one team',
        description: 'Polish and English at work, Ukrainian at home',
        ukrainian: 'Ukrainian',
        polish: 'Polish',
        english: 'English',
        native: 'Native',
      },
      areas: {
        eyebrow: 'Skills',
        title: 'Design + AI, every day',
        description: 'From research to a tested prototype, faster with AI',
        items: [
          {
            title: 'Design',
            description: 'Interfaces, visuals and design systems',
            tools: [
              ...designTools,
              'Design system',
              'Wireframes',
              'User stories',
              'IA',
              'MoSCoW',
              'Light & dark theme',
              'Iterations',
            ],
          },
          {
            title: 'Research & UX',
            description: 'From research to a tested prototype',
            tools: [
              'UX Research',
              'Prototyping',
              'WCAG',
              ...researchTools,
              'Interviews',
              'Survey',
              'Desk research',
              'Benchmark',
              'Competitor analysis',
              'Card sorting',
              'Personas',
              'Affinity map',
              'Empathy map',
              'CJM',
              'How Might We',
              'User flow',
              'Usability tests',
              'Heuristic evaluation',
            ],
          },
          {
            title: 'AI · Visual content',
            description:
              'Product photos, characters and a lot of AI video: text to image, image to video and text to video',
            tools: [...visualTools, 'Text to image', 'Image to video', 'Text to video'],
          },
          {
            title: 'AI · Code & prompts',
            description: 'Prompting, vibe coding, connectors',
            tools: codeTools,
          },
        ],
      },
    },
    outside: 'I PHOTOGRAPH EVERYTHING I SEE',
  },
  pl: {
    hero: {
      eyebrow: 'O mnie',
      title: ['Hej, tu', 'Kateryna'],
      lead: 'Junior UI/UX designerka z Krakowa. Szkoła plastyczna, szkoła IT, UX na SWPS. I wciąż maluję',
      stats: [
        { value: '3', label: 'języki' },
        { value: '3', label: 'szkoły: plastyczna, IT, UX' },
        { value: '2+', label: 'lata w zespołach produktowych' },
      ],
    },
    path: {
      title: 'Z UKRAINY DO KRAKOWA',
      points: [
        {
          date: '2020',
          place: 'Ukraina',
          description: 'Mikołajów. Szkoła plastyczna i pierwsze rysunki',
        },
        {
          date: '2023',
          place: 'IT School GOiT',
          description: 'Kurs UI/UX i pierwsze projekty: CaLose, MindFull, Cafe Carolina',
        },
        {
          date: '2024',
          place: 'Kraków',
          description: 'Przeprowadzka na studia UX Design na Uniwersytecie SWPS',
        },
        {
          date: '2024-2025',
          place: 'Unity iOS & KillaFactory',
          description:
            'Pierwsza praca komercyjna: UI i grafiki 2D do gier i aplikacji mobilnych',
        },
        {
          date: '2024-2027',
          place: 'SWPS',
          description: 'Początek studiów UX Design na Uniwersytecie SWPS',
        },
        {
          date: 'Dziś',
          place: 'Szukam pracy',
          description: 'Gotowa na staż lub stanowisko juniorskie w zespole produktowym',
        },
      ],
    },
    timeline: {
      title: 'NAUKA I PRACA',
      education: 'Edukacja',
      schools: [
        {
          date: '2024 – obecnie',
          title: 'Uniwersytet SWPS',
          role: 'UX Design / Grafika reklamowa i multimedia',
        },
        { date: '2023 – 2024', title: 'IT School GOiT', role: 'UI/UX Design' },
        {
          date: '2020 – 2022',
          title: 'Szkoła plastyczna',
          role: 'Dziecięca Szkoła Plastyczna, Mikołajów, Ukraina',
        },
      ],
      work: 'Praca',
      jobs: [
        { date: '05.2025 – 07.2025', title: 'KillaFactory', role: 'UI/UX & 2D Designer' },
        { date: '09.2024 – 04.2025', title: 'Unity iOS', role: 'UI/UX & 2D Designer' },
        {
          date: '07.2022 – 11.2023',
          title: 'Własny projekt',
          role: 'Co-founder & 2D Designer',
        },
      ],
    },
    story: {
      eyebrow: 'Szkoła plastyczna · Malarstwo',
      title: ['Tu wszystko', 'się zaczęło'],
      lead: 'Od pędzla w szkole plastycznej do pikseli i ekranów',
      videoLabel: 'Wideo',
      steps: [
        {
          title: 'Szkoła plastyczna',
          videoTitle: 'Szkoła plastyczna · wideo',
          note: 'Pomagałam też malować murale w największym zoo na Ukrainie, a mer mojego miasta wręczył mi za to podziękowanie. Wideo jest właśnie stamtąd',
        },
        { title: 'Malarstwo', videoTitle: 'Malarstwo · wideo' },
        { title: 'Grafika cyfrowa', videoTitle: 'Grafika cyfrowa · wideo' },
      ],
    },
    skills: {
      title: 'JĘZYKI I UMIEJĘTNOŚCI',
      stats: [
        { value: '3', label: 'języki, w których pracuję' },
        { value: '20', label: 'narzędzi na co dzień' },
        { value: '2+', label: 'lata w zespołach produktowych' },
        { value: '7', label: 'stworzonych serii AI' },
      ],
      languages: {
        eyebrow: 'Języki',
        title: 'Trzy języki, jeden zespół',
        description: 'Polski i angielski w pracy, ukraiński w domu',
        ukrainian: 'Ukraiński',
        polish: 'Polski',
        english: 'Angielski',
        native: 'Ojczysty',
      },
      areas: {
        eyebrow: 'Umiejętności',
        title: 'Design + AI, na co dzień',
        description: 'Od badań do przetestowanego prototypu, szybciej z AI',
        items: [
          {
            title: 'Projekt',
            description: 'Interfejsy, wizualizacje i design systemy',
            tools: [
              ...designTools,
              'Design system',
              'Wireframes',
              'User stories',
              'IA',
              'MoSCoW',
              'Motyw jasny i ciemny',
              'Iteracje',
            ],
          },
          {
            title: 'Research & UX',
            description: 'Od badań do przetestowanego prototypu',
            tools: [
              'UX Research',
              'Prototypowanie',
              'WCAG',
              ...researchTools,
              'Wywiady',
              'Ankieta',
              'Desk research',
              'Benchmark',
              'Analiza konkurencji',
              'Card sorting',
              'Persony',
              'Mapa podobieństw',
              'Mapa empatii',
              'CJM',
              'How Might We',
              'User flow',
              'Testy użyteczności',
              'Ocena heurystyczna',
            ],
          },
          {
            title: 'AI · Treści wizualne',
            description:
              'Zdjęcia produktowe, postacie i dużo wideo AI: tekst w obraz, obraz w wideo i tekst w wideo',
            tools: [...visualTools, 'Tekst w obraz', 'Obraz w wideo', 'Tekst w wideo'],
          },
          {
            title: 'AI · Kod i prompty',
            description: 'Prompting, vibe coding, konektory',
            tools: codeTools,
          },
        ],
      },
    },
    outside: 'FOTOGRAFUJĘ WSZYSTKO, CO WIDZĘ',
  },
  uk: {
    hero: {
      eyebrow: 'Про мене',
      title: ['Привіт, я', 'Катерина'],
      lead: 'Junior UI/UX дизайнерка з Кракова. Художня школа, IT-школа, UX у SWPS. І досі малюю',
      stats: [
        { value: '3', label: 'мови' },
        { value: '3', label: 'школи: художня, IT, UX' },
        { value: '2+', label: 'роки в продуктових командах' },
      ],
    },
    path: {
      title: 'З УКРАЇНИ ДО КРАКОВА',
      points: [
        {
          date: '2020',
          place: 'Україна',
          description: 'Миколаїв. Художня школа й перші малюнки',
        },
        {
          date: '2023',
          place: 'IT School GOiT',
          description: 'Курс UI/UX і перші проєкти: CaLose, MindFull, Cafe Carolina',
        },
        {
          date: '2024',
          place: 'Краків',
          description: 'Переїзд на навчання UX Design в Університеті SWPS',
        },
        {
          date: '2024-2025',
          place: 'Unity iOS & KillaFactory',
          description:
            'Перша комерційна робота: UI та 2D-асети для мобільних ігор і застосунків',
        },
        {
          date: '2024-2027',
          place: 'SWPS',
          description: 'Початок навчання UX Design в Університеті SWPS',
        },
        {
          date: 'Сьогодні',
          place: 'Шукаю роботу',
          description:
            'Готова до стажування або junior-позиції в продуктовій команді',
        },
      ],
    },
    timeline: {
      title: 'НАВЧАННЯ ТА РОБОТА',
      education: 'Освіта',
      schools: [
        {
          date: '2024 – дотепер',
          title: 'Університет SWPS',
          role: 'UX Design / Рекламна графіка та мультимедіа',
        },
        { date: '2023 – 2024', title: 'IT School GOiT', role: 'UI/UX Design' },
        {
          date: '2020 – 2022',
          title: 'Художня школа',
          role: 'Дитяча художня школа, Миколаїв, Україна',
        },
      ],
      work: 'Робота',
      jobs: [
        { date: '05.2025 – 07.2025', title: 'KillaFactory', role: 'UI/UX & 2D Designer' },
        { date: '09.2024 – 04.2025', title: 'Unity iOS', role: 'UI/UX & 2D Designer' },
        {
          date: '07.2022 – 11.2023',
          title: 'Власний проєкт',
          role: 'Co-founder & 2D Designer',
        },
      ],
    },
    story: {
      eyebrow: 'Художня школа · Живопис',
      title: ['Звідки все', 'почалося'],
      lead: 'Від пензля в художній школі до пікселів і екранів',
      videoLabel: 'Відео',
      steps: [
        {
          title: 'Художня школа',
          videoTitle: 'Художня школа · відео',
          note: 'Ще я допомагала розмальовувати стіни в найбільшому зоопарку України, і мер мого міста нагородив мене за це подякою. Відео саме звідти',
        },
        { title: 'Живопис', videoTitle: 'Живопис · відео' },
        { title: 'Цифрове мистецтво', videoTitle: 'Цифровий арт · відео' },
      ],
    },
    skills: {
      title: 'МОВИ ТА НАВИЧКИ',
      stats: [
        { value: '3', label: 'мови, якими я працюю' },
        { value: '20', label: 'інструментів щодня' },
        { value: '2+', label: 'роки в продуктових командах' },
        { value: '7', label: 'створених AI-серій' },
      ],
      languages: {
        eyebrow: 'Мови',
        title: 'Три мови, одна команда',
        description: 'Польська та англійська на роботі, українська вдома',
        ukrainian: 'Українська',
        polish: 'Польська',
        english: 'Англійська',
        native: 'Рідна',
      },
      areas: {
        eyebrow: 'Навички',
        title: 'Дизайн + AI, щодня',
        description: 'Від досліджень до протестованого прототипу, швидше з AI',
        items: [
          {
            title: 'Дизайн',
            description: 'Інтерфейси, візуали та дизайн-системи',
            tools: [
              ...designTools,
              'Дизайн-система',
              'Wireframes',
              'User stories',
              'IA',
              'MoSCoW',
              'Світла й темна тема',
              'Ітерації',
            ],
          },
          {
            title: 'Research & UX',
            description: 'Від досліджень до протестованого прототипу',
            tools: [
              'UX Research',
              'Прототипування',
              'WCAG',
              ...researchTools,
              'Інтерв’ю',
              'Опитування',
              'Desk research',
              'Benchmark',
              'Аналіз конкурентів',
              'Card sorting',
              'Персони',
              'Affinity map',
              'Мапа емпатії',
              'CJM',
              'How Might We',
              'User flow',
              'Юзабіліті-тести',
              'Евристична оцінка',
            ],
          },
          {
            title: 'AI · Візуальний контент',
            description:
              'Продуктові фото, персонажі та багато AI-відео: текст у зображення, зображення у відео й текст у відео',
            tools: [...visualTools, 'Текст у зображення', 'Зображення у відео', 'Текст у відео'],
          },
          {
            title: 'AI · Код і промпти',
            description: 'Промптинг, vibe coding, конектори',
            tools: codeTools,
          },
        ],
      },
    },
    outside: 'ФОТОГРАФУЮ ВСЕ, ЩО БАЧУ',
  },
}
