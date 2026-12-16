import { Home, Dumbbell, Utensils, Refrigerator, type LucideIcon } from 'lucide-react';

export type Tab = 'home' | 'gym' | 'diet' | 'pantry';

export interface BottomNavProps {
    currentTab: Tab;
    onSelectTab: (tab: Tab) => void;
}

interface TabItem {
    id: Tab;
    label: string;
    icon: LucideIcon;
}

const TABS: TabItem[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'gym', label: 'Gym', icon: Dumbbell },
    { id: 'diet', label: 'Diet', icon: Utensils },
    { id: 'pantry', label: 'Pantry', icon: Refrigerator },
];

export function BottomNav({ currentTab, onSelectTab }: BottomNavProps) {
    return (
        <nav
            className="safe-area-inset-bottom"
            style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                background: 'rgba(9, 13, 22, 0.95)',
                backdropFilter: 'blur(12px)',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '8px',
                paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 8px)',
                zIndex: 50,
            }}
        >
            {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = currentTab === tab.id;

                return (
                    <button
                        key={tab.id}
                        onClick={() => onSelectTab(tab.id)}
                        style={{
                            background: 'none',
                            border: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 4,
                            padding: '4px 12px',
                            cursor: 'pointer',
                            color: isActive ? '#38bdf8' : '#64748b',
                            transition: 'color 0.15s ease',
                        }}
                    >
                        <Icon size={22} color={isActive ? '#38bdf8' : '#64748b'} />
                        <span
                            style={{
                                fontSize: 11,
                                fontWeight: isActive ? 600 : 500,
                                letterSpacing: '0.02em',
                            }}
                        >
                            {tab.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}