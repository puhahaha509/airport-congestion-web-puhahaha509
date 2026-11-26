export function formatCount(value: string) {
  const count = Number(value)
  if (!Number.isFinite(count)) {
    return value || '-'
  }
  return `${new Intl.NumberFormat('ko-KR').format(count)}명`
}

export function formatDate(value: string) {
  if (!/^\d{8}$/.test(value)) {
    return value
  }
  return `${value.slice(0, 4)}.${value.slice(4, 6)}.${value.slice(6, 8)}`
}

export function formatTimeRange(atime: string) {
  const match = /^(\d{2})_(\d{2})$/.exec(atime)
  if (!match) {
    return atime
  }
  return `${match[1]}:00 – ${match[2]}:00`
}

export function formatHour(value: string) {
  const match = /^(\d{2})_(\d{2})$/.exec(value)
  return match ? `${match[1]}시` : value
}

export function formatPeople(value: number) {
  return `${new Intl.NumberFormat('ko-KR').format(value)}명`
}
