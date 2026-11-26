import type { CongestionLevel, PassengerNoticeItem } from '../types/passenger'

export function getDepartureTotal(item: PassengerNoticeItem) {
  return (Number(item.t1dgsum1) || 0) + (Number(item.t2dgsum2) || 0)
}

export function getCongestionLevel(count: number, dayMax: number): CongestionLevel {
  const ratio = dayMax > 0 ? count / dayMax : 0
  if (ratio < 0.35) {
    return { label: '여유', className: 'level-low' }
  }
  if (ratio < 0.6) {
    return { label: '보통', className: 'level-mid' }
  }
  if (ratio < 0.8) {
    return { label: '혼잡', className: 'level-high' }
  }
  return { label: '매우 혼잡', className: 'level-peak' }
}
