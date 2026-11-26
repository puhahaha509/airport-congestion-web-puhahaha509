import type { CongestionLevel, PassengerNoticeItem } from '../types/passenger'

export function getDepartureTotal(item: PassengerNoticeItem) {
  return (Number(item.t1dgsum1) || 0) + (Number(item.t2dgsum2) || 0)
}

/** 기준값 대비 비율(0~100). max가 없으면 0 */
export function getCongestionPercent(count: number, max: number) {
  if (max <= 0) {
    return 0
  }
  return (count / max) * 100
}

/**
 * 혼잡도 비율 기준 막대 색상
 * - 70 이상: 빨강
 * - 40 이상 70 미만: 노랑
 * - 40 미만: 초록
 */
export function getBarColorByCongestion(count: number, max: number) {
  const percent = getCongestionPercent(count, max)
  if (percent >= 70) {
    return '#ef4444'
  }
  if (percent >= 40) {
    return '#eab308'
  }
  return '#22c55e'
}

export function getCongestionLevel(count: number, dayMax: number): CongestionLevel {
  const percent = getCongestionPercent(count, dayMax)
  if (percent >= 70) {
    return { label: '혼잡', className: 'level-peak' }
  }
  if (percent >= 40) {
    return { label: '보통', className: 'level-mid' }
  }
  return { label: '여유', className: 'level-low' }
}
