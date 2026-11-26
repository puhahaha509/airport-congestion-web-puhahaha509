import './App.css'
import DailySummary from './components/DailySummary'
import DepartureLookup from './components/DepartureLookup'
import PageHeader from './components/PageHeader'
import PassengerCharts from './components/PassengerCharts'
import SlotCongestion from './components/SlotCongestion'
import ThemeToggle from './components/ThemeToggle'
import { useDepartureLookup } from './hooks/useDepartureLookup'
import { useNoticeView } from './hooks/useNoticeView'
import { usePassengerNotice } from './hooks/usePassengerNotice'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()
  const { notices, loading, error, ensureNotice } = usePassengerNotice()
  const {
    bounds,
    departureInput,
    setDepartureInput,
    selection,
    lookupError,
    lookupByInput,
    resetToNow,
  } = useDepartureLookup(ensureNotice, !loading && !error)

  const { items, totalItem, noticeDateLabel, noticeDateRaw, selectedItem, congestion } =
    useNoticeView(notices, selection)

  return (
    <main className="notice-page">
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      <PageHeader noticeDateLabel={noticeDateLabel} />

      {error && <p className="status status-error">{error}</p>}
      {loading && !error && <p className="status">불러오는 중…</p>}

      {!loading && !error && (
        <>
          <DepartureLookup
            value={departureInput}
            min={bounds.min}
            max={bounds.max}
            error={lookupError}
            onChange={setDepartureInput}
            onLookup={lookupByInput}
            onResetToNow={resetToNow}
          />

          {selectedItem && congestion && selection && (
            <SlotCongestion selection={selection} item={selectedItem} congestion={congestion} />
          )}

          <DailySummary totalItem={totalItem} noticeDate={noticeDateRaw} />
          <PassengerCharts items={items} selectedAtime={selection?.atime ?? null} theme={theme} />
        </>
      )}
    </main>
  )
}

export default App
