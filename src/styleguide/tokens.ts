import css from '../styles/tokens.css?raw'

export type Token = { name: string; value: string }

/** Reads the custom properties from tokens.css, so the styleguide never goes out of date. */
function parse(source: string): Token[] {
  return [...source.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(
    ([, name, value]) => ({ name, value: value.replace(/\s+/g, ' ').trim() }),
  )
}

const [base, mobile = ''] = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .split('@media')

const all = parse(base)
const mobileValues = new Map(parse(mobile).map((t) => [t.name, t.value]))

const startingWith = (...prefixes: string[]) =>
  all.filter((t) => prefixes.some((p) => t.name.startsWith(p)))

export const primitives = startingWith(
  '--base-',
  '--neutral-',
  '--blue-',
  '--orange-',
  '--peach-',
  '--sky-',
  '--alpha-',
)
export const semantic = startingWith('--color-')
export const textStyles = startingWith('--text-')
export const spacing = startingWith('--spacing-')
export const radius = startingWith('--radius-')
export const borders = startingWith('--border-')
export const blurs = startingWith('--blur-')
export const shadows = startingWith('--shadow-')
export const motion = startingWith('--motion-')
export const tracking = startingWith('--tracking-')
export const fonts = startingWith('--font-')
export const responsive = startingWith('--type-', '--space-', '--size-').map(
  (t) => ({ ...t, mobile: mobileValues.get(t.name) ?? t.value }),
)

/** Groups tokens by a part of their name: 1 for --blue-500, 2 for --color-bg-default. */
export function groupBy(tokens: Token[], part: number): [string, Token[]][] {
  const groups = new Map<string, Token[]>()
  for (const token of tokens) {
    const key = token.name.slice(2).split('-')[part - 1]
    groups.set(key, [...(groups.get(key) ?? []), token])
  }
  return [...groups]
}

/** light-dark(var(--a), var(--b)) becomes "a / b"; var(--a) becomes "a". */
export function describe(value: string): string {
  return value
    .replace(/^light-dark\((.*)\)$/, '$1')
    .split(', ')
    .map((v) => v.replace(/^var\(--(.*)\)$/, '$1'))
    .join(' / ')
}
