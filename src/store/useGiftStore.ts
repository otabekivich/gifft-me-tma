import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GIFT_TEMPLATES, INITIAL_GIFTS } from '../data/gifts';
import type {
  AppTab,
  FeedbackType,
  GiftCategory,
  GiftInstance,
  GiftTemplate,
  LanguageCode,
  LegalDocType,
  ThemeMode,
} from '../types/gift';

interface ToastState {
  id: number;
  message: string;
}

interface GiftStore {
  activeTab: AppTab;
  categoryFilter: GiftCategory | 'all';
  searchQuery: string;
  showChristmasBanner: boolean;
  language: LanguageCode;
  theme: ThemeMode;

  user: { name: string; isGuest: boolean };
  gifts: GiftInstance[];
  challengeOpenedIds: string[];

  // Modals / Sheets / Flows
  activeUnboxingGift: GiftInstance | null;
  infoTemplate: GiftTemplate | null;
  composerTemplate: GiftTemplate | null;
  authSheetOpen: boolean;
  feedbackType: FeedbackType | null;
  legalDoc: LegalDocType | null;
  aboutOpen: boolean;
  toast: ToastState | null;

  // Actions
  setActiveTab: (tab: AppTab) => void;
  setCategoryFilter: (cat: GiftCategory | 'all') => void;
  setSearchQuery: (q: string) => void;
  dismissChristmasBanner: () => void;
  setLanguage: (lang: LanguageCode) => void;
  setTheme: (theme: ThemeMode) => void;

  signIn: (name: string) => void;
  signOut: () => void;

  openUnboxing: (gift: GiftInstance) => void;
  openTemplateDemo: (template: GiftTemplate) => void;
  closeUnboxing: () => void;
  markGiftOpened: (giftId: string) => void;
  addReplyToGift: (giftId: string, message: string, senderName: string) => void;

  openInfoSheet: (template: GiftTemplate | null) => void;
  openComposer: (template: GiftTemplate | null) => void;
  createGift: (params: {
    template: GiftTemplate;
    recipientName: string;
    senderName: string;
    message: string;
  }) => GiftInstance;

  startChallengeNext: () => void;
  resetChallenge: () => void;

  setAuthSheetOpen: (open: boolean) => void;
  setFeedbackType: (type: FeedbackType | null) => void;
  setLegalDoc: (doc: LegalDocType | null) => void;
  setAboutOpen: (open: boolean) => void;
  showToast: (message: string) => void;
}

