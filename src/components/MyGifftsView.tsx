import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, MessageCircle, Play, Plus } from 'lucide-react';
import { GIFT_TEMPLATES } from '../data/gifts';
import { translations } from '../i18n/translations';
import { hapticImpact } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';

export const MyGifftsView: React.FC = () => {
  const {
    language,
    user,
    gifts,
    openUnboxing,
    setAuthSheetOpen,
    setActiveTab,
  } = useGiftStore();

  const [tab, setTab] = useState<'received' | 'sent'>('received');
  const t = translations[language].myGiffts;

  const filteredGifts = gifts.filter((g) => g.direction === tab);

  return (
    <div className="px-4 pt-5 pb-28 space-y-6">
      {/* Thank you header (from screenshot 130573) */}
      <div className="text-center space-y-2 py-2">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FF4B6E]/15 flex items-center justify-center">
          <Gift className="w-8 h-8 text-[#FF4B6E]" strokeWidth={2.2} />
        </div>
        <p className="text-[14px] font-medium text-[var(--text-secondary)]">{t.thankYou}</p>
        <h1 className="text-[24px] font-extrabold tracking-tight text-[var(--text-primary)]">
          {t.serviceName}
        </h1>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-[var(--border-hairline)]" />
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {t.yourGifts}
        </span>
        <div className="h-px flex-1 bg-[var(--border-hairline)]" />
      </div>

      {/* Blue Get Gifts Feed Card with 4 floating balloons (from screenshot 130575) */}
      {user.isGuest && (
        <div className="relative pt-5">
          {/* Floating Balloons */}
          <div className="absolute top-0 inset-x-8 flex justify-between pointer-events-none">
            <span className="w-6 h-7 rounded-full bg-purple-400 shadow-sm animate-float-slow" />
            <span
              className="w-6 h-7 rounded-full bg-lime-400 shadow-sm animate-float-slow"
              style={{ animationDelay: '0.4s' }}
            />
            <span
              className="w-6 h-7 rounded-full bg-rose-400 shadow-sm animate-float-slow"
              style={{ animationDelay: '0.8s' }}
            />
            <span
              className="w-6 h-7 rounded-full bg-amber-300 shadow-sm animate-float-slow"
              style={{ animationDelay: '1.2s' }}
            />
          </div>

          <div className="rounded-[24px] bg-gradient-to-br from-[#0066FF] to-[#0052CC] text-white p-6 text-center space-y-3 shadow-md">
            <h2 className="text-[20px] font-extrabold">{t.feedTitle}</h2>
            <p className="text-[14px] text-white/90 leading-relaxed max-w-xs mx-auto">
              {t.feedDesc}
            </p>
            <p className="text-[13px] font-bold text-white/95">{t.viewSaved} 👇</p>
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => {
                hapticImpact('medium');
                setAuthSheetOpen(true);
              }}
              className="mt-1 px-7 py-2.5 rounded-full bg-white text-slate-900 font-bold text-[15px] shadow-sm hover:bg-slate-50 transition-colors"
            >
              {t.signUp}
            </motion.button>
          </div>
        </div>
      )}

      {/* Segmented Control: Received / Created */}
      <div className="grid grid-cols-2 p-1 rounded-2xl bg-black/[0.05] dark:bg-white/[0.06] border border-[var(--border-hairline)]">
        {(['received', 'sent'] as const).map((mode) => {
          const active = tab === mode;
          const count = gifts.filter((g) => g.direction === mode).length;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => {
                hapticImpact('light');
                setTab(mode);
              }}
              className={`min-h-[40px] rounded-xl text-[14px] font-bold transition-all flex items-center justify-center gap-1.5 ${
                active
                  ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <span>{mode === 'received' ? t.receivedTab : t.sentTab}</span>
              <span className="text-xs opacity-75 tabular-nums">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Gift Feed List */}
      {filteredGifts.length === 0 ? (
        <div className="rounded-3xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-8 text-center space-y-4">
          <p className="text-4xl">🎁</p>
          <p className="text-[14px] font-medium text-[var(--text-secondary)]">{t.noGifts}</p>
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => {
              hapticImpact('medium');
              setActiveTab('create');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-primary)] text-white text-sm font-bold"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi sovg‘a yaratish</span>
          </motion.button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredGifts.map((gift) => {
            const tpl = GIFT_TEMPLATES.find((x) => x.id === gift.templateId);
            return (
              <motion.div
                key={gift.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  hapticImpact('medium');
                  openUnboxing(gift);
                }}
                role="button"
                tabIndex={0}
                className="cursor-pointer rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-hairline)] p-4 flex items-center gap-3.5 shadow-xs hover:shadow-sm transition-shadow"
              >
                <div
                  className="w-13 h-13 rounded-2xl flex items-center justify-center text-3xl shrink-0"
                  style={{ backgroundColor: tpl?.cardBg ?? gift.themeColor }}
                >
                  {tpl?.emoji ?? '🎁'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[16px] font-bold text-[var(--text-primary)] truncate">
                      {gift.title}
                    </h3>
                    {!gift.opened && gift.direction === 'received' && (
                      <span className="px-2 py-0.5 rounded-full bg-[#FF4B6E] text-white text-[10px] font-extrabold uppercase">
                        Yangi
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] truncate">
                    {gift.direction === 'received'
                      ? `${gift.senderName}dan`
                      : `${gift.recipientName}ga`}
                  </p>
                  {gift.replies.length > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-primary)] mt-1 tabular-nums">
                      <MessageCircle className="w-3 h-3" />
                      {gift.replies.length} ta javob
                    </span>
                  )}
                </div>

                <span className="min-h-[36px] px-3.5 rounded-xl bg-black/[0.05] dark:bg-white/[0.08] text-[13px] font-bold text-[var(--text-primary)] flex items-center gap-1.5 shrink-0">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{t.openGift}</span>
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};
