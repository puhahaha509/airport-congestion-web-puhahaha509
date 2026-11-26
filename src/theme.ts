import type { ThemeMode } from './types/theme'

export type { ThemeMode }

export const THEME_STORAGE_KEY = 'airport-congestion-theme'

export function getSystemTheme(): ThemeMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function getStoredTheme(): ThemeMode | null {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : null
}

export function resolveTheme(): ThemeMode {
  return getStoredTheme() ?? getSystemTheme()
}

export function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

export const chartPalettes = {
  light: {
    series: [
      { key: 't1Arrival', name: 'T1 입국', color: '#2563eb' },
      { key: 't1Departure', name: 'T1 출국', color: '#0f766e' },
      { key: 't2Arrival', name: 'T2 입국', color: '#c2410c' },
      { key: 't2Departure', name: 'T2 출국', color: '#7c3aed' },
    ],
    totals: [
      { key: 't1egsum1', name: 'T1 입국 합계', color: '#2563eb' },
      { key: 't1dgsum1', name: 'T1 출국 합계', color: '#0f766e' },
      { key: 't2egsum1', name: 'T2 입국 합계', color: '#c2410c' },
      { key: 't2dgsum2', name: 'T2 출국 합계', color: '#7c3aed' },
    ],
    gateBar: '#334155',
  },
  dark: {
    series: [
      { key: 't1Arrival', name: 'T1 입국', color: '#93c5fd' },
      { key: 't1Departure', name: 'T1 출국', color: '#5eead4' },
      { key: 't2Arrival', name: 'T2 입국', color: '#fdba74' },
      { key: 't2Departure', name: 'T2 출국', color: '#d8b4fe' },
    ],
    totals: [
      { key: 't1egsum1', name: 'T1 입국 합계', color: '#93c5fd' },
      { key: 't1dgsum1', name: 'T1 출국 합계', color: '#5eead4' },
      { key: 't2egsum1', name: 'T2 입국 합계', color: '#fdba74' },
      { key: 't2dgsum2', name: 'T2 출국 합계', color: '#d8b4fe' },
    ],
    gateBar: '#94a3b8',
  },
} as const
