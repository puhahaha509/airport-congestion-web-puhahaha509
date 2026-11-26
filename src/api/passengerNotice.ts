import type { SelectDate } from '../types/passenger'
import { isPassengerNoticeResponse } from '../utils/guards'

const baseUrl = import.meta.env.VITE_BASE_URL
const apiKey = import.meta.env.VITE_API_KEY

export async function fetchPassengerNotice(selectDate: SelectDate) {
  const url = new URL(`${baseUrl}/getPassgrAnncmt`)
  url.searchParams.set('serviceKey', apiKey)
  url.searchParams.set('selectdate', selectDate)
  url.searchParams.set('type', 'json')
  url.searchParams.set('numOfRows', '100')
  url.searchParams.set('pageNo', '1')

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`승객 예고 요청 실패 (${response.status})`)
  }

  const data: unknown = await response.json()
  console.log(data)

  if (!isPassengerNoticeResponse(data)) {
    throw new Error('응답 형식을 해석하지 못했습니다.')
  }

  return data
}
