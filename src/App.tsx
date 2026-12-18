import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BottomNav } from './components/BottomNav';
import { CreateView } from './components/CreateView';
import { DiscoverView } from './components/DiscoverView';
import { MenuView } from './components/MenuView';
import { MyGifftsView } from './components/MyGifftsView';
import { AppSheets } from './components/Sheets';
import { TopBar } from './components/TopBar';
import { UnboxingModal } from './components/UnboxingModal';
import { getTelegramWebApp, initTelegramApp } from './lib/telegram';
import { useGiftStore } from './store/useGiftStore';

export const App: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    theme,
    setTheme,
    signIn,
    activeUnboxingGift,
    closeUnboxing,
    infoTemplate,
    openInfoSheet,
    composerTemplate,
    openComposer,
    toast,
  } = useGiftStore();

  // Initialize Telegram WebApp SDK & user info
  useEffect(() => {
    initTelegramApp();
    const tg = getTelegramWebApp();
    if (tg?.colorScheme) {
      setTheme(tg.colorScheme);
    }
    const tgUser = tg?.initDataUnsafe?.user;
    if (tgUser?.first_name) {
      const fullName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ');
      signIn(fullName);
    }
  }, [setTheme, signIn]);

  // Apply dark/light class on document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Sync Telegram Native BackButton with active modals / routes
  useEffect(() => {
    const tg = getTelegramWebApp();
    const backBtn = tg?.BackButton;
    if (!backBtn) return;

    const hasOverlay = Boolean(activeUnboxingGift || composerTemplate || infoTemplate);
    const shouldShow = hasOverlay || activeTab !== 'create';

    if (shouldShow) {
      backBtn.show();
    } else {
      backBtn.hide();
    }

    const handleBack = () => {
      if (activeUnboxingGift) {
        closeUnboxing();
      } else if (composerTemplate) {
        openComposer(null);
      } else if (infoTemplate) {
        openInfoSheet(null);
      } else if (activeTab !== 'create') {
        setActiveTab('create');
      }
    };

    backBtn.onClick(handleBack);
    return () => {
      backBtn.offClick(handleBack);
    };
  }, [
    activeUnboxingGift,
    composerTemplate,
    infoTemplate,
    activeTab,
    closeUnboxing,
    openComposer,
    openInfoSheet,
    setActiveTab,
  ]);

  return (
    <div className="min-h-dvh bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col">
      <TopBar />

      <main className="flex-1 mx-auto w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'create' && <CreateView />}
            {activeTab === 'discover' && <DiscoverView />}
            {activeTab === 'my-giffts' && <MyGifftsView />}
            {activeTab === 'menu' && <MenuView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav />
      <UnboxingModal />
      <AppSheets />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            className="fixed top-16 inset-x-0 z-[80] flex justify-center px-4 pointer-events-none"
          >
            <div className="px-4 py-2.5 rounded-full bg-slate-900/90 dark:bg-white/95 text-white dark:text-slate-900 text-sm font-bold shadow-lg backdrop-blur-md">
              {toast.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
