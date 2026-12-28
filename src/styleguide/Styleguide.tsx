import './styleguide.css' // first, so that the styles of the components win
import { useLayoutEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  blurs,
  borders,
  describe,
  fonts,
  groupBy,
  motion,
  primitives,
  radius,
  responsive,
  semantic,
  shadows,
  spacing,
  textStyles,
  tracking,
} from './tokens.ts'
import Buttons from './Buttons.tsx'
import '../styles/reveal.css'
import Cards from './Cards.tsx'
import Links from './Links.tsx'
import AboutSections from './AboutSections.tsx'
import MotionDemo from './MotionDemo.tsx'
import Navigations from './Navigations.tsx'
import ExperienceSections from './ExperienceSections.tsx'
import GraphicsSections from './GraphicsSections.tsx'
import ProcessSections from './ProcessSections.tsx'
import Sections from './Sections.tsx'
import Tags from './Tags.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { Theme } from '../components/ThemeSwitch.tsx'
import type { Token } from './tokens.ts'


const copy = {
  en: {
    intro: 'Every design token of the portfolio, read directly from tokens.css',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    primitives: 'Base colors',
    semantic: 'Semantic colors',
    semanticNote: 'Values: light theme / dark theme',
    text: 'Text styles',
    sample: 'Design that works',
    fonts: 'Fonts',
    tracking: 'Letter spacing',
    spacing: 'Spacing',
    radius: 'Radius',
    borders: 'Borders',
    blurs: 'Blur',
    shadows: 'Shadows',
    motion: 'Motion',
    play: 'Play again',
    responsive: 'Responsive sizes',
    token: 'Token',
    desktop: 'Desktop',
    mobile: 'Mobile (below 768px)',
    components: 'Components',
  },
  pl: {
    intro: 'Wszystkie tokeny portfolio, wczytane prosto z tokens.css',
    theme: 'Motyw',
    light: 'Jasny',
    dark: 'Ciemny',
    language: 'Język',
    primitives: 'Kolory bazowe',
    semantic: 'Kolory semantyczne',
    semanticNote: 'Wartości: motyw jasny / motyw ciemny',
    text: 'Style tekstu',
    sample: 'Projekt, który działa',
    fonts: 'Fonty',
    tracking: 'Odstępy między literami',
    spacing: 'Odstępy',
    radius: 'Zaokrąglenia',
    borders: 'Obramowania',
    blurs: 'Rozmycie',
    shadows: 'Cienie',
    motion: 'Ruch',
    play: 'Odtwórz ponownie',
    responsive: 'Rozmiary responsywne',
    token: 'Token',
    desktop: 'Komputer',
    mobile: 'Telefon (poniżej 768px)',
    components: 'Komponenty',
  },
  uk: {
    intro: 'Усі дизайн-токени портфоліо, зчитані безпосередньо з tokens.css',
    theme: 'Тема',
    light: 'Світла',
    dark: 'Темна',
    language: 'Мова',
    primitives: 'Базові кольори',
    semantic: 'Семантичні кольори',
    semanticNote: 'Значення: світла тема / темна тема',
    text: 'Стилі тексту',
    sample: 'Дизайн, що працює',
    fonts: 'Шрифти',
    tracking: 'Міжлітерний інтервал',
    spacing: 'Відступи',
    radius: 'Заокруглення',
    borders: 'Рамки',
    blurs: 'Розмиття',
    shadows: 'Тіні',
    motion: 'Рух',
    play: 'Програти ще раз',
    responsive: 'Адаптивні розміри',
    token: 'Токен',
    desktop: 'Комп’ютер',
    mobile: 'Телефон (до 768px)',
    components: 'Компоненти',
  },
}

const trackingNames = new Set(tracking.map((t) => t.name))

function textStyle({ name }: Token): CSSProperties {
  const key = name.replace('--text-', '')
  const spacingName = `--tracking-${key.replace(/^hero-.*/, 'hero')}`
  return {
    font: `var(${name})`,
    letterSpacing: trackingNames.has(spacingName)
      ? `var(${spacingName})`
      : undefined,
    textTransform: key === 'eyebrow' || key === 'tag' ? 'uppercase' : undefined,
  }
}

function Swatches({ tokens, part }: { tokens: Token[]; part: number }) {
  return groupBy(tokens, part).map(([group, items]) => (
    <div className="sg-group" key={group}>
      <h3>{group}</h3>
      <ul className="sg-swatches">
        {items.map(({ name, value }) => (
          <li key={name}>
            <div className="sg-swatch">
              <div style={{ background: `var(${name})` }} />
            </div>
            <code>{name}</code>
            <small>{describe(value)}</small>
          </li>
        ))}
      </ul>
    </div>
  ))
}

