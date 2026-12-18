import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Gift, MessageCircle, X } from 'lucide-react';
import { GIFT_TEMPLATES } from '../data/gifts';
import { translations } from '../i18n/translations';
import { hapticImpact, hapticNotification } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';
import type { GiftMechanic } from '../types/gift';
import { DeliveryTruckIcon, GiftBox3D } from './GiftArtwork';

type UnboxingStage = 'loading' | 'closed' | 'untying' | 'opening' | 'burst' | 'mechanic' | 'revealed';

const SPHERE_COLORS = ['#FACC15', '#22C55E', '#EC4899', '#38BDF8', '#A855F7', '#F97316'];

export const UnboxingModal: React.FC = () => {
  const {
    activeUnboxingGift,
    closeUnboxing,
    markGiftOpened,
    addReplyToGift,
    setActiveTab,
    language,
    showToast,
  } = useGiftStore();

  const t = translations[language].unboxing;
  const [stage, setStage] = useState<UnboxingStage>('loading');
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyMsg, setReplyMsg] = useState('');
  const [replyName, setReplyName] = useState('');

  // Interactive mini-game states
  const [scratchedTiles, setScratchedTiles] = useState<number[]>([]);
  const [poppedBubbles, setPoppedBubbles] = useState<number[]>([]);
  const [eggTaps, setEggTaps] = useState(0);
  const [sliderVal, setSliderVal] = useState(0);
  const [candlesOut, setCandlesOut] = useState<number[]>([]);
  const [poppedBalloons, setPoppedBalloons] = useState<number[]>([]);

  const template = useMemo(
    () => GIFT_TEMPLATES.find((g) => g.id === activeUnboxingGift?.templateId),
    [activeUnboxingGift]
  );

  const mechanic: GiftMechanic = template?.mechanic ?? 'box';
  const hasInteractiveMechanic = ['scratch', 'bubble', 'egg', 'captcha', 'cake', 'balloons'].includes(
    mechanic
  );

  useEffect(() => {
    if (!activeUnboxingGift) return;
    setStage('loading');
    setReplyOpen(false);
    setReplyMsg('');
    setReplyName('');
    setScratchedTiles([]);
    setPoppedBubbles([]);
    setEggTaps(0);
    setSliderVal(0);
    setCandlesOut([]);
    setPoppedBalloons([]);

    const timer = setTimeout(() => {
      setStage('closed');
    }, 850);
    return () => clearTimeout(timer);
  }, [activeUnboxingGift]);

  if (!activeUnboxingGift) return null;

  const handleOpenBox = () => {
    if (stage !== 'closed') return;
    hapticImpact('medium');
    setStage('untying');

    setTimeout(() => {
      hapticImpact('light');
      setStage('opening');
    }, 420);

    setTimeout(() => {
      hapticNotification('success');
      setStage('burst');
    }, 900);

    setTimeout(() => {
      if (hasInteractiveMechanic) {
        setStage('mechanic');
      } else {
        setStage('revealed');
        markGiftOpened(activeUnboxingGift.id);
      }
    }, 1700);
  };

  const completeMechanic = () => {
    hapticNotification('success');
    setStage('revealed');
    markGiftOpened(activeUnboxingGift.id);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyMsg.trim()) return;
    hapticNotification('success');
    addReplyToGift(activeUnboxingGift.id, replyMsg, replyName);
    setReplyOpen(false);
    setReplyMsg('');
    setReplyName('');
    showToast(t.replySentToast);
  };

  const spheres = Array.from({ length: 18 }).map((_, i) => ({
    id: i,
    color: SPHERE_COLORS[i % SPHERE_COLORS.length],
    x: (i % 2 === 0 ? 1 : -1) * (25 + ((i * 29) % 130)),
    y: -140 - ((i * 41) % 240),
    size: 26 + ((i * 13) % 28),
    delay: (i % 5) * 0.04,
  }));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex flex-col overflow-hidden"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => {
            hapticImpact('light');
            closeUnboxing();
          }}
          aria-label="Close unboxing"
          className="fixed top-4 right-4 z-[60] safe-top w-10 h-10 rounded-full bg-black/20 hover:bg-black/30 backdrop-blur-md text-white flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STAGE 1: LOADING SPLASH (from screenshot 130597) */}
        {stage === 'loading' && (
          <div className="flex-1 bg-white dark:bg-[#0B0C10] flex flex-col items-center justify-center px-6 text-center space-y-6">
            <h2 className="text-[22px] font-extrabold text-slate-900 dark:text-white">
              {t.loadingTitle}
            </h2>
            <motion.div
              animate={{ x: [-6, 6, -6] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
            >
              <DeliveryTruckIcon className="w-28 h-28" />
            </motion.div>
            <p className="text-[16px] font-semibold text-slate-600 dark:text-slate-300">
              {t.loadingSubtitle}
            </p>
          </div>
        )}

        {/* STAGE 2-4: CLOSED BOX -> UNTYING -> OPENING -> BURST (from screenshots 130596 -> 130588) */}
        {(stage === 'closed' || stage === 'untying' || stage === 'opening' || stage === 'burst') && (
          <div
            onClick={handleOpenBox}
            className="flex-1 bg-[#F9FA5E] text-slate-900 flex flex-col items-center justify-center px-6 text-center relative cursor-pointer select-none"
          >
            <AnimatePresence>
              {stage === 'closed' && (
                <motion.h1
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-[32px] font-extrabold leading-tight tracking-tight max-w-xs mb-8 font-serif italic"
                >
                  {t.somebodySent}
                </motion.h1>
              )}
            </AnimatePresence>

            <div className="relative flex items-center justify-center">
              {/* Confetti Spheres Burst */}
              {stage === 'burst' &&
                spheres.map((s) => (
                  <motion.span
                    key={s.id}
                    initial={{ x: 0, y: 0, scale: 0.2, opacity: 1 }}
                    animate={{ x: s.x, y: s.y, scale: 1, opacity: 0.95 }}
                    transition={{
                      duration: 0.75,
                      delay: s.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      width: s.size,
                      height: s.size,
                      backgroundColor: s.color,
                    }}
                    className="absolute rounded-full shadow-md pointer-events-none"
                  />
                ))}

              <motion.div
                animate={
                  stage === 'closed'
                    ? { y: [0, -8, 0] }
                    : stage === 'burst'
                    ? { scale: [1, 1.06, 0.96] }
                    : { scale: 1 }
                }
                transition={{ repeat: stage === 'closed' ? Infinity : 0, duration: 2.2 }}
              >
                <GiftBox3D
                  boxColor="#2563EB"
                  ribbonColor="#FF4B7D"
                  ribbonUntied={stage !== 'closed'}
                  lidOpen={stage === 'opening' || stage === 'burst'}
                  className="w-52 h-52"
                />
              </motion.div>
            </div>

            {stage === 'closed' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 flex flex-col items-center gap-2"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-9 h-9 rounded-full bg-[#FF4B7D] text-white flex items-center justify-center shadow-sm"
                >
                  <ArrowUp className="w-5 h-5" strokeWidth={3} />
                </motion.div>
                <span className="text-[16px] font-bold text-[#E11D48]">{t.pressToOpen}</span>
              </motion.div>
            )}
          </div>
        )}

        {/* STAGE 5: INTERACTIVE MINI-MECHANIC (Scratch, Bubble, Egg, CAPTCHA, Cake, Balloons) */}
        {stage === 'mechanic' && (
          <div
            className="flex-1 flex flex-col items-center justify-center px-6 text-center space-y-6"
            style={{ backgroundColor: template?.cardBg ?? '#1E293B', color: template?.cardText ?? '#FFFFFF' }}
          >
            <div className="max-w-xs w-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white rounded-[28px] p-6 shadow-2xl space-y-5">
              <div className="text-4xl">{template?.emoji ?? '🎁'}</div>
              <h2 className="text-xl font-extrabold">{activeUnboxingGift.title}</h2>

              {mechanic === 'scratch' && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.scratchHint}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {Array.from({ length: 9 }).map((_, idx) => {
                      const done = scratchedTiles.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            hapticImpact('light');
                            if (done) return;
                            const next = [...scratchedTiles, idx];
                            setScratchedTiles(next);
                            if (next.length >= 6) completeMechanic();
                          }}
                          className={`h-14 rounded-xl font-bold text-lg transition-all ${
                            done
                              ? 'bg-amber-100 text-amber-700 scale-95'
                              : 'bg-gradient-to-br from-slate-300 to-slate-400 text-slate-600 shadow-inner'
                          }`}
                        >
                          {done ? '✨' : '?'}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {mechanic === 'bubble' && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.bubbleHint}</p>
                  <div className="grid grid-cols-3 gap-3 justify-items-center">
                    {Array.from({ length: 9 }).map((_, idx) => {
                      const popped = poppedBubbles.includes(idx);
                      return (
                        <motion.button
                          key={idx}
                          whileTap={{ scale: 0.85 }}
                          type="button"
                          onClick={() => {
                            hapticImpact('medium');
                            if (popped) return;
                            const next = [...poppedBubbles, idx];
                            setPoppedBubbles(next);
                            if (next.length >= 9) completeMechanic();
                          }}
                          className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center ${
                            popped
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-600 scale-90'
                              : 'border-sky-300 bg-sky-100/80 shadow-md text-sky-600'
                          }`}
                        >
                          {popped ? '💥' : '🫧'}
                        </motion.button>
                      );
                    })}
                  </div>
                </>
              )}

              {mechanic === 'egg' && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.eggHint}</p>
                  <motion.button
                    whileTap={{ scale: 0.9, rotate: [-6, 6, 0] }}
                    type="button"
                    onClick={() => {
                      hapticImpact('heavy');
                      const next = eggTaps + 1;
                      setEggTaps(next);
                      if (next >= 3) completeMechanic();
                    }}
                    className="w-28 h-28 mx-auto rounded-full bg-amber-100 flex items-center justify-center text-6xl shadow-inner"
                  >
                    {eggTaps === 0 ? '🥚' : eggTaps === 1 ? '🥚' : '🐣'}
                  </motion.button>
                  <p className="text-xs font-bold text-slate-500 tabular-nums">{eggTaps} / 3</p>
                </>
              )}

              {mechanic === 'captcha' && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.captchaHint}</p>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sliderVal}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSliderVal(val);
                      if (val >= 95) completeMechanic();
                    }}
                    className="w-full accent-[#128C4E] h-3 rounded-lg cursor-pointer"
                  />
                  <p className="text-xs font-semibold text-slate-500 tabular-nums">
                    {sliderVal}% ochildi
                  </p>
                </>
              )}

              {mechanic === 'cake' && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.cakeHint}</p>
                  <div className="flex justify-center gap-4">
                    {[0, 1, 2].map((idx) => {
                      const out = candlesOut.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            hapticImpact('light');
                            if (out) return;
                            const next = [...candlesOut, idx];
                            setCandlesOut(next);
                            if (next.length >= 3) completeMechanic();
                          }}
                          className="w-14 h-16 rounded-2xl bg-amber-50 dark:bg-slate-800 flex flex-col items-center justify-center text-2xl border border-amber-200 dark:border-slate-700"
                        >
                          <span>{out ? '💨' : '🕯️'}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {mechanic === 'balloons' && (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t.balloonsHint}</p>
                  <div className="flex justify-center gap-3">
                    {[0, 1, 2, 3].map((idx) => {
                      const popped = poppedBalloons.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            hapticImpact('medium');
                            if (popped) return;
                            const next = [...poppedBalloons, idx];
                            setPoppedBalloons(next);
                            if (next.length >= 4) completeMechanic();
                          }}
                          className="w-14 h-16 rounded-2xl bg-rose-50 dark:bg-slate-800 flex items-center justify-center text-3xl"
                        >
                          {popped ? '🎉' : '🎈'}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* STAGE 6: REVEALED GIFT CARD (from screenshots 130586, 130587) */}
        {stage === 'revealed' && (
          <div className="flex-1 overflow-y-auto bg-gradient-to-b from-sky-100 via-indigo-50 to-amber-50 dark:from-[#0B0C10] dark:via-[#121624] dark:to-[#0B0C10] flex flex-col items-center justify-center px-4 py-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="w-full max-w-sm rounded-[28px] bg-white dark:bg-[#171A24] text-slate-900 dark:text-white shadow-2xl border border-black/5 dark:border-white/10 p-5 space-y-5"
            >
              {/* Gift Visual Card */}
              {activeUnboxingGift.mediaTitle ? (
                <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#0A4D9C] via-[#1D6FC2] to-[#93C5FD] text-white p-5 text-center space-y-3 shadow-inner">
                  <p className="text-[11px] font-bold tracking-widest uppercase opacity-90">
                    REGISTON O‘QUV MARKAZI
                  </p>
                  <h3 className="text-[24px] font-black leading-tight tracking-tight">
                    {activeUnboxingGift.mediaTitle}
                  </h3>
                  <div className="py-3 text-5xl">🎿</div>
                  <span className="inline-block px-3.5 py-1.5 rounded-full bg-orange-500 text-white text-xs font-extrabold shadow-sm">
                    📅 30-dekabrdan 3-yanvargacha!
                  </span>
                </div>
              ) : (
                <div
                  className="rounded-2xl p-6 text-center space-y-3"
                  style={{
                    backgroundColor: template?.cardBg ?? activeUnboxingGift.themeColor,
                    color: template?.cardText ?? '#FFFFFF',
                  }}
                >
                  <div className="text-5xl">{template?.emoji ?? '🎁'}</div>
                  <h3 className="text-[22px] font-extrabold">{activeUnboxingGift.title}</h3>
                  <p className="text-[15px] font-medium leading-relaxed opacity-95">
                    “{activeUnboxingGift.message}”
                  </p>
                </div>
              )}

              {/* Sender Attribution */}
              <p className="text-center text-[17px] font-extrabold text-slate-900 dark:text-white">
                {t.from} {activeUnboxingGift.senderName}
              </p>

              {/* Replies preview if any */}
              {activeUnboxingGift.replies.length > 0 && (
                <div className="space-y-2 pt-1">
                  {activeUnboxingGift.replies.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl bg-slate-100 dark:bg-white/5 px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-bold">{r.senderName}: </span>
                      <span className="text-slate-600 dark:text-slate-300">{r.message}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Action Buttons (from screenshot 130586) */}
              <div className="space-y-2.5 pt-1">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => {
                    hapticImpact('light');
                    setReplyOpen(true);
                  }}
                  className="w-full min-h-[48px] rounded-2xl border border-slate-300 dark:border-white/15 bg-white dark:bg-white/5 text-slate-900 dark:text-white font-bold text-[15px] flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  <span>{t.reply}</span>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => {
                    hapticImpact('medium');
                    closeUnboxing();
                    setActiveTab('create');
                  }}
                  className="w-full min-h-[48px] rounded-2xl bg-[#128C4E] hover:bg-[#0F7641] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Gift className="w-4.5 h-4.5" />
                  <span>{t.createOwn}</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}

        {/* ADD REPLY MODAL (from screenshot 130585) */}
        <AnimatePresence>
          {replyOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-md flex items-center justify-center px-5"
            >
              <motion.form
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                onSubmit={handleSendReply}
                className="relative w-full max-w-sm rounded-[26px] bg-white dark:bg-[#171A24] text-slate-900 dark:text-white p-6 shadow-2xl space-y-5"
              >
                <button
                  type="button"
                  onClick={() => setReplyOpen(false)}
                  aria-label="Close reply modal"
                  className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white text-slate-800 flex items-center justify-center shadow-md"
                >
                  <X className="w-5 h-5" />
                </button>

                <h3 className="text-[20px] font-extrabold flex items-center gap-2">
                  <span>💬</span>
                  <span>{t.addReply}</span>
                </h3>

                <div className="space-y-4">
                  <input
                    type="text"
                    value={replyMsg}
                    onChange={(e) => setReplyMsg(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    required
                    className="w-full py-2.5 bg-transparent border-b-2 border-slate-200 dark:border-white/15 focus:border-[#128C4E] focus:outline-none text-[15px]"
                  />
                  <input
                    type="text"
                    value={replyName}
                    onChange={(e) => setReplyName(e.target.value)}
                    placeholder={t.yourNamePlaceholder}
                    className="w-full py-2.5 bg-transparent border-b-2 border-slate-200 dark:border-white/15 focus:border-[#128C4E] focus:outline-none text-[15px]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!replyMsg.trim()}
                  className="w-full min-h-[46px] rounded-2xl bg-[#128C4E] disabled:bg-slate-300 dark:disabled:bg-white/10 text-white font-bold text-[15px] transition-colors"
                >
                  {t.sendReply}
                </button>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};
