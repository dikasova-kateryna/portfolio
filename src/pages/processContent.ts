import type { ComparisonItem } from '../components/Comparison.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { ProcessStageProps } from '../components/ProcessStage.tsx'
import type { SkillGroupProps } from '../components/SkillGroup.tsx'
import type { Stat } from '../components/Stats.tsx'

type Stage = Pick<ProcessStageProps, 'title' | 'description' | 'methods' | 'stat'> & {
  /** What AI does in this stage, and which tools. */
  withAi: { description: string; tags: string[] }
}

type ProcessContent = {
  hero: { eyebrow: string; title: string; lead: string }
  heading: string
  stats: Stat[]
  stages: Stage[]
  ai: { eyebrow: string; title: string; description: string }
  skills: Omit<SkillGroupProps, 'number'>[]
  stagesWithAi: string
  loop: { title: string; steps: string[]; note: string }
  faster: string
  comparison: { before: string; after: string; items: ComparisonItem[] }
}

/** The texts of the process page, from the EN, PL and UA screens in Figma. */
export const processContent: Record<Lang, ProcessContent> = {
  en: {
    hero: {
      eyebrow: 'My process / 03',
      title: 'My process',
      lead:
        'Five stages that help me turn a complex problem into a clear, tested solution',
    },
    heading: 'FIVE STEPS',
    stats: [
      { value: '5', label: 'stages from question to tested UI' },
      { value: '20+', label: 'methods and tools I use' },
      { value: '20+', label: 'projects done this way' },
    ],
    stages: [
      {
        title: 'Research',
        description: 'I start by understanding people and the market',
        methods: [
          'Desk research',
          'Benchmark',
          'Competitor analysis',
          'Survey',
          'Interviews',
          'Card sorting',
        ],
        stat: { value: '20+', label: 'interviews' },
        withAi: {
          description:
            'Summaries of articles and reports, first drafts of survey and interview questions',
          tags: ['Claude', 'ChatGPT'],
        },
      },
      {
        title: 'Define',
        description: 'I turn findings into clear problems',
        methods: [
          'Affinity map',
          'Personas',
          'Empathy map',
          'CJM',
          'How Might We',
          'Value proposition',
        ],
        stat: { value: '25+', label: 'personas' },
        withAi: {
          description:
            'Grouping insights and first persona drafts that I check against real data',
          tags: ['Claude', 'FigJam'],
        },
      },
      {
        title: 'Design',
        description: 'From structure to the final UI',
        methods: [
          'User stories',
          'User flow',
          'IA',
          'MoSCoW',
          'Wireframes',
          'Design system',
        ],
        stat: { value: '500+', label: 'screens designed' },
        withAi: {
          description:
            'UX copy, content variants and AI visuals for moodboards and mockups',
          tags: ['Claude', 'Midjourney'],
        },
      },
      {
        title: 'Prototype',
        description: 'I bring the design to life',
        methods: ['Figma prototype', 'Figma Make', 'Claude + Figma MCP'],
        stat: { value: '50+', label: 'prototypes' },
        withAi: {
          description: 'Working prototypes in code straight from Figma',
          tags: ['Figma Make', 'Figma MCP'],
        },
      },
      {
        title: 'Test',
        description: 'I check, learn and improve',
        methods: ['Heuristic evaluation', 'Usability tests', 'Iterations'],
        stat: { value: '15+', label: 'test sessions' },
        withAi: {
          description: 'Test scripts, notes summaries and heuristic checklists',
          tags: ['Claude', 'ChatGPT'],
        },
      },
    ],
    ai: {
      eyebrow: '06 / AI',
      title: 'AI in my process',
      description: 'AI speeds up every stage. The decisions stay mine',
    },
    skills: [
      {
        title: 'AI · Visual content',
        description:
          'Product photos, characters, retouching and a lot of AI video: text to image, image to video and text to video',
        tools: [
          'Midjourney',
          'Gemini',
          'Fal.ai',
          'LoRA',
          'Text to image',
          'Image to video',
          'Text to video',
          'Photoshop',
        ],
      },
      {
        title: 'AI · Code & prompts',
        description: 'Prompting, vibe coding and AI connected to my tools',
        tools: [
          'Claude',
          'ChatGPT',
          'Prompting',
          'Figma MCP',
          'Figma Make',
          'Vibe coding',
        ],
      },
    ],
    stagesWithAi: 'How AI helps in each stage',
    loop: {
      title: 'My AI loop',
      steps: ['Context', 'Prompt', 'Generate', 'Check', 'Refine'],
      note:
        'I give AI the context, check every result against real users and the brief, and only then move on',
    },
    faster: 'What got faster with AI',
    comparison: {
      before: 'BEFORE',
      after: 'WITH AI',
      items: [
        { share: 0.33, value: '3×', label: 'faster from idea to clickable prototype' },
        { share: 0.5, value: '-50%', label: 'less time on visual content' },
        { share: 0.6, value: '15-20 h', label: 'saved every week on routine tasks' },
      ],
    },
  },
  pl: {
    hero: {
      eyebrow: 'Mój proces / 03',
      title: 'Mój proces',
      lead:
        'Pięć etapów, które pomagają mi zamienić złożony problem w jasne, przetestowane rozwiązanie',
    },
    heading: 'PIĘĆ KROKÓW',
    stats: [
      { value: '5', label: 'etapów od pytania do przetestowanego UI' },
      { value: '20+', label: 'metod i narzędzi, których używam' },
      { value: '20+', label: 'projektów zrobionych w ten sposób' },
    ],
    stages: [
      {
        title: 'Badania',
        description: 'Zaczynam od zrozumienia ludzi i rynku',
        methods: [
          'Desk research',
          'Benchmark',
          'Analiza konkurencji',
          'Ankieta',
          'Wywiady',
          'Card sorting',
        ],
        stat: { value: '20+', label: 'wywiadów' },
        withAi: {
          description:
            'Streszczenia artykułów i raportów, pierwsze wersje pytań do ankiet i wywiadów',
          tags: ['Claude', 'ChatGPT'],
        },
      },
      {
        title: 'Definiowanie',
        description: 'Zamieniam wnioski w jasno zdefiniowane problemy',
        methods: [
          'Mapa podobieństw',
          'Persony',
          'Mapa empatii',
          'CJM',
          'How Might We',
          'Propozycja wartości',
        ],
        stat: { value: '25+', label: 'person' },
        withAi: {
          description:
            'Grupowanie insightów i pierwsze szkice person, które weryfikuję na prawdziwych danych',
          tags: ['Claude', 'FigJam'],
        },
      },
      {
        title: 'Projekt',
        description: 'Od struktury do finalnego UI',
        methods: [
          'User stories',
          'User flow',
          'IA',
          'MoSCoW',
          'Wireframes',
          'Design system',
        ],
        stat: { value: '500+', label: 'zaprojektowanych ekranów' },
        withAi: {
          description:
            'UX copy, warianty treści i wizualizacje AI do moodboardów i mockupów',
          tags: ['Claude', 'Midjourney'],
        },
      },
      {
        title: 'Prototyp',
        description: 'Ożywiam projekt',
        methods: ['Prototyp w Figmie', 'Figma Make', 'Claude + Figma MCP'],
        stat: { value: '50+', label: 'prototypów' },
        withAi: {
          description: 'Działające prototypy w kodzie prosto z Figmy',
          tags: ['Figma Make', 'Figma MCP'],
        },
      },
      {
        title: 'Testy',
        description: 'Sprawdzam, uczę się i poprawiam',
        methods: ['Ocena heurystyczna', 'Testy użyteczności', 'Iteracje'],
        stat: { value: '15+', label: 'sesji testowych' },
        withAi: {
          description: 'Scenariusze testów, podsumowania notatek i checklisty heurystyk',
          tags: ['Claude', 'ChatGPT'],
        },
      },
    ],
    ai: {
      eyebrow: '06 / AI',
      title: 'AI w moim procesie',
      description: 'AI przyspiesza każdy etap. Decyzje zostają moje',
    },
    skills: [
      {
        title: 'AI · Treści wizualne',
        description:
          'Zdjęcia produktowe, postacie, retusz i dużo wideo AI: tekst w obraz, obraz w wideo i tekst w wideo',
        tools: [
          'Midjourney',
          'Gemini',
          'Fal.ai',
          'LoRA',
          'Tekst w obraz',
          'Obraz w wideo',
          'Tekst w wideo',
          'Photoshop',
        ],
      },
      {
        title: 'AI · Kod i prompty',
        description: 'Prompting, vibe coding i AI połączone z moimi narzędziami',
        tools: [
          'Claude',
          'ChatGPT',
          'Prompting',
          'Figma MCP',
          'Figma Make',
          'Vibe coding',
        ],
      },
    ],
    stagesWithAi: 'Jak AI pomaga na każdym etapie',
    loop: {
      title: 'Moja pętla AI',
      steps: ['Kontekst', 'Prompt', 'Generowanie', 'Weryfikacja', 'Poprawki'],
      note:
        'Daję AI kontekst, sprawdzam każdy wynik z prawdziwymi użytkownikami i briefem, i dopiero wtedy idę dalej',
    },
    faster: 'Co przyspieszyło dzięki AI',
    comparison: {
      before: 'PRZED',
      after: 'Z AI',
      items: [
        { share: 0.33, value: '3×', label: 'szybciej od pomysłu do klikalnego prototypu' },
        { share: 0.5, value: '-50%', label: 'mniej czasu na treści wizualne' },
        { share: 0.6, value: '15-20 h', label: 'oszczędności tygodniowo na rutynowych zadaniach' },
      ],
    },
  },
  uk: {
    hero: {
      eyebrow: 'Мій процес / 03',
      title: 'Мій процес',
      lead:
        'П’ять етапів, які допомагають мені перетворити складну проблему на зрозуміле, протестоване рішення',
    },
    heading: 'П’ЯТЬ КРОКІВ',
    stats: [
      { value: '5', label: 'етапів від питання до протестованого UI' },
      { value: '20+', label: 'методів та інструментів, які я використовую' },
      { value: '20+', label: 'проєктів, зроблених у такий спосіб' },
    ],
    stages: [
      {
        title: 'Дослідження',
        description: 'Починаю з розуміння людей і ринку',
        methods: [
          'Desk research',
          'Benchmark',
          'Аналіз конкурентів',
          'Опитування',
          'Інтерв’ю',
          'Card sorting',
        ],
        stat: { value: '20+', label: 'інтерв’ю' },
        withAi: {
          description:
            'Підсумки статей і звітів, перші чернетки питань для опитувань та інтерв’ю',
          tags: ['Claude', 'ChatGPT'],
        },
      },
      {
        title: 'Визначення',
        description: 'Перетворюю висновки на чіткі проблеми',
        methods: [
          'Affinity map',
          'Персони',
          'Мапа емпатії',
          'CJM',
          'How Might We',
          'Ціннісна пропозиція',
        ],
        stat: { value: '25+', label: 'персон' },
        withAi: {
          description:
            'Групування інсайтів і перші чернетки персон, які я перевіряю на реальних даних',
          tags: ['Claude', 'FigJam'],
        },
      },
      {
        title: 'Дизайн',
        description: 'Від структури до фінального UI',
        methods: [
          'User stories',
          'User flow',
          'IA',
          'MoSCoW',
          'Wireframes',
          'Дизайн-система',
        ],
        stat: { value: '500+', label: 'спроєктованих екранів' },
        withAi: {
          description:
            'UX-тексти, варіанти контенту та AI-візуали для мудбордів і мокапів',
          tags: ['Claude', 'Midjourney'],
        },
      },
      {
        title: 'Прототип',
        description: 'Оживлюю дизайн',
        methods: ['Прототип у Figma', 'Figma Make', 'Claude + Figma MCP'],
        stat: { value: '50+', label: 'прототипів' },
        withAi: {
          description: 'Робочі прототипи в коді прямо з Figma',
          tags: ['Figma Make', 'Figma MCP'],
        },
      },
      {
        title: 'Тестування',
        description: 'Перевіряю, вчуся та покращую',
        methods: ['Евристична оцінка', 'Юзабіліті-тести', 'Ітерації'],
        stat: { value: '15+', label: 'тестових сесій' },
        withAi: {
          description: 'Сценарії тестів, підсумки нотаток і евристичні чек-листи',
          tags: ['Claude', 'ChatGPT'],
        },
      },
    ],
    ai: {
      eyebrow: '06 / AI',
      title: 'AI в моєму процесі',
      description: 'AI пришвидшує кожен етап. Рішення залишаються за мною',
    },
    skills: [
      {
        title: 'AI · Візуальний контент',
        description:
          'Продуктові фото, персонажі, ретуш і багато AI-відео: текст у зображення, зображення у відео й текст у відео',
        tools: [
          'Midjourney',
          'Gemini',
          'Fal.ai',
          'LoRA',
          'Текст у зображення',
          'Зображення у відео',
          'Текст у відео',
          'Photoshop',
        ],
      },
      {
        title: 'AI · Код і промпти',
        description: 'Промптинг, vibe coding і AI, підключений до моїх інструментів',
        tools: [
          'Claude',
          'ChatGPT',
          'Prompting',
          'Figma MCP',
          'Figma Make',
          'Vibe coding',
        ],
      },
    ],
    stagesWithAi: 'Як AI допомагає на кожному етапі',
    loop: {
      title: 'Мій AI-цикл',
      steps: ['Контекст', 'Промпт', 'Генерація', 'Перевірка', 'Правки'],
      note:
        'Даю AI контекст, перевіряю кожен результат на реальних користувачах і брифі, і лише тоді рухаюся далі',
    },
    faster: 'Що пришвидшилось завдяки AI',
    comparison: {
      before: 'ДО',
      after: 'З AI',
      items: [
        { share: 0.33, value: '3×', label: 'швидше від ідеї до клікабельного прототипу' },
        { share: 0.5, value: '-50%', label: 'менше часу на візуальний контент' },
        { share: 0.6, value: '15-20 год', label: 'економії щотижня на рутинних задачах' },
      ],
    },
  },
}