function Switch<T extends string>(props: {
  label: string
  value: T
  options: [T, string][]
  onChange: (value: T) => void
}) {
  return (
    <div className="sg-switch" role="group" aria-label={props.label}>
      {props.options.map(([value, text]) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === props.value}
          onClick={() => props.onChange(value)}
        >
          {text}
        </button>
      ))}
    </div>
  )
}

export default function Styleguide() {
  const [lang, setLang] = useState<Lang>('en')
  const [theme, setTheme] = useState<Theme>(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light',
  )
  const t = copy[lang]

  useLayoutEffect(() => {
    document.title = 'Styleguide'
    document.documentElement.lang = lang
    document.documentElement.dataset.theme = theme
  }, [lang, theme])

  return (
    <div className="sg">
      <header className="sg-bar">
        <strong>Styleguide</strong>
        <Switch
          label={t.theme}
          value={theme}
          options={[
            ['light', t.light],
            ['dark', t.dark],
          ]}
          onChange={setTheme}
        />
        <Switch
          label={t.language}
          value={lang}
          options={[
            ['en', 'EN'],
            ['pl', 'PL'],
            ['uk', 'UA'],
          ]}
          onChange={setLang}
        />
      </header>

      <main>
        <h1>Styleguide</h1>
        <p className="sg-lead">{t.intro}</p>

        <section>
          <h2>{t.primitives}</h2>
          <Swatches tokens={primitives} part={1} />
        </section>

        <section>
          <h2>{t.semantic}</h2>
          <p>{t.semanticNote}</p>
          <Swatches tokens={semantic} part={2} />
        </section>

        <section>
          <h2>{t.text}</h2>
          <ul className="sg-rows">
            {textStyles.map((token) => (
              <li className="sg-text" key={token.name}>
                <code>{token.name}</code>
                <div style={textStyle(token)}>{t.sample}</div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.fonts}</h2>
          <ul className="sg-rows">
            {fonts.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <span style={{ fontFamily: `var(${name})` }}>{value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.tracking}</h2>
          <ul className="sg-rows">
            {tracking.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
                <span className="sg-tracking" style={{ letterSpacing: `var(${name})` }}>
                  {t.sample}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.spacing}</h2>
          <ul className="sg-rows">
            {spacing.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
                <div className="sg-space" style={{ width: `var(${name})` }} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.radius}</h2>
          <ul className="sg-rows">
            {radius.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
                <div className="sg-radius" style={{ borderRadius: `var(${name})` }} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.borders}</h2>
          <ul className="sg-rows">
            {borders.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
                <div className="sg-border" style={{ borderTopWidth: `var(${name})` }} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.blurs}</h2>
          <ul className="sg-rows">
            {blurs.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
                <div className="sg-blur" style={{ filter: `blur(var(${name}))` }} />
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.shadows}</h2>
          <ul className="sg-rows">
            {shadows.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
                <div
                  className="sg-shadow"
                  // The tokens for texts are not shadows of a box.
                  style={{
                    [/text|outline/.test(name) ? 'textShadow' : 'boxShadow']: `var(${name})`,
                  }}
                >
                  Aa
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>{t.motion}</h2>
          <ul className="sg-rows">
            {motion.map(({ name, value }) => (
              <li className="sg-row" key={name}>
                <code>{name}</code>
                <small>{value}</small>
              </li>
            ))}
          </ul>
          <MotionDemo label={t.play} />
        </section>

        <section>
          <h2>{t.responsive}</h2>
          <table>
            <thead>
              <tr>
                <th scope="col">{t.token}</th>
                <th scope="col">{t.desktop}</th>
                <th scope="col">{t.mobile}</th>
              </tr>
            </thead>
            <tbody>
              {responsive.map((token) => (
                <tr key={token.name}>
                  <td>
                    <code>{token.name}</code>
                  </td>
                  <td>{token.value}</td>
                  <td>{token.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section>
          <h2>{t.components}</h2>
          <Buttons lang={lang} />
          <Links lang={lang} />
          <Tags lang={lang} />
          <Cards lang={lang} />
          {/* The key starts the preview again in the new language. */}
          <Navigations key={lang} lang={lang} theme={theme} onThemeChange={setTheme} />
          <Sections lang={lang} />
          <ExperienceSections lang={lang} />
          <ProcessSections lang={lang} />
          <GraphicsSections lang={lang} />
          <AboutSections lang={lang} />
        </section>
      </main>
    </div>
  )
}
