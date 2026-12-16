import { Settings, Star, AlertCircle, Flame } from 'lucide-react';

export interface SyncStatus {
    isOnline: boolean;
    lastSynced?: string;         // e.g. "4:38 PM"
    pendingCount?: number;       // e.g. 3 changes waiting to upload
}

interface TopBarProps {
    userName?: string;
    points?: number;             // can be positive or negative
    syncStatus?: SyncStatus;
    streakDays?: number;
    onOpenProfile?: () => void;
    onOpenSettings: () => void;
    onOpenStore?: () => void;
}

export function TopBar({
    userName = 'Prathik',
    points = 0,
    syncStatus = { isOnline: true, lastSynced: 'Just now', pendingCount: 0 },
    streakDays = 0,
    onOpenProfile,
    onOpenStore,
    onOpenSettings
}: TopBarProps) {
    const isDebt = points < 0;

    return (
        <header className="safe-area-inset-top" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)',
            paddingBottom: '12px',
            paddingLeft: '16px',
            paddingRight: '16px',
            borderBottom: '1px solid var(--border-color)',
            background: 'rgba(9, 13, 22, 0.85)',
            backdropFilter: 'blur(10px)',
            position: 'sticky',
            top: 0,
            zIndex: 40
        }}>
            {/* 1. Left: Avatar + Name + Sync subtitle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                    onClick={onOpenProfile}
                    style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 'bold',
                        fontSize: 14,
                        cursor: 'pointer'
                    }}
                >
                    {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{userName}</div>
                    {/* Sync status indicator */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--text-subtle)' }}>
                        <span style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: syncStatus.isOnline ? 'var(--accent-green)' : 'var(--accent-yellow)'
                        }} />
                        {syncStatus.isOnline
                            ? `Synced ${syncStatus.lastSynced ?? 'recently'}`
                            : `${syncStatus.pendingCount ?? 0} waiting`}
                    </div>
                </div>
            </div>

            {/* 2. Center/Right: Points badge (with debt warning if negative) */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                    onClick={onOpenStore}
                    style={{
                        padding: '4px 10px',
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        cursor: 'pointer',
                        background: isDebt ? 'rgba(239, 68, 68, 0.15)' : 'rgba(0, 255, 34, 0.45)',
                        color: isDebt ? 'var(--accent-red)' : 'var(--accent-white)',
                        border: `1px solid ${isDebt ? 'rgba(239, 68, 68, 0.3)' : 'rgba(21, 255, 0, 0.78)'}`
                    }}>
                    {isDebt ? <AlertCircle size={13} /> : <Star size={13} />}
                    <span>{points > 0 ? `+${points}` : points} pts</span>
                </div>
                {/* Streak Fire badge */}
                <div style={{
                    padding: '4px 8px',
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    background: 'rgba(249, 115, 22, 0.15)',
                    color: '#f97316',
                    border: '1px solid rgba(249, 115, 22, 0.3)'
                }}>
                    <Flame size={13} fill="#f97316" />
                    <span>{streakDays}d</span>
                </div>

                {/* 3. Settings Gear button */}
                <button
                    onClick={onOpenSettings}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        padding: 4
                    }}
                >
                    <Settings size={20} />
                </button>
            </div>
        </header>
    );
}
