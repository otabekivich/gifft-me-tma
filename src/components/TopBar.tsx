import React from 'react';
import { Gift, Mail, Moon, Sun } from 'lucide-react';
import { hapticImpact } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';

export const TopBar: React.FC = () => {
  const { theme, setTheme, setActiveTab, gifts } = useGiftStore();
  const unreadCount = gifts.filter((g) => g.direction === 'received' && !g.opened).length;

  return (
    <header className="sticky top-0 z-30 safe-top bg-[var(--bg-glass)] backdrop-blur-xl border-b border-[var(--border-hairline)]">
      <div className="mx-auto max-w-md px-4 h-13 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            hapticImpact('light');
            setActiveTab('create');
          }}
          className="flex items-center gap-2.5 min-h-[44px] focus:outline-none"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FF4B6E] to-[#FF8A3D] flex items-center justify-center shadow-sm">
            <Gift className="w-4 h-4 text-white" strokeWidth={2.3} />
          </span>
          <div className="text-left leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
              Gifft.me
            </span>
            <span className="block text-[10px] font-medium text-[var(--text-secondary)]">
              Syurpriz Sovg‘a Xizmati
            </span>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          {/* Challenge NEW badge button (from screenshots 130573 / 130576) */}
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              setActiveTab('discover');
            }}
            aria-label="Open gifts challenge"
            className="relative min-w-[44px] min-h-[44px] px-2.5 rounded-xl flex flex-col items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <Gift className="w-4.5 h-4.5 text-[#FF4B6E]" strokeWidth={2.2} />
            <span className="text-[9px] font-extrabold tracking-wider text-[#FF4B6E] leading-none mt-0.5">
              YANGI
            </span>
          </button>

          {/* Inbox / My Giffts button */}
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              setActiveTab('my-giffts');
            }}
            aria-label="My Giffts Inbox"
            className="relative min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <Mail className="w-5 h-5 text-[var(--text-primary)]" strokeWidth={2} />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF4B6E] ring-2 ring-[var(--bg-secondary)]" />
            )}
          </button>

          {/* Theme switcher */}
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              setTheme(theme === 'dark' ? 'light' : 'dark');
            }}
            aria-label="Toggle theme"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4.5 h-4.5 text-amber-400" strokeWidth={2} />
            ) : (
              <Moon className="w-4.5 h-4.5 text-slate-700" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
