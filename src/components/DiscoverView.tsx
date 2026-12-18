import React from 'react';
import { motion } from 'framer-motion';
import { Check, RotateCcw, Trophy } from 'lucide-react';
import { GIFT_TEMPLATES } from '../data/gifts';
import { translations } from '../i18n/translations';
import { hapticImpact } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';
import { CheckeredCatMascot } from './GiftArtwork';

export const DiscoverView: React.FC = () => {
  const {
    language,
    challengeOpenedIds,
    startChallengeNext,
    resetChallenge,
    openTemplateDemo,
  } = useGiftStore();

  const t = translations[language].discover;
  const challengeGifts = GIFT_TEMPLATES.filter((g) => g.isChallenge).slice(0, 8);
  const openedCount = challengeOpenedIds.length;
  const isComplete = openedCount >= 8;

  return (
    <div className="px-4 pt-4 pb-28 space-y-6">
      <h1 className="text-[28px] font-extrabold tracking-tight text-center text-[var(--text-primary)]">
        {t.title}
      </h1>

      {/* Featured Challenge Card (from screenshot 130576) */}
      <div className="rounded-[28px] bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-6 shadow-sm flex flex-col items-center text-center space-y-5">
        <div className="animate-float-slow">
          <CheckeredCatMascot className="w-40 h-40" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-[22px] font-extrabold tracking-tight text-[var(--text-primary)]">
            {isComplete ? t.completedTitle : t.challengeTitle}
          </h2>
          <p className="text-[15px] font-bold text-[var(--text-secondary)] tabular-nums">
            {t.openedProgress.replace('{count}', String(openedCount))}
          </p>
        </div>

        {/* 8-Segment Progress Bar + Gold Trophy */}
        <div className="w-full flex items-center gap-3">
          <div className="flex-1 grid grid-cols-8 gap-1.5">
            {Array.from({ length: 8 }).map((_, idx) => {
              const filled = idx < openedCount;
              return (
                <motion.div
                  key={idx}
                  initial={false}
                  animate={{
                    scale: filled ? [1, 1.08, 1] : 1,
                    backgroundColor: filled ? '#128C4E' : 'rgba(148, 163, 184, 0.28)',
                  }}
                  transition={{ duration: 0.3 }}
                  className="h-3 rounded-sm"
                />
              );
            })}
          </div>
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
              isComplete
                ? 'bg-amber-400/20 border-amber-400 text-amber-500'
                : 'bg-black/[0.04] dark:bg-white/[0.05] border-[var(--border-hairline)] text-amber-500/70'
            }`}
          >
            <Trophy className="w-5 h-5" />
          </div>
        </div>

        {/* Primary CTA */}
        <div className="w-full flex gap-2">
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              hapticImpact('medium');
              if (isComplete) {
                resetChallenge();
              } else {
                startChallengeNext();
              }
            }}
            className="flex-1 min-h-[50px] rounded-2xl bg-[#128C4E] hover:bg-[#0F7641] text-white text-[16px] font-bold shadow-sm flex items-center justify-center gap-2 transition-colors"
          >
            {isComplete ? (
              <>
                <RotateCcw className="w-4.5 h-4.5" />
                <span>{t.resetChallenge}</span>
              </>
            ) : (
              <span>{openedCount === 0 ? t.startChallenge : t.continueChallenge}</span>
            )}
          </motion.button>
        </div>
      </div>

      {/* 8 Challenge Gift Checklist */}
      <div className="grid grid-cols-2 gap-3">
        {challengeGifts.map((gift) => {
          const isOpened = challengeOpenedIds.includes(gift.id);
          return (
            <motion.button
              key={gift.id}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => {
                hapticImpact('light');
                openTemplateDemo(gift);
              }}
              className="relative text-left p-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] flex items-center gap-3 shadow-xs hover:shadow-sm transition-shadow"
            >
              <span
                className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0"
                style={{ backgroundColor: gift.cardBg }}
              >
                {gift.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                  {gift.title}
                </p>
                <p className="text-[11px] font-medium text-[var(--text-secondary)] truncate">
                  {gift.tagline}
                </p>
              </div>
              {isOpened && (
                <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#128C4E] text-white flex items-center justify-center">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
