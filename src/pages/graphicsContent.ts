import type { CollectionProps } from '../components/Collection.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { Stat } from '../components/Stats.tsx'
import type { CollectionKind } from './graphicsImages.ts'

type GraphicsContent = {
  hero: { eyebrow: string; title: string; lead: string }
  stats: Stat[]
  filters: Record<'all' | CollectionKind, string>
  video: string
  collections: Pick<CollectionProps, 'title' | 'description'>[]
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
    collections: [
      {
        title: 'Editorial Jewelry',
        description: 'Jewelry imagery for a real campaign',
      },
      {
        title: 'Lipstick: still to motion',
        description: 'Product photos brought to life as a short video',
      },
      {
        title: 'Coffee & Vinyl',
        description: 'A brand-free product film',
      },
      {
        title: 'LoRA Photoshoot',
        description: 'A personal photoshoot on a custom-trained model',
      },
      {
        title: 'Black & White Marionettes',
        description: 'Two original characters, one consistent series',
      },
      {
        title: 'Material & Light',
        description: 'A study of glass, light and form',
      },
      {
        title: 'Photoshop Retouching',
        description: 'An AI portrait brought to a professional finish',
      },
      {
        title: 'Posters & covers',
        description: 'Adobe Illustrator posters finished in Photoshop',
      },
      {
        title: 'Characters',
        description: 'Hand-drawn digital characters',
      },
      {
        title: 'Photography & composition',
        description: 'Colour, light and composition. Lightroom & Photoshop',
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
    collections: [
      {
        title: 'Editorial Jewelry',
        description: 'Zdjęcia biżuterii do prawdziwej kampanii',
      },
      {
        title: 'Szminka: od zdjęcia do ruchu',
        description: 'Zdjęcia produktu ożywione w krótkim wideo',
      },
      {
        title: 'Coffee & Vinyl',
        description: 'Film produktowy bez marki',
      },
      {
        title: 'Sesja LoRA',
        description: 'Osobista sesja na własnym wytrenowanym modelu',
      },
      {
        title: 'Czarno-białe marionetki',
        description: 'Dwie autorskie postacie, jedna spójna seria',
      },
      {
        title: 'Materiał i światło',
        description: 'Studium szkła, światła i formy',
      },
      {
        title: 'Retusz w Photoshopie',
        description: 'Portret AI dopracowany do profesjonalnego poziomu',
      },
      {
        title: 'Plakaty i okładki',
        description: 'Plakaty z Adobe Illustrator dopracowane w Photoshopie',
      },
      {
        title: 'Postacie',
        description: 'Ręcznie rysowane postacie cyfrowe',
      },
      {
        title: 'Fotografia i kompozycja',
        description: 'Kolor, światło i kompozycja. Lightroom i Photoshop',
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
    collections: [
      {
        title: 'Editorial Jewelry',
        description: 'Візуали прикрас для реальної кампанії',
      },
      {
        title: 'Помада: від фото до руху',
        description: 'Фото продукту, оживлені у короткому відео',
      },
      {
        title: 'Coffee & Vinyl',
        description: 'Продуктовий ролик без бренду',
      },
      {
        title: 'LoRA-фотосесія',
        description: 'Особиста фотосесія на власно натренованій моделі',
      },
      {
        title: 'Чорно-білі маріонетки',
        description: 'Два авторські персонажі, одна цілісна серія',
      },
      {
        title: 'Матеріал і світло',
        description: 'Етюд скла, світла та форми',
      },
      {
        title: 'Ретуш у Photoshop',
        description: 'AI-портрет, доведений до професійного рівня',
      },
      {
        title: 'Постери та обкладинки',
        description: 'Постери в Adobe Illustrator, доопрацьовані в Photoshop',
      },
      {
        title: 'Персонажі',
        description: 'Намальовані вручну цифрові персонажі',
      },
      {
        title: 'Фотографія та композиція',
        description: 'Колір, світло та композиція. Lightroom і Photoshop',
      },
    ],
  },
}
