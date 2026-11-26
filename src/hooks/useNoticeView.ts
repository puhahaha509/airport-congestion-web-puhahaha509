import { useMemo } from 'react'
import type { PassengerNoticeResponse, SelectDate, SlotSelection } from '../types/passenger'
import { getCongestionLevel, getDepartureTotal } from '../utils/congestion'
import { isHourlySlot } from '../utils/date'
import { formatDate } from '../utils/format'

export function useNoticeView(
  notices: Partial<Record<SelectDate, PassengerNoticeResponse>>,
  selection: SlotSelection | null,
) {
  return useMemo(() => {
    const activeNotice = selection ? notices[selection.selectDate] : notices['0']
    const items = activeNotice?.response.body.items ?? []
    const hourlyItems = items.filter((item) => isHourlySlot(item.atime))
    const totalItem = items.find((item) => item.atime === '합계') ?? null
    const noticeDate = hourlyItems[0]
    const selectedItem = selection
      ? items.find((item) => item.atime === selection.atime) ?? null
      : null

    const dayMaxDeparture = Math.max(...hourlyItems.map(getDepartureTotal), 1)
    const selectedDeparture = selectedItem ? getDepartureTotal(selectedItem) : 0
    const congestion = selectedItem ? getCongestionLevel(selectedDeparture, dayMaxDeparture) : null

    return {
      items,
      totalItem,
      noticeDateLabel: noticeDate ? formatDate(noticeDate.adate) : undefined,
      noticeDateRaw: noticeDate?.adate,
      selectedItem,
      congestion,
    }
  }, [notices, selection])
}
