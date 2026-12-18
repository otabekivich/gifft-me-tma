import React from 'react';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  ExternalLink,
  Globe,
  HelpCircle,
  Info,
  LogOut,
  MessageSquarePlus,
  Moon,
  ShieldAlert,
  Sun,
  UserCheck,
} from 'lucide-react';
import { GIFT_TEMPLATES } from '../data/gifts';
import { translations } from '../i18n/translations';
import { hapticImpact, openExternalUrl } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';
import type { LanguageCode, LegalDocType } from '../types/gift';

const LEGAL_ITEMS: { id: LegalDocType; label: string }[] = [
  { id: 'cookies', label: 'Cookies' },
  { id: 'terms', label: 'Terms' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'dmca', label: 'DMCA' },
];

const SOCIALS = [
  { name: 'Facebook', badge: 'f', color: '#1877F2', url: 'https://facebook.com' },
  { name: 'Instagram', badge: 'IG', color: '#E4405F', url: 'https://instagram.com' },
  { name: 'Telegram', badge: 'TG', color: '#2AABEE', url: 'https://t.me/gifftme' },
  { name: 'Youtube', badge: 'YT', color: '#FF0000', url: 'https://youtube.com' },
  { name: 'Tiktok', badge: 'TT', color: '#111827', url: 'https://tiktok.com' },
];

