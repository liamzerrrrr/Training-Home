import { useState } from 'react'
import { useAppData } from './hooks/useAppData.js'
import { DrawScreen } from './components/DrawScreen.jsx'
import { SessionMode } from './components/SessionMode.jsx'
import { Library } from './components/Library.jsx'
import { ZonesMap } from './components/ZonesMap.jsx'
import { History } from './components/History.jsx'

const TABS = [
  { id: 'draw', label: 'Pioche', icon: '🎲' },
  { id: 'session', label: 'Séance', icon: '🏟' },
  { id: 'library', label: 'Consignes', icon: '📚' },
  { id: 'zones', label: 'Zones', icon: '🗺' },
  { id: 'history', label: 'Progrès', icon: '📈' },
]

export default function App() {
  const [tab, setTab] = useState('draw')
  const data = useAppData()

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          ⚽ <span>Training Home</span>
        </h1>
        <button
          className={`sound-toggle ${data.settings.soundOn ? '' : 'off'}`}
          onClick={data.toggleSound}
          title={data.settings.soundOn ? 'Couper le son' : 'Activer le son'}
        >
          {data.settings.soundOn ? '🔊' : '🔇'}
        </button>
      </header>

      {tab === 'draw' && (
        <DrawScreen
          consignes={data.consignes}
          history={data.history}
          addHistoryEntry={data.addHistoryEntry}
          soundOn={data.settings.soundOn}
        />
      )}
      {tab === 'session' && (
        <SessionMode
          consignes={data.consignes}
          addHistoryEntry={data.addHistoryEntry}
          soundOn={data.settings.soundOn}
        />
      )}
      {tab === 'library' && (
        <Library
          consignes={data.consignes}
          addConsigne={data.addConsigne}
          updateConsigne={data.updateConsigne}
          deleteConsigne={data.deleteConsigne}
        />
      )}
      {tab === 'zones' && <ZonesMap />}
      {tab === 'history' && <History history={data.history} deleteHistoryEntry={data.deleteHistoryEntry} />}

      <nav className="nav">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
            <span className="nav-icon">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  )
}
