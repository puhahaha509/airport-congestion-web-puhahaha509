import { useEffect, useState } from 'react'
import './App.css'
import PassengerCharts, { type PassengerNoticeItem } from './components/PassengerCharts'

const baseUrl = import.meta.env.VITE_BASE_URL
const apiKey = import.meta.env.VITE_API_KEY

type PassengerNoticeResponse = {
  response: {
    header: {
      resultCode: string
      resultMsg: string
    }
    body: {
      items: PassengerNoticeItem[]
      totalCount: string | number
    }
  }
}

const summaryFields: { key: keyof PassengerNoticeItem; label: string }[] = [
  { key: 't1egsum1', label: 'T1 입국 합계' },
  { key: 't1dgsum1', label: 'T1 출국 합계' },
  { key: 't2egsum1', label: 'T2 입국 합계' },
  { key: 't2dgsum2', label: 'T2 출국 합계' },
]

function isPassengerNoticeItem(value: unknown): value is PassengerNoticeItem {
  return typeof value === 'object' && value !== null && 'adate' in value && 'atime' in value
}

function isPassengerNoticeResponse(data: unknown): data is PassengerNoticeResponse {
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

function formatCount(value: string) {
  const count = Number(value)
  if (!Number.isFinite(count)) {
    return value || '-'
  }
  return `${new Intl.NumberFormat('ko-KR').format(count)}명`
}

function formatDate(value: string) {
  if (!/^\d{8}$/.test(value)) {
    return value
  }
  return `${value.slice(0, 4)}.${value.slice(4, 6)}.${value.slice(6, 8)}`
}

async function fetchPassengerNotice() {
  const url = new URL(`${baseUrl}/getPassgrAnncmt`)
  url.searchParams.set('serviceKey', apiKey)
  url.searchParams.set('selectdate', '0')
  url.searchParams.set('type', 'json')
  url.searchParams.set('numOfRows', '100')
  url.searchParams.set('pageNo', '1')

  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`승객 예고 요청 실패 (${response.status})`)
  }

  const data: unknown = await response.json()
  console.log(data)
  return data
}

function App() {
  const [notice, setNotice] = useState<PassengerNoticeResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchPassengerNotice()
      .then((data) => {
        if (!isPassengerNoticeResponse(data)) {
          throw new Error('응답 형식을 해석하지 못했습니다.')
        }
        setNotice(data)
      })
      .catch((caught: unknown) => {
        const message = caught instanceof Error ? caught.message : '알 수 없는 오류'
        console.error(caught)
        setError(message)
      })
  }, [])

  const items = notice?.response.body.items ?? []
  const totalItem = items.find((item) => item.atime === '합계')
  const noticeDate = items.find((item) => item.atime !== '합계')

  return (
    <main className="notice-page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">인천국제공항</p>
          <h1>승객 예고</h1>
        </div>
        <p className="lead">
          제1·제2 여객터미널의 시간대별 예상 승객 수입니다.
          {noticeDate ? ` (${formatDate(noticeDate.adate)})` : ''}
        </p>
      </header>

      {error && <p className="status status-error">{error}</p>}
      {!error && !notice && <p className="status">불러오는 중…</p>}

      {notice && (
        <>
          <section className="summary" aria-label="하루 합계">
            {summaryFields.map((field) => (
              <div key={field.key}>
                <p>{field.label}</p>
                <strong>{totalItem ? formatCount(totalItem[field.key]) : '-'}</strong>
                <span>{noticeDate ? formatDate(noticeDate.adate) : ''}</span>
              </div>
            ))}
          </section>
          <PassengerCharts items={items} />
        </>
      )}
    </main>
  )
}

export default App