export const useGiftStore = create<GiftStore>()(
  persist(
    (set, get) => ({
      activeTab: 'create',
      categoryFilter: 'all',
      searchQuery: '',
      showChristmasBanner: true,
      language: 'uz',
      theme: 'dark',

      user: { name: 'Mehmon', isGuest: true },
      gifts: INITIAL_GIFTS,
      challengeOpenedIds: [],

      activeUnboxingGift: null,
      infoTemplate: null,
      composerTemplate: null,
      authSheetOpen: false,
      feedbackType: null,
      legalDoc: null,
      aboutOpen: false,
      toast: null,

      setActiveTab: (activeTab) => set({ activeTab }),
      setCategoryFilter: (categoryFilter) => set({ categoryFilter }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      dismissChristmasBanner: () => set({ showChristmasBanner: false }),
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),

      signIn: (name) =>
        set({
          user: { name: name.trim() || 'Telegram foydalanuvchisi', isGuest: false },
          authSheetOpen: false,
        }),
      signOut: () => set({ user: { name: 'Mehmon', isGuest: true } }),

      openUnboxing: (gift) => set({ activeUnboxingGift: gift }),

      openTemplateDemo: (template) => {
        const demoGift: GiftInstance = {
          id: `demo-${template.id}-${Date.now()}`,
          templateId: template.id,
          title: template.title,
          senderName: 'Kimdir',
          recipientName: get().user.isGuest ? 'Siz' : get().user.name,
          message: template.defaultMessage,
          themeColor: template.cardBg,
          createdAt: new Date().toISOString(),
          direction: 'received',
          replies: [],
          opened: false,
        };
        set({ activeUnboxingGift: demoGift, infoTemplate: null });
      },

      closeUnboxing: () => set({ activeUnboxingGift: null }),

      markGiftOpened: (giftId) =>
        set((state) => {
          const target = state.gifts.find((g) => g.id === giftId);
          const active = state.activeUnboxingGift;
          const templateId = target?.templateId ?? active?.templateId;
          const challengePool = GIFT_TEMPLATES.filter((t) => t.isChallenge).map((t) => t.id);
          let nextChallenge = state.challengeOpenedIds;
          if (
            templateId &&
            challengePool.includes(templateId) &&
            !nextChallenge.includes(templateId)
          ) {
            nextChallenge = [...nextChallenge, templateId].slice(0, 8);
          }

          return {
            gifts: state.gifts.map((g) => (g.id === giftId ? { ...g, opened: true } : g)),
            challengeOpenedIds: nextChallenge,
          };
        }),

      addReplyToGift: (giftId, message, senderName) =>
        set((state) => {
          const newReply = {
            id: `reply-${Date.now()}`,
            message: message.trim(),
            senderName: senderName.trim() || 'Anonymous',
            createdAt: new Date().toISOString(),
          };
          return {
            gifts: state.gifts.map((g) =>
              g.id === giftId ? { ...g, replies: [...g.replies, newReply] } : g
            ),
            activeUnboxingGift:
              state.activeUnboxingGift?.id === giftId
                ? {
                    ...state.activeUnboxingGift,
                    replies: [...state.activeUnboxingGift.replies, newReply],
                  }
                : state.activeUnboxingGift,
          };
        }),

      openInfoSheet: (infoTemplate) => set({ infoTemplate }),
      openComposer: (composerTemplate) => set({ composerTemplate, infoTemplate: null }),

      createGift: ({ template, recipientName, senderName, message }) => {
        const newGift: GiftInstance = {
          id: `gift-${Date.now()}`,
          templateId: template.id,
          title: template.title,
          senderName: senderName.trim() || (get().user.isGuest ? 'Kimdir' : get().user.name),
          recipientName: recipientName.trim() || 'Do‘st',
          message: message.trim() || template.defaultMessage,
          themeColor: template.cardBg,
          createdAt: new Date().toISOString(),
          direction: 'sent',
          replies: [],
          opened: false,
        };
        set((state) => ({
          gifts: [newGift, ...state.gifts],
          composerTemplate: null,
        }));
        return newGift;
      },

      startChallengeNext: () => {
        const { challengeOpenedIds } = get();
        const challengeTemplates = GIFT_TEMPLATES.filter((t) => t.isChallenge);
        const nextTemplate =
          challengeTemplates.find((t) => !challengeOpenedIds.includes(t.id)) ??
          challengeTemplates[0];
        if (nextTemplate) {
          get().openTemplateDemo(nextTemplate);
        }
      },

      resetChallenge: () => set({ challengeOpenedIds: [] }),

      setAuthSheetOpen: (authSheetOpen) => set({ authSheetOpen }),
      setFeedbackType: (feedbackType) => set({ feedbackType }),
      setLegalDoc: (legalDoc) => set({ legalDoc }),
      setAboutOpen: (aboutOpen) => set({ aboutOpen }),
      showToast: (message) => {
        const id = Date.now();
        set({ toast: { id, message } });
        setTimeout(() => {
          if (get().toast?.id === id) {
            set({ toast: null });
          }
        }, 2800);
      },
    }),
    {
      name: 'gifft-me-tma-storage',
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
        user: state.user,
        gifts: state.gifts,
        challengeOpenedIds: state.challengeOpenedIds,
        showChristmasBanner: state.showChristmasBanner,
      }),
    }
  )
);
