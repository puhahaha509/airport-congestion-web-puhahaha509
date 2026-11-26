import type { ThemeMode } from '../types/theme'

type ThemeToggleProps = {
  theme: ThemeMode
  onToggle: () => void
}

function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-label={theme === 'light' ? '다크 모드로 전환' : '라이트 모드로 전환'}
    >
      {theme === 'light' ? '다크 모드' : '라이트 모드'}
    </button>
  )
}

export default ThemeToggle
