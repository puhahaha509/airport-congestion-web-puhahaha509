import { gateFields, summaryFields } from '../constants/fields'
import type { CongestionLevel, PassengerNoticeItem, SlotSelection } from '../types/passenger'
import { formatCount } from '../utils/format'

type SlotCongestionProps = {
  selection: SlotSelection
  item: PassengerNoticeItem
  congestion: CongestionLevel
}

function SlotCongestion({ selection, item, congestion }: SlotCongestionProps) {
  return (
    <section className="slot-panel" aria-label="선택 시간대 혼잡도">
      <div className="slot-heading">
        <div>
          <p className="eyebrow">예상 혼잡도</p>
          <h2>{selection.label}</h2>
        </div>
        <span className={`level-badge ${congestion.className}`}>{congestion.label}</span>
      </div>

      <div className="summary slot-summary">
        {summaryFields.map((field) => (
          <div key={field.key}>
            <p>{field.label}</p>
            <strong>{formatCount(item[field.key])}</strong>
            <span>이 시간대</span>
          </div>
        ))}
      </div>

      <div className="slot-gates">
        {gateFields.map((field) => (
          <div key={field.key}>
            <span>{field.label}</span>
            <strong>{formatCount(item[field.key])}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SlotCongestion
