import type { DayBounds, SelectDate } from '../types/passenger'

function pad2(value: number) {
  return String(value).padStart(2, '0')
}

export function toLocalInputValue(date: Date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

export function toDateKey(date: Date) {
  return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}`
}

export function toAtime(date: Date) {
  const hour = date.getHours()
  const next = (hour + 1) % 24
  return `${pad2(hour)}_${pad2(next)}`
}

export function getDayBounds(now = new Date()): DayBounds {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0)
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 23, 59)

  return {
    min: toLocalInputValue(start),
    max: toLocalInputValue(end),
    todayKey: toDateKey(now),
    tomorrowKey: toDateKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)),
  }
}

export function resolveSelectDate(
  inputValue: string,
  todayKey: string,
  tomorrowKey: string,
): SelectDate | null {
  const date = new Date(inputValue)
  if (Number.isNaN(date.getTime())) {
    return null
  }

  const key = toDateKey(date)
  if (key === todayKey) {
    return '0'
  }
  if (key === tomorrowKey) {
    return '1'
  }
  return null
}

export function isHourlySlot(atime: string) {
  return /^\d{2}_\d{2}$/.test(atime)
}
