import type { CollectionFolderProps, FolderTexts } from '../components/CollectionFolder.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { Stat } from '../components/Stats.tsx'
import type { CollectionKind } from './graphicsImages.ts'

type GraphicsContent = {
  hero: { eyebrow: string; title: string; lead: string }
  stats: Stat[]
  filters: Record<'all' | CollectionKind, string>
  video: string
  link: string
  folder: FolderTexts
  collections: Pick<CollectionFolderProps, 'title' | 'description'>[]
}

/** The texts of the graphics page, from the EN, PL and UA screens in Figma. */
export const graphicsContent: Record<Lang, GraphicsContent> = {
  en: {
    hero: {
      eyebrow: 'Graphics & AI / 04',
      title: 'Graphics & AI',
      lead:
        'Posters, illustrations, photography and AI experiments. This is where I train my eye and look for new forms',
    },
    stats: [
      { value: '7', label: 'AI series' },
      { value: '2', label: 'AI product videos' },
      { value: '50+', label: '2D illustrations' },
      { value: '5+', label: 'posters & covers' },
    ],
    filters: {
      all: 'All',
      ai: 'AI visuals',
      posters: 'Posters',
      illustration: '2D illustration',
      photography: 'Photography',
    },
    video: 'AI video',
    link: 'View on Behance',
    folder: {
      packed: (count) => `${count} photos · zip`,
      unpacked: 'Unpacked',
      zip: 'Zip back',
      slotTitle: (count) => `${count} photos are packed in the folder`,
      click: {
        unzip: 'Click to unzip',
        slot: 'Click the folder to unzip them here',
        scroll: 'drag or scroll',
      },
      tap: {
        unzip: 'Tap to unzip',
        slot: 'Tap the folder to unzip them here',
        scroll: 'swipe',
      },
    },
    collections: [
      {
        title: 'Editorial Jewelry',
        description:
          'Editorial visuals that could work in a real jewelry campaign. One reference sets the product, another sets style and light, so the whole series reads as one campaign',
      },
      {
        title: 'Lipstick: still to motion',
        description:
          'Starting from a real product photo, I generated a series of product shots and animated them into a short video. Design, colour and light stay the same from still to motion',
      },
      {
        title: 'Coffee & Vinyl',
        description:
          'A 14-second brand-free product film in three steps: Beans, Stir, Ready. One hero frame kept the turntable, materials and light consistent, and every clip was animated with a locked camera',
      },
      {
        title: 'LoRA Photoshoot',
        description:
          'Realistic portraits without a physical photoshoot, made with a LoRA model I trained on 50 curated photos. Testing showed what gives the strongest likeness, and those findings became fixed rules for every shoot',
      },
      {
        title: 'Black & White Marionettes',
        description:
          'Two original characters, a black and a white marionette, kept identical across a series of dance scenes. A fixed character reference holds the design, while each frame gets its own pose reference',
      },
      {
        title: 'Material & Light',
        description:
          'A study of a semi-transparent pearl material across poses, lighting setups and macro shots. The same two-reference logic keeps material and form consistent while light and pose change',
      },
      {
        title: 'Photoshop Retouching',
        description:
          'An AI portrait brought to a professional finish in Photoshop. Frequency separation evens out the skin while keeping its texture, and every fix is checked against the original likeness',
      },
      {
        title: 'Posters & covers',
        description:
          'Posters and covers drawn in Adobe Illustrator and finished in Photoshop. Practice in bold colour, typography and composition that reads at a glance',
      },
      {
        title: 'Characters',
        description:
          'Hand-drawn digital characters. Inspired by heroes I love, I created my own characters, drew fan art and made art for NFT collections',
      },
      {
        title: 'Photography & composition',
        description:
          'Selected works from my photography course at SWPS University: technical experiments, product shots and portraits. Light, composition and mood, edited in Lightroom and Photoshop',
      },
    ],
  },
  pl: {
    hero: {
      eyebrow: 'Grafika i AI / 04',
      title: 'Grafika i AI',
      lead:
        'Plakaty, ilustracje, fotografia i eksperymenty z AI. Tu ćwiczę oko i szukam nowych form',
    },
    stats: [
      { value: '7', label: 'serii AI' },
      { value: '2', label: 'produktowych wideo AI' },
      { value: '50+', label: 'ilustracji 2D' },
      { value: '5+', label: 'plakatów i okładek' },
    ],
    filters: {
      all: 'Wszystko',
      ai: 'Wizualizacje AI',
      posters: 'Plakaty',
      illustration: 'Ilustracja 2D',
      photography: 'Fotografia',
    },
    video: 'Wideo AI',
    link: 'Zobacz na Behance',
    folder: {
      packed: (count) => `${count} ${count < 5 ? 'zdjęcia' : 'zdjęć'} · zip`,
      unpacked: 'Rozpakowane',
      zip: 'Spakuj z powrotem',
      slotTitle: (count) =>
        count < 5
          ? `${count} zdjęcia czekają w folderze`
          : `${count} zdjęć czeka w folderze`,
      click: {
        unzip: 'Kliknij, by rozpakować',
        slot: 'Kliknij folder, by je tu rozpakować',
        scroll: 'przeciągnij lub przewiń',
      },
      tap: {
        unzip: 'Dotknij, by rozpakować',
        slot: 'Dotknij folderu, by je tu rozpakować',
        scroll: 'przesuń',
      },
    },
    collections: [
      {
        title: 'Editorial Jewelry',
        description:
          'Zdjęcia biżuterii, które mogłyby trafić do prawdziwej kampanii. Jedna referencja wyznacza produkt, druga styl i światło, więc cała seria działa jak jedna kampania',
      },
      {
        title: 'Szminka: od zdjęcia do ruchu',
        description:
          'Z prawdziwego zdjęcia produktu wygenerowałam serię ujęć i ożywiłam je w krótkim wideo. Projekt, kolor i światło zostają te same od zdjęcia do ruchu',
      },
      {
        title: 'Coffee & Vinyl',
        description:
          '14-sekundowy film produktowy bez marki w trzech krokach: ziarna, mieszanie, gotowe. Jedna kluczowa klatka trzymała gramofon, materiały i światło, a każdy klip animowałam przy nieruchomej kamerze',
      },
      {
        title: 'Sesja LoRA',
        description:
          'Realistyczne portrety bez prawdziwej sesji, zrobione na modelu LoRA wytrenowanym na 50 wybranych zdjęciach. Testy pokazały, co daje największe podobieństwo, i te wnioski stały się zasadami każdej sesji',
      },
      {
        title: 'Czarno-białe marionetki',
        description:
          'Dwie autorskie postacie, czarna i biała marionetka, identyczne w całej serii tanecznych scen. Stała referencja postaci trzyma projekt, a każda klatka ma własną referencję pozy',
      },
      {
        title: 'Materiał i światło',
        description:
          'Studium półprzezroczystego, perłowego materiału w różnych pozach, światłach i ujęciach makro. Ta sama logika dwóch referencji trzyma materiał i formę, gdy zmienia się światło i poza',
      },
      {
        title: 'Retusz w Photoshopie',
        description:
          'Portret AI dopracowany w Photoshopie do profesjonalnego poziomu. Separacja częstotliwości wyrównuje skórę bez utraty tekstury, a każdą poprawkę sprawdzam z oryginalnym podobieństwem',
      },
      {
        title: 'Plakaty i okładki',
        description:
          'Plakaty i okładki narysowane w Adobe Illustrator i dopracowane w Photoshopie. Ćwiczenie z mocnego koloru, typografii i kompozycji, która działa od pierwszego spojrzenia',
      },
      {
        title: 'Postacie',
        description:
          'Ręcznie rysowane postacie cyfrowe. Inspirowałam się ulubionymi bohaterami, tworzyłam własne postacie, rysowałam fan arty i grafiki do kolekcji NFT',
      },
      {
        title: 'Fotografia i kompozycja',
        description:
          'Wybrane prace z kursu fotografii na Uniwersytecie SWPS: eksperymenty techniczne, zdjęcia produktowe i portrety. Światło, kompozycja i nastrój, obróbka w Lightroomie i Photoshopie',
      },
    ],
  },
  uk: {
    hero: {
      eyebrow: 'Графіка та AI / 04',
      title: 'Графіка та AI',
      lead:
        'Постери, ілюстрації, фотографія та експерименти з AI. Тут я тренюю око й шукаю нові форми',
    },
    stats: [
      { value: '7', label: 'AI-серій' },
      { value: '2', label: 'продуктових AI-відео' },
      { value: '50+', label: '2D-ілюстрацій' },
      { value: '5+', label: 'постерів і обкладинок' },
    ],
    filters: {
      all: 'Усе',
      ai: 'AI-візуали',
      posters: 'Постери',
      illustration: '2D-ілюстрація',
      photography: 'Фотографія',
    },
    video: 'AI-відео',
    link: 'Дивитися на Behance',
    folder: {
      packed: (count) => `${count} фото · zip`,
      unpacked: 'Розпаковано',
      zip: 'Запакувати назад',
      slotTitle: (count) => `${count} фото чекають у папці`,
      click: {
        unzip: 'Натисни, щоб розпакувати',
        slot: 'Натисни на папку, щоб розпакувати їх тут',
        scroll: 'перетягни або прокрути',
      },
      tap: {
        unzip: 'Торкнись, щоб розпакувати',
        slot: 'Торкнись папки, щоб розпакувати їх тут',
        scroll: 'гортай',
      },
    },
    collections: [
      {
        title: 'Editorial Jewelry',
        description:
          'Візуали прикрас, які могли б піти в реальну кампанію. Один референс задає продукт, другий стиль і світло, тож уся серія працює як одна кампанія',
      },
      {
        title: 'Помада: від фото до руху',
        description:
          'З реального фото продукту я згенерувала серію кадрів і оживила їх у короткому відео. Дизайн, колір і світло лишаються тими самими від фото до руху',
      },
      {
        title: 'Coffee & Vinyl',
        description:
          '14-секундний продуктовий ролик без бренду в три кроки: зерна, помішування, готово. Один ключовий кадр тримав програвач, матеріали й світло, а кожен кліп я анімувала зі статичною камерою',
      },
      {
        title: 'LoRA-фотосесія',
        description:
          'Реалістичні портрети без справжньої фотосесії, зроблені на LoRA-моделі, яку я натренувала на 50 відібраних фото. Тести показали, що дає найбільшу схожість, і ці висновки стали правилами для кожної зйомки',
      },
      {
        title: 'Чорно-білі маріонетки',
        description:
          'Два авторські персонажі, чорна й біла маріонетки, однакові в усій серії танцювальних сцен. Сталий референс персонажа тримає дизайн, а кожен кадр має власний референс пози',
      },
      {
        title: 'Матеріал і світло',
        description:
          'Етюд напівпрозорого перлового матеріалу в різних позах, світлі та макрокадрах. Та сама логіка двох референсів тримає матеріал і форму, коли змінюються світло й поза',
      },
      {
        title: 'Ретуш у Photoshop',
        description:
          'AI-портрет, доведений у Photoshop до професійного рівня. Частотне розкладання вирівнює шкіру без втрати текстури, а кожну правку я звіряю з оригінальною схожістю',
      },
      {
        title: 'Постери та обкладинки',
        description:
          'Постери та обкладинки, намальовані в Adobe Illustrator і доведені в Photoshop. Робота з яскравим кольором, типографікою та композицією, яка читається з першого погляду',
      },
      {
        title: 'Персонажі',
        description:
          'Цифрові персонажі, намальовані від руки. Надихаючись улюбленими героями, я створювала власних персонажів, малювала фан-арти й робила арт для NFT-колекцій',
      },
      {
        title: 'Фотографія та композиція',
        description:
          'Вибрані роботи з курсу фотографії в Університеті SWPS: технічні експерименти, предметна зйомка та портрети. Світло, композиція й настрій, обробка в Lightroom і Photoshop',
      },
    ],
  },
}
