import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Info, Search, X } from 'lucide-react';
import { GIFT_TEMPLATES } from '../data/gifts';
import { translations } from '../i18n/translations';
import { hapticImpact } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';
import type { GiftCategory, GiftTemplate } from '../types/gift';
import { ChristmasTreeBannerArt } from './GiftArtwork';

const CATEGORIES: { id: GiftCategory | 'all'; key: keyof TranslationsHomeKeys }[] = [
  { id: 'all', key: 'all' },
  { id: 'trending', key: 'trending' },
  { id: 'fun', key: 'fun' },
  { id: 'love', key: 'love' },
  { id: 'holiday', key: 'holiday' },
];

type TranslationsHomeKeys = {
  all: string;
  trending: string;
  fun: string;
  love: string;
  holiday: string;
};

export const CreateView: React.FC = () => {
  const {
    language,
    categoryFilter,
    setCategoryFilter,
    searchQuery,
    setSearchQuery,
    showChristmasBanner,
    dismissChristmasBanner,
    openComposer,
    openInfoSheet,
  } = useGiftStore();

  const t = translations[language].home;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GIFT_TEMPLATES.filter((item) => {
      const matchesCat = categoryFilter === 'all' || item.category === categoryFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [categoryFilter, searchQuery]);

  const grouped = useMemo(() => {
    const order: GiftCategory[] = ['trending', 'fun', 'love', 'holiday'];
    const map = new Map<GiftCategory, GiftTemplate[]>();
    for (const cat of order) {
      const items = filtered.filter((g) => g.category === cat);
      if (items.length > 0) map.set(cat, items);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="px-4 pt-4 pb-28 space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[var(--text-primary)]">
          {t.chooseGifft}
        </h1>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.08] text-[var(--text-secondary)] tabular-nums">
          {filtered.length}
        </span>
      </div>

      {/* Dismissible Christmas Hero Banner (from screenshot 130582) */}
      <AnimatePresence>
        {showChristmasBanner && categoryFilter === 'all' && !searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#EDE9FE] via-[#E0E7FF] to-[#DBEAFE] dark:from-[#1E1B4B] dark:via-[#1E293B] dark:to-[#0F172A] p-5 shadow-sm border border-black/5 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => {
                hapticImpact('light');
                dismissChristmasBanner();
              }}
              aria-label="Dismiss banner"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/10 dark:bg-white/10 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-black/15 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-between gap-3">
              <div className="space-y-3 z-10">
                <h2 className="text-[22px] font-extrabold leading-tight text-slate-900 dark:text-white">
                  {t.christmasTitle}
                </h2>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="button"
                  onClick={() => {
                    hapticImpact('medium');
                    setCategoryFilter('holiday');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#14532D] hover:bg-[#166534] text-white text-sm font-semibold shadow-sm"
                >
                  <span>{t.explore}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
              <ChristmasTreeBannerArt className="w-28 h-28 shrink-0 -mr-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4.5 h-4.5 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full h-11 pl-10 pr-9 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]/40 transition-shadow"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {CATEGORIES.map((cat) => {
          const active = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                hapticImpact('light');
                setCategoryFilter(cat.id);
              }}
              className={`shrink-0 min-h-[38px] px-4 rounded-full text-sm font-semibold transition-all ${
                active
                  ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] shadow-sm'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t[cat.key]}
            </button>
          );
        })}
      </div>

      {/* Gift Cards Grouped by Category */}
      {grouped.length === 0 ? (
        <div className="py-16 text-center space-y-2">
          <p className="text-3xl">🎁</p>
          <p className="text-[15px] font-medium text-[var(--text-secondary)]">{t.noResults}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(([cat, items]) => (
            <section key={cat} className="space-y-3">
              <div className="flex items-center justify-between px-0.5">
                <h2 className="text-[18px] font-bold tracking-tight text-[var(--text-primary)]">
                  {t[cat]}
                </h2>
                <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                  {items.length}
                </span>
              </div>

              <div className="space-y-3">
                {items.map((gift) => (
                  <GiftCatalogCard
                    key={gift.id}
                    gift={gift}
                    onSelect={() => {
                      hapticImpact('medium');
                      openComposer(gift);
                    }}
                    onInfo={() => {
                      hapticImpact('light');
                      openInfoSheet(gift);
                    }}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

interface GiftCatalogCardProps {
  gift: GiftTemplate;
  onSelect: () => void;
  onInfo: () => void;
}

const GiftCatalogCard: React.FC<GiftCatalogCardProps> = ({ gift, onSelect, onInfo }) => {
  return (
    <motion.div
      whileTap={{ scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      style={{ backgroundColor: gift.cardBg, color: gift.cardText }}
      className="relative group cursor-pointer rounded-[22px] p-4 min-h-[104px] flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-black/5 dark:border-white/10"
    >
      {/* Subtle radial sheen */}
      <div
        className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: gift.accentColor }}
      />

      {/* Left Artwork */}
      <div className="relative z-10 w-16 h-16 rounded-2xl bg-black/10 dark:bg-black/15 backdrop-blur-sm flex items-center justify-center text-4xl shrink-0 shadow-inner">
        <span className="drop-shadow-sm">{gift.emoji}</span>
      </div>

      {/* Title & Tagline */}
      <div className="relative z-10 flex-1 min-w-0 pr-8">
        <h3 className="text-[19px] font-bold leading-snug tracking-tight truncate">
          {gift.title}
        </h3>
        <p className="text-[13px] opacity-80 font-medium truncate mt-0.5">{gift.tagline}</p>
        {gift.badge && (
          <span className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white/90 text-slate-900 shadow-xs">
            {gift.badge}
          </span>
        )}
      </div>

      {/* (i) Info Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onInfo();
        }}
        aria-label={`About ${gift.title}`}
        className="relative z-20 self-start w-8 h-8 rounded-full bg-black/15 hover:bg-black/25 flex items-center justify-center transition-colors shrink-0"
      >
        <Info className="w-4 h-4" strokeWidth={2.4} />
      </button>
    </motion.div>
  );
};
