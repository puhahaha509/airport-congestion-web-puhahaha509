type DepartureLookupProps = {
  value: string
  min: string
  max: string
  error: string | null
  onChange: (value: string) => void
  onLookup: () => void
  onResetToNow: () => void
}

function DepartureLookup({
  value,
  min,
  max,
  error,
  onChange,
  onLookup,
  onResetToNow,
}: DepartureLookupProps) {
  return (
    <section className="lookup-panel" aria-label="출발 시간 선택">
      <div className="lookup-copy">
        <h2>출발 시간 선택</h2>
        <p>날짜와 시간을 고른 뒤 해당 시간대 예상 혼잡도를 확인할 수 있습니다.</p>
      </div>
      <div className="lookup-controls">
        <label className="lookup-field">
          <span>출발 일시</span>
          <input
            type="datetime-local"
            value={value}
            min={min}
            max={max}
            onChange={(event) => onChange(event.target.value)}
          />
        </label>
        <div className="lookup-actions">
          <button type="button" className="btn-primary" onClick={onLookup}>
            이 시간대 혼잡도 보기
          </button>
          <button type="button" className="btn-secondary" onClick={onResetToNow}>
            현재 시간으로 돌아가기
          </button>
        </div>
      </div>
      {error && <p className="status status-error">{error}</p>}
    </section>
  )
}

export default DepartureLookup
