import React, { useEffect, useState } from 'react';
import { Drawer } from 'vaul';
import { Check, Copy, Eye, Send, Share2, Sparkles, X } from 'lucide-react';
import { translations } from '../i18n/translations';
import { hapticImpact, hapticNotification, shareGiftLink } from '../lib/telegram';
import { useGiftStore } from '../store/useGiftStore';
import type { GiftInstance } from '../types/gift';

export const AppSheets: React.FC = () => {
  const {
    language,
    infoTemplate,
    openInfoSheet,
    openTemplateDemo,
    composerTemplate,
    openComposer,
    createGift,
    openUnboxing,
    authSheetOpen,
    setAuthSheetOpen,
    signIn,
    feedbackType,
    setFeedbackType,
    legalDoc,
    setLegalDoc,
    aboutOpen,
    setAboutOpen,
    user,
    showToast,
  } = useGiftStore();

  const tHome = translations[language].home;
  const tComp = translations[language].composer;

  // Composer form state
  const [recipient, setRecipient] = useState('');
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [createdGift, setCreatedGift] = useState<GiftInstance | null>(null);

  // Auth form state
  const [authName, setAuthName] = useState('');

  // Feedback form state
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    if (composerTemplate) {
      setRecipient('');
      setSender(user.isGuest ? '' : user.name);
      setMessage(composerTemplate.defaultMessage);
      setCreatedGift(null);
    }
  }, [composerTemplate, user]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composerTemplate) return;
    hapticNotification('success');
    const gift = createGift({
      template: composerTemplate,
      recipientName: recipient,
      senderName: sender,
      message,
    });
    setCreatedGift(gift);
    showToast(tComp.createdToast);
  };

  const shareUrl = createdGift
    ? `https://gifft.me/o/${createdGift.templateId}/${createdGift.id}`
    : 'https://gifft.me';

  return (
    <>
      {/* 1. GIFT INFO SHEET ((i) button) */}
      <Drawer.Root open={Boolean(infoTemplate)} onOpenChange={(o) => !o && openInfoSheet(null)}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-[28px] bg-[var(--bg-secondary)] border-t border-[var(--border-hairline)] p-6 safe-bottom focus:outline-none">
            <div className="mx-auto w-12 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mb-5" />
            {infoTemplate && (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl shrink-0"
                    style={{ backgroundColor: infoTemplate.cardBg }}
                  >
                    {infoTemplate.emoji}
                  </div>
                  <div>
                    <Drawer.Title className="text-xl font-extrabold text-[var(--text-primary)]">
                      {infoTemplate.title}
                    </Drawer.Title>
                    <p className="text-sm font-medium text-[var(--text-secondary)]">
                      {infoTemplate.tagline}
                    </p>
                  </div>
                </div>

                <Drawer.Description className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {infoTemplate.description}
                </Drawer.Description>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      hapticImpact('light');
                      openTemplateDemo(infoTemplate);
                    }}
                    className="min-h-[48px] rounded-2xl border border-[var(--border-hairline)] bg-black/[0.04] dark:bg-white/[0.06] text-[var(--text-primary)] font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{tHome.tryDemo}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      hapticImpact('medium');
                      openComposer(infoTemplate);
                    }}
                    className="min-h-[48px] rounded-2xl bg-[#128C4E] text-white font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{tHome.createNow}</span>
                  </button>
                </div>
              </div>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* 2. GIFT COMPOSER SHEET */}
      <Drawer.Root
        open={Boolean(composerTemplate)}
        onOpenChange={(o) => !o && openComposer(null)}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-[28px] bg-[var(--bg-secondary)] border-t border-[var(--border-hairline)] p-6 safe-bottom max-h-[90dvh] overflow-y-auto focus:outline-none">
            <div className="mx-auto w-12 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mb-5" />
            {composerTemplate && (
              <form onSubmit={handleCreateSubmit} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
                      style={{ backgroundColor: composerTemplate.cardBg }}
                    >
                      {composerTemplate.emoji}
                    </span>
                    <div>
                      <Drawer.Title className="text-lg font-extrabold text-[var(--text-primary)]">
                        {composerTemplate.title}
                      </Drawer.Title>
                      <p className="text-xs text-[var(--text-secondary)]">{tComp.customize}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openComposer(null)}
                    className="w-9 h-9 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                      {tComp.recipientLabel}
                    </label>
                    <input
                      type="text"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      placeholder={tComp.recipientPlaceholder}
                      className="w-full h-11 px-3.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#128C4E]/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                      {tComp.senderLabel}
                    </label>
                    <input
                      type="text"
                      value={sender}
                      onChange={(e) => setSender(e.target.value)}
                      placeholder={tComp.senderPlaceholder}
                      className="w-full h-11 px-3.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#128C4E]/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1">
                      {tComp.messageLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={tComp.messagePlaceholder}
                      className="w-full p-3.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-[15px] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[#128C4E]/40 resize-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      hapticImpact('light');
                      openUnboxing({
                        id: `preview-${Date.now()}`,
                        templateId: composerTemplate.id,
                        title: composerTemplate.title,
                        senderName: sender || 'Kimdir',
                        recipientName: recipient || 'Do‘st',
                        message: message || composerTemplate.defaultMessage,
                        themeColor: composerTemplate.cardBg,
                        createdAt: new Date().toISOString(),
                        direction: 'sent',
                        replies: [],
                        opened: false,
                      });
                    }}
                    className="min-h-[48px] px-4 rounded-2xl border border-[var(--border-hairline)] bg-black/[0.04] dark:bg-white/[0.06] text-[var(--text-primary)] font-bold text-sm flex items-center gap-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>{tComp.previewGift}</span>
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[48px] rounded-2xl bg-[#128C4E] hover:bg-[#0F7641] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>{tComp.createAndShare}</span>
                  </button>
                </div>
              </form>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* 3. SHARE CREATED GIFT SHEET */}
      <Drawer.Root open={Boolean(createdGift)} onOpenChange={(o) => !o && setCreatedGift(null)}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-[28px] bg-[var(--bg-secondary)] border-t border-[var(--border-hairline)] p-6 safe-bottom focus:outline-none">
            <div className="mx-auto w-12 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mb-5" />
            {createdGift && (
              <div className="text-center space-y-5">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#128C4E]/15 text-[#128C4E] flex items-center justify-center">
                  <Check className="w-8 h-8" strokeWidth={2.6} />
                </div>
                <div>
                  <Drawer.Title className="text-xl font-extrabold text-[var(--text-primary)]">
                    {createdGift.title} tayyor!
                  </Drawer.Title>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Ushbu interaktiv syurprizni {createdGift.recipientName}ga yuboring
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] flex items-center gap-2">
                  <span className="text-xs font-mono text-[var(--text-secondary)] truncate flex-1 text-left">
                    {shareUrl}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      hapticImpact('light');
                      navigator.clipboard?.writeText(shareUrl);
                      showToast(tComp.copiedToast);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] text-xs font-bold flex items-center gap-1 shadow-xs"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{tComp.copyLink}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    hapticImpact('medium');
                    shareGiftLink(shareUrl, `🎁 Kimdir sizga Gifft.me orqali ${createdGift.title} yubordi!`);
                  }}
                  className="w-full min-h-[48px] rounded-2xl bg-[#2AABEE] text-white font-bold text-[15px] flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4.5 h-4.5" />
                  <span>{tComp.shareTelegram}</span>
                </button>
              </div>
            )}
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* 4. AUTH / SIGN-IN SHEET */}
      <Drawer.Root open={authSheetOpen} onOpenChange={setAuthSheetOpen}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-[28px] bg-[var(--bg-secondary)] border-t border-[var(--border-hairline)] p-6 safe-bottom focus:outline-none">
            <div className="mx-auto w-12 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mb-5" />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                hapticNotification('success');
                signIn(authName || 'Telegram foydalanuvchisi');
                setAuthName('');
                showToast('Gifft.me ilovasiga xush kelibsiz!');
              }}
              className="space-y-4"
            >
              <Drawer.Title className="text-xl font-extrabold text-[var(--text-primary)]">
                Kirish yoki ro‘yxatdan o‘tish
              </Drawer.Title>
              <Drawer.Description className="text-sm text-[var(--text-secondary)]">
                Yaratgan va olgan barcha sovg‘alaringizni shaxsiy lentangizda saqlang.
              </Drawer.Description>
              <input
                type="text"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="Ismingiz"
                className="w-full h-11 px-3.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-[15px]"
              />
              <button
                type="submit"
                className="w-full min-h-[48px] rounded-2xl bg-[#128C4E] text-white font-bold text-[15px]"
              >
                Davom etish
              </button>
            </form>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* 5. FEEDBACK SHEET */}
      <Drawer.Root open={Boolean(feedbackType)} onOpenChange={(o) => !o && setFeedbackType(null)}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-[28px] bg-[var(--bg-secondary)] border-t border-[var(--border-hairline)] p-6 safe-bottom focus:outline-none">
            <div className="mx-auto w-12 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mb-5" />
            <form
              onSubmit={(e) => {
                e.preventDefault();
                hapticNotification('success');
                setFeedbackMsg('');
                setFeedbackType(null);
                showToast('Fikringiz yuborildi! Rahmat ❤️');
              }}
              className="space-y-4"
            >
              <Drawer.Title className="text-xl font-extrabold capitalize text-[var(--text-primary)]">
                {feedbackType === 'question'
                  ? 'Savol berish'
                  : feedbackType === 'problem'
                  ? 'Muammo haqida xabar berish'
                  : 'Taklif kiritish'}
              </Drawer.Title>
              <textarea
                rows={4}
                required
                value={feedbackMsg}
                onChange={(e) => setFeedbackMsg(e.target.value)}
                placeholder="Fikr yoki savolingizni yozing..."
                className="w-full p-3.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-[var(--border-hairline)] text-[15px] resize-none"
              />
              <button
                type="submit"
                className="w-full min-h-[48px] rounded-2xl bg-[#128C4E] text-white font-bold text-[15px]"
              >
                Yuborish
              </button>
            </form>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* 6. LEGAL & ABOUT SHEETS */}
      <Drawer.Root
        open={Boolean(legalDoc) || aboutOpen}
        onOpenChange={(o) => {
          if (!o) {
            setLegalDoc(null);
            setAboutOpen(false);
          }
        }}
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-md rounded-t-[28px] bg-[var(--bg-secondary)] border-t border-[var(--border-hairline)] p-6 safe-bottom focus:outline-none">
            <div className="mx-auto w-12 h-1.5 rounded-full bg-slate-300 dark:bg-white/20 mb-5" />
            <Drawer.Title className="text-xl font-extrabold uppercase text-[var(--text-primary)] mb-2">
              {aboutOpen ? 'Gifft.me haqida' : legalDoc}
            </Drawer.Title>
            <Drawer.Description className="text-sm leading-relaxed text-[var(--text-secondary)] space-y-2">
              {aboutOpen ? (
                <span>
                  Gifft.me — Syurpriz Sovg‘a Xizmati (v 6.30.0) Telegram ichida bepul interaktiv
                  virtual sovg‘alar, 3D qutilar, qirib ochiladigan kartalar va shaxsiy tabriklar
                  yuborish imkonini beradi. Muhabbat bilan ❤️ gifftme LLC.
                </span>
              ) : (
                <span>
                  Ushbu {legalDoc?.toUpperCase()} hujjati Gifft.me Telegram Mini App ilovasiga
                  tegishli (© 2017-2026 gifftme LLC). Sovg‘a xabarlari faqat syurprizni yetkazib
                  berish uchun saqlanadi.
                </span>
              )}
            </Drawer.Description>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </>
  );
};
