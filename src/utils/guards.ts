import type { PassengerNoticeItem, PassengerNoticeResponse } from '../types/passenger'

export function isPassengerNoticeItem(value: unknown): value is PassengerNoticeItem {
  return typeof value === 'object' && value !== null && 'adate' in value && 'atime' in value
}

export function isPassengerNoticeResponse(data: unknown): data is PassengerNoticeResponse {
  if (typeof data !== 'object' || data === null || !('response' in data)) {
    return false
  }

  const response = data.response
  if (typeof response !== 'object' || response === null) {
    return false
  }
  if (!('header' in response) || !('body' in response)) {
    return false
  }

  const header = response.header
  const body = response.body
  if (typeof header !== 'object' || header === null || typeof body !== 'object' || body === null) {
    return false
  }
  if (!('resultMsg' in header) || typeof header.resultMsg !== 'string') {
    return false
  }
  if (!('items' in body) || !Array.isArray(body.items) || !body.items.every(isPassengerNoticeItem)) {
    return false
  }

  return true
}
