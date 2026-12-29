import type { AboutSectionProps } from '../components/AboutSection.tsx'
import type { ContactSectionProps } from '../components/ContactSection.tsx'
import type { HeroProps } from '../components/Hero.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { ProjectBlockProps } from '../components/ProjectBlock.tsx'
import type { WorksFolderTexts } from '../components/WorksFolder.tsx'

type Project = Omit<ProjectBlockProps, 'layout' | 'title' | 'href' | 'newTab' | 'children'>
type Work = { title: string; category: string }

type HomeContent = {
  hero: Omit<HeroProps, 'lang' | 'projectsHref' | 'name' | 'role'>
  selectedWork: string
  rowelo: Project
  eduOsemka: Project
  slogan: string[]
  skills: string[]
  beyondUi: string
  birdies: { eyebrow: string; description: string }
  woodies: { eyebrow: string; description: string }
  worksFolder: WorksFolderTexts
  chasingWaves: Work
  aiContent: Work
  stillLife: Work
  about: Omit<AboutSectionProps, 'lang' | 'href'>
  contact: Omit<ContactSectionProps, 'lang'>
}

export const behance = {
  rowelo: 'https://www.behance.net/gallery/255545545/ROWELO-bike-rental-app',
  eduOsemka:
    'https://www.behance.net/gallery/260663815/EduOsemka-exam-prep-platform-for-8th-graders',
  aiContent: 'https://www.behance.net/gallery/259021801/AI-Visual-Content-Portfolio',
  stillLife:
    'https://www.behance.net/gallery/253131897/Photography-Studies-Visual-Storytelling',
}

/** Works shown on other pages of the site. The experience page needs
    id="birdies" and id="woodies", the graphics page id="posters". */
export const workPages = {
  birdies: '/doswiadczenie#birdies',
  woodies: '/doswiadczenie#woodies',
  chasingWaves: '/grafika-i-ai#posters',
}

