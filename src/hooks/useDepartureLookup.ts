import { useEffect, useState } from 'react'
import type { PassengerNoticeResponse, SelectDate, SlotSelection } from '../types/passenger'
import { getDayBounds, resolveSelectDate, toAtime, toLocalInputValue } from '../utils/date'
import { formatDate, formatTimeRange } from '../utils/format'

type EnsureNotice = (selectDate: SelectDate) => Promise<PassengerNoticeResponse>

export function useDepartureLookup(ensureNotice: EnsureNotice, ready: boolean) {
  const bounds = getDayBounds()
  const [departureInput, setDepartureInput] = useState(() => toLocalInputValue(new Date()))
  const [selection, setSelection] = useState<SlotSelection | null>(null)
  const [lookupError, setLookupError] = useState<string | null>(null)

  useEffect(() => {
    if (!ready || selection) {
      return
    }

    const now = new Date()
    const atime = toAtime(now)
    setSelection({
      selectDate: '0',
      atime,
      label: `현재 시간대 · ${formatTimeRange(atime)}`,
    })
  }, [ready, selection])

  const lookupByInput = async () => {
    setLookupError(null)

    const selectDate = resolveSelectDate(departureInput, bounds.todayKey, bounds.tomorrowKey)
    if (!selectDate) {
      setLookupError('오늘과 내일 날짜만 선택할 수 있습니다. API는 조회일·조회일+1만 제공합니다.')
      return
    }

    const date = new Date(departureInput)
    const atime = toAtime(date)

    try {
      const notice = await ensureNotice(selectDate)
      const item = notice.response.body.items.find((entry) => entry.atime === atime)
      if (!item) {
        setLookupError(`${formatTimeRange(atime)} 시간대 데이터를 찾지 못했습니다.`)
        return
      }

      setSelection({
        selectDate,
        atime,
        label: `선택한 시간대 · ${formatDate(item.adate)} ${formatTimeRange(atime)}`,
      })
    } catch (caught: unknown) {
      const message = caught instanceof Error ? caught.message : '알 수 없는 오류'
      console.error(caught)
      setLookupError(message)
    }
  }

  const resetToNow = async () => {
    const now = new Date()
    const atime = toAtime(now)
    setDepartureInput(toLocalInputValue(now))
    setLookupError(null)

    try {
      await ensureNotice('0')
      setSelection({
        selectDate: '0',
        atime,
        label: `현재 시간대 · ${formatTimeRange(atime)}`,
      })
    } catch (caught: unknown) {
      const message = caught instanceof Error ? caught.message : '알 수 없는 오류'
      console.error(caught)
      setLookupError(message)
    }
  }

  return {
    bounds,
    departureInput,
    setDepartureInput,
    selection,
    lookupError,
    lookupByInput,
    resetToNow,
  }
}
