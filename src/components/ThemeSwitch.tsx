import Icon from './Icon.tsx'
import './ThemeSwitch.css'

export type Theme = 'light' | 'dark'

export type ThemeSwitchProps = {
  /** The name for screen readers, such as "Dark theme". */
  label: string
  theme: Theme
  onChange: (theme: Theme) => void
}

/** Shows the current theme: a sun on the left in the light one, a moon on the right in the dark one. */
export default function ThemeSwitch({ label, theme, onChange }: ThemeSwitchProps) {
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      onClick={() => onChange(dark ? 'light' : 'dark')}
    >
      <span className="theme-switch-ball">
        <Icon name={dark ? 'moon' : 'sun'} />
      </span>
    </button>
  )
}
