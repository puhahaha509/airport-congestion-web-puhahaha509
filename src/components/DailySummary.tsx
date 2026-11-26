import { summaryFields } from '../constants/fields'
import type { PassengerNoticeItem } from '../types/passenger'
import { formatCount, formatDate } from '../utils/format'

type DailySummaryProps = {
  totalItem: PassengerNoticeItem | null | undefined
  noticeDate?: string
}

function DailySummary({ totalItem, noticeDate }: DailySummaryProps) {
  return (
    <section className="summary" aria-label="하루 합계">
      {summaryFields.map((field) => (
        <div key={field.key}>
          <p>{field.label} 합계</p>
          <strong>{totalItem ? formatCount(totalItem[field.key]) : '-'}</strong>
          <span>{noticeDate ? formatDate(noticeDate) : ''}</span>
        </div>
      ))}
    </section>
  )
}

export default DailySummary
