import React from 'react';
import { motion } from 'framer-motion';
import { Gift, Inbox, Menu, Sparkles } from 'lucide-react';
import { translations } from '../i18n/translations';
import { hapticImpact } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';
import type { AppTab } from '../types/gift';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, language, gifts } = useGiftStore();
  const t = translations[language].tabs;
  const unreadCount = gifts.filter((g) => g.direction === 'received' && !g.opened).length;

  const items: { id: AppTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'create', label: t.create, icon: <Gift className="w-5 h-5" strokeWidth={2.1} /> },
    { id: 'discover', label: t.discover, icon: <Sparkles className="w-5 h-5" strokeWidth={2.1} /> },
    {
      id: 'my-giffts',
      label: t.myGiffts,
      icon: <Inbox className="w-5 h-5" strokeWidth={2.1} />,
      badge: unreadCount,
    },
    { id: 'menu', label: t.menu, icon: <Menu className="w-5 h-5" strokeWidth={2.1} /> },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 inset-x-0 z-30 safe-bottom bg-[var(--bg-glass)] backdrop-blur-2xl border-t border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-md px-2 pt-1.5 flex items-center justify-around">
        {items.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (active) return;
                hapticImpact('light');
                setActiveTab(item.id);
              }}
              className="relative flex flex-col items-center justify-center min-w-[64px] min-h-[48px] px-3 py-1 rounded-2xl transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="bottom-nav-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-2xl bg-black/[0.06] dark:bg-white/[0.09]"
                />
              )}
              <span
                className={`relative z-10 transition-colors ${
                  active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {item.icon}
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#FF4B6E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                ) : null}
              </span>
              <span
                className={`relative z-10 text-[11px] font-semibold mt-0.5 transition-colors ${
                  active ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
