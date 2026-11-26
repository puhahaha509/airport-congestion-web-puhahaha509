import { useEffect, useState } from 'react'
import { THEME_STORAGE_KEY, applyTheme, resolveTheme } from '../theme'
import type { ThemeMode } from '../types/theme'

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => resolveTheme())

  useEffect(() => {
    applyTheme(theme)
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return { theme, toggleTheme }
}
