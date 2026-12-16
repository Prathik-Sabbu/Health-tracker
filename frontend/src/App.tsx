import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { BottomNav, type Tab } from './components/BottomNav';

export type ModalScreen = 'none' | 'store' | 'settings' | 'profile';

export default function App() {
  const [points, setPoints] = useState(120);
  const [isOnline, setIsOnline] = useState(true);
  const [currentTab, setCurrentTab] = useState<Tab>('home');
  const [activeModal, setActiveModal] = useState<ModalScreen>('none');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopBar
        userName="Prathik"
        points={points}
        syncStatus={{
          isOnline,
          lastSynced: '4:38 PM',
          pendingCount: isOnline ? 0 : 3,
        }}
        onOpenProfile={() => setActiveModal('profile')}
        onOpenStore={() => setActiveModal('store')}
        onOpenSettings={() => setActiveModal('settings')}
      />

      <main
        style={{
          padding: 16,
          flex: 1,
          paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 70px)',
        }}
      >
        <div className="card" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 18, marginBottom: 8 }}>TopBar & Nav Live Preview</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 16 }}>
            Toggle state below or tap the top bar / bottom bar icons to test navigation:
          </p>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            <button
              onClick={() => setPoints((p) => (p > 0 ? -350 : 120))}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                background: points < 0 ? 'var(--accent-red)' : 'var(--accent-green)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Toggle Points: {points > 0 ? '+120 pts' : '-350 pts'}
            </button>

            <button
              onClick={() => setIsOnline((o) => !o)}
              style={{
                padding: '8px 14px',
                borderRadius: 8,
                background: isOnline ? 'var(--bg-surface)' : 'var(--accent-yellow)',
                color: isOnline ? 'var(--text-main)' : '#000',
                border: '1px solid var(--border-color)',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              Toggle Network: {isOnline ? 'Online (Synced)' : 'Offline (3 pending)'}
            </button>
          </div>

          <div
            style={{
              padding: 12,
              borderRadius: 8,
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-color)',
            }}
          >
            <p style={{ fontSize: 14, margin: '4px 0' }}>
              Active Tab: <strong style={{ color: '#38bdf8' }}>{currentTab.toUpperCase()}</strong>
            </p>
            <p style={{ fontSize: 14, margin: '4px 0' }}>
              Active Modal:{' '}
              <strong style={{ color: activeModal === 'none' ? 'var(--text-muted)' : '#a78bfa' }}>
                {activeModal.toUpperCase()}
              </strong>
            </p>

            {activeModal !== 'none' && (
              <button
                onClick={() => setActiveModal('none')}
                style={{
                  marginTop: 8,
                  padding: '6px 12px',
                  borderRadius: 6,
                  background: 'var(--border-color)',
                  color: '#fff',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                Close Modal
              </button>
            )}
          </div>
        </div>
      </main>

      <BottomNav currentTab={currentTab} onSelectTab={setCurrentTab} />
    </div>
  );
}