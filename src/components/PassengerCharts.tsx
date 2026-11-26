import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { gateFields } from '../constants/fields'
import { chartPalettes } from '../theme'
import type { PassengerNoticeItem } from '../types/passenger'
import type { ThemeMode } from '../types/theme'
import { isHourlySlot } from '../utils/date'
import { formatHour, formatPeople } from '../utils/format'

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

function PassengerCharts({
  items,
  selectedAtime = null,
  theme,
}: {
  items: PassengerNoticeItem[]
  selectedAtime?: string | null
  theme: ThemeMode
}) {
  const palette = chartPalettes[theme]
  const hourlyItems = items.filter((item) => isHourlySlot(item.atime))
  const selectedItem = selectedAtime
    ? hourlyItems.find((item) => item.atime === selectedAtime) ?? null
    : null
  const dayTotalItem = items.find((item) => item.atime === '합계') ?? null
  const selectedHour = selectedAtime ? formatHour(selectedAtime) : null

  const gateSource = selectedItem ?? dayTotalItem
  const gateData = gateSource
    ? gateFields.map((field) => ({
        name: field.label,
        count: toCount(gateSource[field.key]),
      }))
    : []

  const totalSource = selectedItem ?? dayTotalItem
  const totalData = totalSource
    ? palette.totals.map((field) => ({
        name: field.name,
        count: toCount(totalSource[field.key as keyof PassengerNoticeItem]),
        color: field.color,
      }))
    : []

  const hourlyData = hourlyItems.map((item) => ({
    time: formatHour(item.atime),
    t1Arrival: toCount(item.t1egsum1),
    t1Departure: toCount(item.t1dgsum1),
    t2Arrival: toCount(item.t2egsum1),
    t2Departure: toCount(item.t2dgsum2),
  }))

  const gateTitle = selectedItem ? '선택 시간대 · 출입국장별 인원' : '하루 합계 · 출입국장별 인원'
  const totalTitle = selectedItem ? '선택 시간대 · 구역 합계' : '하루 · 구역 합계'

  return (
    <div className="charts">
      <section className="chart-panel chart-panel-wide" aria-label="시간대별 예상 인원">
        <h2>시간대별 예상 인원</h2>
        <p className="chart-note">시간대별 구역 합계 추이입니다. 하루 총합(합계 행)은 포함하지 않습니다.</p>
        <div className="chart-frame">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={gridColor} vertical={false} />
              <XAxis dataKey="time" stroke={axisColor} tick={{ fill: axisColor, fontSize: 12 }} interval={1} />
              <YAxis
                stroke={axisColor}
                tick={{ fill: axisColor, fontSize: 12 }}
                width={48}
                tickFormatter={(value: number) => new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(value)}
              />
              <Tooltip formatter={(value) => formatPeople(Number(value))} contentStyle={tooltipStyle} />
              <Legend />
              {palette.series.map((series) => (
                <Line
                  key={series.key}
                  type="monotone"
                  dataKey={series.key}
                  name={series.name}
                  stroke={series.color}
                  strokeWidth={2}
                  dot={(props) => {
                    const { cx, cy, payload, key } = props
                    if (cx == null || cy == null || !selectedHour || payload?.time !== selectedHour) {
                      return <g key={key} />
                    }
                    return (
                      <circle
                        key={key}
                        cx={cx}
                        cy={cy}
                        r={5}
                        fill={series.color}
                        stroke="var(--bg)"
                        strokeWidth={2}
                      />
                    )
                  }}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="chart-panel" aria-label={gateTitle}>
        <h2>{gateTitle}</h2>
        <p className="chart-note">개별 출입국장만 비교합니다. 합계 값은 아래(또는 옆) 차트에 따로 표시합니다.</p>
        <div className="chart-frame">
          <ResponsiveContainer width="100%" height="100%">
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
              <Bar dataKey="count" name="예상 인원" fill={palette.gateBar} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="chart-panel" aria-label={totalTitle}>
        <h2>{totalTitle}</h2>
        <p className="chart-note">T1·T2 입국/출국 합계만 따로 모아 비교합니다.</p>
        <div className="chart-frame chart-frame-total">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={totalData} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
              <CartesianGrid stroke={gridColor} vertical={false} />
              <XAxis dataKey="name" stroke={axisColor} tick={{ fill: axisColor, fontSize: 11 }} interval={0} />
              <YAxis
                stroke={axisColor}
                tick={{ fill: axisColor, fontSize: 12 }}
                width={48}
                tickFormatter={(value: number) => new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(value)}
              />
              <Tooltip formatter={(value) => formatPeople(Number(value))} contentStyle={tooltipStyle} />
              <Bar dataKey="count" name="합계" radius={[6, 6, 0, 0]}>
                {totalData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}

export default PassengerCharts
