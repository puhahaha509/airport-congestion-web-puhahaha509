import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export type PassengerNoticeItem = {
  adate: string
  atime: string
  t1eg1: string
  t1eg2: string
  t1eg3: string
  t1eg4: string
  t1egsum1: string
  t1dg1: string
  t1dg2: string
  t1dg3: string
  t1dg4: string
  t1dg5: string
  t1dg6: string
  t1dgsum1: string
  t2eg1: string
  t2eg2: string
  t2egsum1: string
  t2dg1: string
  t2dg2: string
  t2dgsum2: string
  tmp1: string
  tmp2: string
}

const hourlySeries = [
  { key: 't1Arrival', name: 'T1 입국', color: '#7c3aed' },
  { key: 't1Departure', name: 'T1 출국', color: '#0f766e' },
  { key: 't2Arrival', name: 'T2 입국', color: '#d97706' },
  { key: 't2Departure', name: 'T2 출국', color: '#2563eb' },
] as const

const gateFields: { key: keyof PassengerNoticeItem; name: string }[] = [
  { key: 't1eg1', name: 'T1 동편' },
  { key: 't1eg2', name: 'T1 서편' },
  { key: 't1eg3', name: 'T1 심사 C' },
  { key: 't1eg4', name: 'T1 심사 D' },
  { key: 't1dg1', name: 'T1 출국 1' },
  { key: 't1dg2', name: 'T1 출국 2' },
  { key: 't1dg3', name: 'T1 출국 3' },
  { key: 't1dg4', name: 'T1 출국 4' },
  { key: 't1dg5', name: 'T1 출국 5' },
  { key: 't1dg6', name: 'T1 출국 6' },
  { key: 't2eg1', name: 'T2 입국 1' },
  { key: 't2eg2', name: 'T2 입국 2' },
  { key: 't2dg1', name: 'T2 출국 1' },
  { key: 't2dg2', name: 'T2 출국 2' },
]

const axisColor = 'var(--text)'
const gridColor = 'var(--border)'
const tooltipStyle = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  color: 'var(--text-h)',
}

function toCount(value: string) {
  const count = Number(value)
  return Number.isFinite(count) ? count : 0
}

function formatPeople(value: number) {
  return `${new Intl.NumberFormat('ko-KR').format(value)}명`
}

function formatHour(value: string) {
  const match = /^(\d{2})_(\d{2})$/.exec(value)
  return match ? `${match[1]}시` : value
}

function PassengerCharts({ items }: { items: PassengerNoticeItem[] }) {
  const hourlyItems = items.filter((item) => item.atime !== '합계')
  const totalItem = items.find((item) => item.atime === '합계') ?? hourlyItems.at(-1)

  const hourlyData = hourlyItems.map((item) => ({
    time: formatHour(item.atime),
    t1Arrival: toCount(item.t1egsum1),
    t1Departure: toCount(item.t1dgsum1),
    t2Arrival: toCount(item.t2egsum1),
    t2Departure: toCount(item.t2dgsum2),
  }))

  const gateData = totalItem
    ? gateFields.map((field) => ({
        name: field.name,
        count: toCount(totalItem[field.key]),
      }))
    : []

  return (
    <div className="charts">
      <section className="chart-panel" aria-label="시간대별 예상 인원">
        <h2>시간대별 예상 인원</h2>
        <div className="chart-frame">
          <ResponsiveContainer width="100%" height={420}>
            <LineChart data={hourlyData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} vertical={false} />
              <XAxis dataKey="time" stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} interval={1} />
              <YAxis
                stroke={axisColor}
                tick={{ fill: axisColor, fontSize: 12 }}
                width={48}
                tickFormatter={(value: number) => new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(value)}
              />
              <Tooltip
                formatter={(value) => formatPeople(Number(value))}
                contentStyle={tooltipStyle}
              />
              <Legend />
              {hourlySeries.map((series) => (
                <Line
                  key={series.key}
                  type="monotone"
                  dataKey={series.key}
                  name={series.name}
                  stroke={series.color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="chart-panel" aria-label="출입국장별 하루 합계">
        <h2>출입국장별 하루 합계</h2>
        <div className="chart-frame">
          <ResponsiveContainer width="100%" height={420}>
            <BarChart data={gateData} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} horizontal={false} />
              <XAxis
                type="number"
                stroke={axisColor}
                tick={{ fill: axisColor, fontSize: 12 }}
                tickFormatter={(value: number) => new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(value)}
              />
              <YAxis
                type="category"
                dataKey="name"
                stroke={axisColor}
                tick={{ fill: axisColor, fontSize: 12 }}
                width={88}
              />
              <Tooltip formatter={(value) => formatPeople(Number(value))} contentStyle={tooltipStyle} />
              <Bar dataKey="count" name="예상 인원" fill="#7c3aed" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}

export default PassengerCharts