export const MenuView: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    user,
    signOut,
    setAuthSheetOpen,
    setActiveTab,
    setCategoryFilter,
    openComposer,
    setFeedbackType,
    setLegalDoc,
    setAboutOpen,
    showToast,
  } = useGiftStore();

  const t = translations[language].menu;

  const holidayGifts = GIFT_TEMPLATES.filter((g) => g.category === 'holiday');
  const coreGifts = GIFT_TEMPLATES.filter((g) => g.category !== 'holiday').slice(0, 12);

  return (
    <div className="px-4 pt-4 pb-28 space-y-6">
      {/* User / Guest Card (from screenshot 130574) */}
      <div className="rounded-[24px] bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {user.isGuest ? 'Mehmon rejimi' : t.signedInAs}
            </p>
            <h2 className="text-[22px] font-extrabold text-[var(--text-primary)] mt-0.5">
              {user.isGuest ? t.hiGuest : user.name}
            </h2>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex items-center justify-center">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {user.isGuest ? (
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              hapticImpact('medium');
              setAuthSheetOpen(true);
            }}
            className="w-full min-h-[46px] rounded-2xl bg-[#128C4E] hover:bg-[#0F7641] text-white font-bold text-[15px] shadow-xs transition-colors"
          >
            {t.signUpOrLogin}
          </motion.button>
        ) : (
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              signOut();
              showToast('Tizimdan chiqildi');
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-500 hover:text-rose-600"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.signOut}</span>
          </button>
        )}
      </div>

      {/* Settings: Language & Appearance (from screenshot 130570) */}
      <section className="space-y-2.5">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.settings}
        </h3>
        <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] overflow-hidden">
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-[var(--text-secondary)]" />
              <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                {t.myLanguage}
              </span>
            </div>
            <select
              value={language}
              onChange={(e) => {
                hapticImpact('light');
                setLanguage(e.target.value as LanguageCode);
              }}
              aria-label={t.myLanguage}
              className="min-h-[38px] px-3 rounded-xl bg-black/[0.05] dark:bg-white/[0.08] text-[14px] font-semibold text-[var(--text-primary)] border border-[var(--border-hairline)] focus:outline-none"
            >
              <option value="en">English</option>
              <option value="uz">O‘zbekcha</option>
              <option value="ru">Русский</option>
            </select>
          </div>

          <div className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-indigo-400" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
              <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                {t.appearance}
              </span>
            </div>
            <div className="flex p-0.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.08]">
              {(['dark', 'light'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    hapticImpact('light');
                    setTheme(mode);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    theme === mode
                      ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {mode === 'dark' ? t.darkMode : t.lightMode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Navigation Links (from screenshot 130570) */}
      <section className="space-y-2.5">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.main}
        </h3>
        <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)] overflow-hidden">
          {[
            { label: t.home, action: () => setActiveTab('create') },
            {
              label: t.createNew,
              action: () => {
                setCategoryFilter('all');
                setActiveTab('create');
              },
              bold: true,
            },
            { label: t.discoverAll, action: () => setActiveTab('discover') },
            { label: t.myGiffts, action: () => setActiveTab('my-giffts') },
            { label: t.about, action: () => setAboutOpen(true) },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                hapticImpact('light');
                item.action();
              }}
              className="w-full min-h-[48px] px-4 flex items-center justify-between text-left hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
            >
              <span
                className={`text-[15px] text-[var(--text-primary)] ${
                  item.bold ? 'font-bold' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
              <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
            </button>
          ))}
        </div>
      </section>

      {/* Gift Types & Holiday Quick Jump (from screenshots 130571, 130569, 130567) */}
      <section className="space-y-2.5">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.giftTypes}
        </h3>
        <div className="flex flex-wrap gap-2">
          {coreGifts.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                hapticImpact('light');
                openComposer(g);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-[13px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/40 transition-colors"
            >
              <span>{g.emoji}</span>
              <span>{g.title}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2.5">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.holidayGifts}
        </h3>
        <div className="flex flex-wrap gap-2">
          {holidayGifts.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                hapticImpact('light');
                openComposer(g);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-[13px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]/40 transition-colors"
            >
              <span>{g.emoji}</span>
              <span>{g.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Other Projects (from screenshot 130567) */}
      <section className="space-y-2.5">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.otherProjects}
        </h3>
        <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {[
            { name: 'AI Message Maker "Olivia"', badge: 'O', color: '#128C4E', url: 'https://gifft.me' },
            { name: 'Surprise Gift Blog', badge: '🎁', color: '#2563EB', url: 'https://gifft.me' },
            { name: 'Virtual Hair Studio', badge: '✂️', color: '#EC4899', url: 'https://gifft.me' },
          ].map((proj) => (
            <button
              key={proj.name}
              type="button"
              onClick={() => {
                hapticImpact('light');
                openExternalUrl(proj.url);
              }}
              className="w-full min-h-[48px] px-4 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-7 h-7 rounded-lg text-white text-xs font-bold flex items-center justify-center"
                  style={{ backgroundColor: proj.color }}
                >
                  {proj.badge}
                </span>
                <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                  {proj.name}
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-[var(--text-secondary)]" />
            </button>
          ))}
        </div>
      </section>

      {/* Networks + Community Callout (from screenshot 130572) */}
      <section className="space-y-3">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.networks}
        </h3>
        <div className="grid grid-cols-5 gap-2">
          {SOCIALS.map((soc) => (
            <button
              key={soc.name}
              type="button"
              onClick={() => {
                hapticImpact('light');
                openExternalUrl(soc.url);
              }}
              className="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)]"
            >
              <span
                className="w-9 h-9 rounded-full text-white text-xs font-extrabold flex items-center justify-center"
                style={{ backgroundColor: soc.color }}
              >
                {soc.badge}
              </span>
              <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate w-full text-center">
                {soc.name}
              </span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#128C4E] text-white p-4 flex items-center gap-3 shadow-sm">
          <span className="w-11 h-11 rounded-xl bg-white/95 text-2xl flex items-center justify-center shrink-0">
            👩🏻
          </span>
          <p className="text-[13px] font-semibold leading-snug">{t.communityCallout}</p>
        </div>
      </section>

      {/* Feedback about Gifft.me (from screenshot 130566) */}
      <section className="space-y-2.5">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.feedbackTitle}
        </h3>
        <div className="rounded-[22px] bg-[var(--bg-secondary)] border border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              setFeedbackType('question');
            }}
            className="w-full min-h-[48px] px-4 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[15px] font-medium text-[var(--text-primary)]">
              <HelpCircle className="w-4.5 h-4.5 text-[var(--text-secondary)]" />
              {t.askQuestion}
            </span>
            <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              setFeedbackType('problem');
            }}
            className="w-full min-h-[48px] px-4 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[15px] font-medium text-[var(--text-primary)]">
              <ShieldAlert className="w-4.5 h-4.5 text-[var(--text-secondary)]" />
              {t.reportProblem}
            </span>
            <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
          <button
            type="button"
            onClick={() => {
              hapticImpact('light');
              setFeedbackType('improvement');
            }}
            className="w-full min-h-[48px] px-4 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3 text-[15px] font-medium text-[var(--text-primary)]">
              <MessageSquarePlus className="w-4.5 h-4.5 text-[var(--text-secondary)]" />
              {t.suggestImprovement}
            </span>
            <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
        </div>
      </section>

      {/* Boring Legal & Footer (from screenshot 130566) */}
      <footer className="pt-2 pb-4 text-center space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-[var(--border-hairline)]" />
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            {t.boringLegal}
          </span>
          <div className="h-px flex-1 bg-[var(--border-hairline)]" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {LEGAL_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                hapticImpact('light');
                setLegalDoc(item.id);
              }}
              className="text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-1 text-xs text-[var(--text-secondary)]">
          <p className="font-medium">{t.madeWithLove}</p>
          <p>© 2017-2026 gifftme LLC</p>
          <p className="inline-flex items-center gap-1 opacity-75 tabular-nums">
            <Info className="w-3 h-3" /> v 6.30.0
          </p>
        </div>
      </footer>
    </div>
  );
};