/** The texts of the home page, from the EN, PL and UA screens in Figma. */
export const homeContent: Record<Lang, HomeContent> = {
  en: {
    hero: {
      slogan: 'Think. Design.',
      paintedWord: 'Paint.',
      projects: 'See projects',
    },
    selectedWork: 'SELECTED WORK',
    rowelo: {
      eyebrow: '01 · MOBILE APP',
      description: 'City bike rental in Kraków',
      facts: [
        { label: 'My role', value: 'UX/UI Designer' },
        { label: 'Team', value: '2 designers' },
        { label: 'Year', value: '2025 - 2026' },
      ],
      tags: ['Research', 'Design system', 'Prototype'],
      linkLabel: 'View case study',
    },
    eduOsemka: {
      eyebrow: '02 · WEB PLATFORM',
      description: 'Exam prep for Polish 8th graders',
      facts: [
        { label: 'My role', value: 'UX/UI Designer' },
        { label: 'Team', value: 'Solo' },
        { label: 'Year', value: '2026' },
      ],
      tags: ['Figma Make', 'AI feedback', 'Research'],
      linkLabel: 'View case study',
    },
    slogan: ['THINK.', 'DESIGN.', 'PAINT.'],
    skills: ['UI / UX DESIGN', '2D & ILLUSTRATION', 'AI VISUALS', 'MOTION & ANIMATION'],
    beyondUi: 'BEYOND UI',
    birdies: {
      eyebrow: 'OWN PROJECT · NFT',
      description: 'NFT characters, collections and animations I co-created',
    },
    woodies: {
      eyebrow: 'OWN PROJECT · NFT',
      description:
        'Our second NFT collection on Solana. Three character styles, same team. This one was profitable',
    },
    worksFolder: {
      packed: '3 projects · zip',
      click: 'Click to unzip',
      tap: 'Tap to unzip',
      inside: 'Posters, AI visuals and photography are packed inside',
      zip: 'Zip back',
    },
    chasingWaves: { title: 'Chasing Waves', category: 'Poster' },
    aiContent: { title: 'AI Visual Content', category: 'AI visuals' },
    stillLife: { title: 'Still life', category: 'Photography' },
    about: {
      eyebrow: 'About me',
      title: ['Hi, I’m', 'Kateryna'],
      description:
        'UI/UX designer from Kraków with an art-school background. I design with curiosity and paint after hours',
      stats: [
        { value: '2+', label: 'years in product teams' },
        { value: '3', label: 'languages' },
        { value: '2D', label: '+ UI + AI' },
      ],
      steps: ['RESEARCH', 'DESIGN', 'PAINT'],
      badge: ['OPEN TO', 'INTERNSHIPS', '& JUNIOR'],
      linkLabel: 'Get to know me',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk',
      portfolioNote: 'All projects in one file: a longer version of my portfolio with detailed case studies',
      portfolioLabel: 'Download portfolio (PDF)',
    },
  },
  pl: {
    hero: {
      slogan: 'Myślę. Projektuję.',
      paintedWord: 'Maluję.',
      projects: 'Zobacz projekty',
    },
    selectedWork: 'WYBRANE PROJEKTY',
    rowelo: {
      eyebrow: '01 · APLIKACJA MOBILNA',
      description: 'Wypożyczalnia rowerów miejskich w Krakowie',
      facts: [
        { label: 'Moja rola', value: 'UX/UI Designer' },
        { label: 'Zespół', value: '2 projektantki' },
        { label: 'Rok', value: '2025 - 2026' },
      ],
      tags: ['Badania', 'Design system', 'Prototyp'],
      linkLabel: 'Zobacz case study',
    },
    eduOsemka: {
      eyebrow: '02 · PLATFORMA WEBOWA',
      description: 'Przygotowanie do egzaminu ósmoklasisty',
      facts: [
        { label: 'Moja rola', value: 'UX/UI Designer' },
        { label: 'Zespół', value: 'Samodzielnie' },
        { label: 'Rok', value: '2026' },
      ],
      tags: ['Figma Make', 'Feedback od AI', 'Badania'],
      linkLabel: 'Zobacz case study',
    },
    slogan: ['MYŚLĘ.', 'PROJEKTUJĘ.', 'MALUJĘ.'],
    skills: ['UI / UX DESIGN', '2D I ILUSTRACJA', 'GRAFIKA AI', 'MOTION DESIGN'],
    beyondUi: 'POZA UI',
    birdies: {
      eyebrow: 'WŁASNY PROJEKT · NFT',
      description: 'Postacie, kolekcje i animacje NFT, które współtworzyłam',
    },
    woodies: {
      eyebrow: 'WŁASNY PROJEKT · NFT',
      description:
        'Nasza druga kolekcja NFT na Solanie. Trzy style postaci, ten sam zespół. Ta przyniosła zysk',
    },
    worksFolder: {
      packed: '3 projekty · zip',
      click: 'Kliknij, by rozpakować',
      tap: 'Dotknij, by rozpakować',
      inside: 'W środku plakaty, grafiki AI i fotografia',
      zip: 'Spakuj z powrotem',
    },
    chasingWaves: { title: 'Chasing Waves', category: 'Plakat' },
    aiContent: { title: 'Treści AI', category: 'Grafika AI' },
    stillLife: { title: 'Martwa natura', category: 'Fotografia' },
    about: {
      eyebrow: 'O mnie',
      title: ['Hej, tu', 'Kateryna'],
      description:
        'Projektantka UI/UX z Krakowa po szkole plastycznej. Projektuję z ciekawością, a po godzinach maluję',
      stats: [
        { value: '2+', label: 'lata w zespołach produktowych' },
        { value: '3', label: 'języki' },
        { value: '2D', label: '+ UI + AI' },
      ],
      steps: ['BADANIA', 'PROJEKT', 'MALUJĘ'],
      badge: ['OTWARTA NA', 'STAŻ', 'I JUNIORA'],
      linkLabel: 'Poznaj mnie',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Porozmawiajmy',
      portfolioNote: 'Wszystkie projekty w jednym pliku: dłuższa wersja portfolio ze szczegółowymi case studies',
      portfolioLabel: 'Pobierz portfolio (PDF)',
    },
  },
  uk: {
    hero: {
      slogan: 'Думаю. Проєктую.',
      paintedWord: 'Малюю.',
      projects: 'Переглянути проєкти',
    },
    selectedWork: 'ВИБРАНІ ПРОЄКТИ',
    rowelo: {
      eyebrow: '01 · МОБІЛЬНИЙ ЗАСТОСУНОК',
      description: 'Оренда міських велосипедів у Кракові',
      facts: [
        { label: 'Моя роль', value: 'UX/UI Designer' },
        { label: 'Команда', value: '2 дизайнерки' },
        { label: 'Рік', value: '2025 - 2026' },
      ],
      tags: ['Дослідження', 'Дизайн-система', 'Прототип'],
      linkLabel: 'Дивитися кейс',
    },
    eduOsemka: {
      eyebrow: '02 · ВЕБ-ПЛАТФОРМА',
      description: 'Підготовка польських восьмикласників до іспиту',
      facts: [
        { label: 'Моя роль', value: 'UX/UI Designer' },
        { label: 'Команда', value: 'Самостійно' },
        { label: 'Рік', value: '2026' },
      ],
      tags: ['Figma Make', 'AI-фідбек', 'Дослідження'],
      linkLabel: 'Дивитися кейс',
    },
    slogan: ['ДУМАЮ.', 'ПРОЄКТУЮ.', 'МАЛЮЮ.'],
    skills: ['UI / UX ДИЗАЙН', '2D ТА ІЛЮСТРАЦІЯ', 'AI-ГРАФІКА', 'MOTION-ДИЗАЙН'],
    beyondUi: 'ПОЗА UI',
    birdies: {
      eyebrow: 'ВЛАСНИЙ ПРОЄКТ · NFT',
      description: 'NFT-персонажі, колекції та анімації, які я співстворювала',
    },
    woodies: {
      eyebrow: 'ВЛАСНИЙ ПРОЄКТ · NFT',
      description:
        'Наша друга NFT-колекція на Solana. Три стилі персонажів, та сама команда. Ця принесла прибуток',
    },
    worksFolder: {
      packed: '3 проєкти · zip',
      click: 'Натисни, щоб розпакувати',
      tap: 'Торкнись, щоб розпакувати',
      inside: 'Усередині постери, AI-візуали та фотографія',
      zip: 'Запакувати назад',
    },
    chasingWaves: { title: 'Chasing Waves', category: 'Постер' },
    aiContent: { title: 'AI-контент', category: 'AI-графіка' },
    stillLife: { title: 'Натюрморт', category: 'Фотографія' },
    about: {
      eyebrow: 'Про мене',
      title: ['Привіт, я', 'Катерина'],
      description:
        'UI/UX дизайнерка з Кракова з художньою освітою. Проєктую з цікавістю, а після роботи малюю',
      stats: [
        { value: '2+', label: 'роки в продуктових командах' },
        { value: '3', label: 'мови' },
        { value: '2D', label: '+ UI + AI' },
      ],
      steps: ['ДОСЛІДЖЕННЯ', 'ДИЗАЙН', 'МАЛЮЮ'],
      badge: ['ВІДКРИТА ДО', 'СТАЖУВАННЯ', 'ТА JUNIOR'],
      linkLabel: 'Познайомитися',
    },
    contact: {
      eyebrow: 'Контакт',
      title: 'Поговорімо',
      portfolioNote: 'Усі проєкти в одному файлі: розширена версія портфоліо з детальними кейсами',
      portfolioLabel: 'Завантажити портфоліо (PDF)',
    },
  },
}
