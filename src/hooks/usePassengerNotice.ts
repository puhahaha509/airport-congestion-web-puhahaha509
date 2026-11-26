import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPassengerNotice } from '../api/passengerNotice'
import type { PassengerNoticeResponse, SelectDate } from '../types/passenger'

export function usePassengerNotice() {
  const [notices, setNotices] = useState<Partial<Record<SelectDate, PassengerNoticeResponse>>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const noticesRef = useRef(notices)
  noticesRef.current = notices

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    fetchPassengerNotice('0')
      .then((data) => {
        if (cancelled) {
          return
        }
        setNotices({ '0': data })
        setError(null)
      })
      .catch((caught: unknown) => {
        if (cancelled) {
          return
        }
        const message = caught instanceof Error ? caught.message : '알 수 없는 오류'
        console.error(caught)
        setError(message)
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  const ensureNotice = useCallback(async (selectDate: SelectDate) => {
    const cached = noticesRef.current[selectDate]
    if (cached) {
      return cached
    }

    const data = await fetchPassengerNotice(selectDate)
    setNotices((prev) => ({ ...prev, [selectDate]: data }))
    return data
  }, [])

  return {
    notices,
    loading,
    error,
    ensureNotice,
  }
}
