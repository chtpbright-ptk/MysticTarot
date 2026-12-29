import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Languages, Info, Layers, X, Gem, Bot, ChevronRight, Palette } from 'lucide-react';
import { translations, Language } from './translations';
import { TarotApp } from './TarotApp';
import { PickAPileApp } from './PickAPileApp';
import { AITarotChatApp } from './AITarotChatApp';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastContainer } from './components/Toast';
import { ThemeSettingsModal } from './components/ThemeSettingsModal';
import { useThemePalette } from './utils/useThemePalette';
import { MysticLogo } from './components/MysticLogo';

type AppRoute = 'landing' | 'tarot' | 'pickapile' | 'aichat';

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAFAFA] dark:bg-[#000000]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-6"
      >
        <MysticLogo size="xl" />
      </motion.div>
      <div className="relative w-28 h-36 flex items-center justify-center perspective-1000">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-18 h-28 rounded-2xl bg-zinc-800 dark:bg-zinc-200 border-2 border-amber-500/50 shadow-xl"
            initial={{ x: 0, rotate: 0, zIndex: i }}
            animate={{
              x: [0, (i === 1 ? 40 : i === 2 ? -40 : 0), 0],
              rotate: [0, (i === 1 ? 10 : i === 2 ? -10 : 0), 0],
              zIndex: [i, (i + 1) % 3, (i + 2) % 3]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2
            }}
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M0 0h20v20H0V0zm10 17L3 10l7-7 7 7-7 7z\' fill=\'%23d97706\' fill-opacity=\'0.2\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")',
              backgroundSize: '20px 20px'
            }}
          />
        ))}
      </div>
      <p className="mt-5 text-xs font-semibold tracking-widest text-zinc-400 dark:text-zinc-500 uppercase animate-pulse">
        Mystic Sanctuary
      </p>
    </motion.div>
  );
}

function TutorialOverlay({ onClose, language }: { onClose: () => void, language: Language }) {
  const [step, setStep] = useState(0);
  const t = translations[language];

  const slides = [
    {
      title: t.tutorialSlide1Title,
      description: t.tutorialSlide1Desc,
      icon: <Layers className="w-12 h-12 text-[#4259A8] dark:text-[#4E68C8] mb-3" />
    },
    {
      title: t.tutorialSlide2Title,
      description: t.tutorialSlide2Desc,
      icon: <Bot className="w-12 h-12 text-[#6C47A8] dark:text-[#7D54C4] mb-3" />
    },
    {
      title: t.tutorialSlide3Title,
      description: t.tutorialSlide3Desc,
      icon: <Gem className="w-12 h-12 text-[#B8582B] dark:text-[#CE6533] mb-3" />
    }
  ];

  return (
    <motion.div 
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="w-full max-w-sm ios-card p-6 border border-black/[0.08] dark:border-white/[0.12] shadow-2xl relative flex flex-col items-center text-center overflow-hidden"
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
      >
        {/* Top iOS Grab Bar */}
        <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto mb-3" />

        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="h-48 w-full flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center"
            >
              <div>
                {slides[step].icon}
              </div>
              <h2 className="text-lg font-bold mb-2 text-zinc-900 dark:text-zinc-100">
                {slides[step].title}
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed px-2">
                {slides[step].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex items-center justify-between w-full mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.08]">
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'bg-[#007AFF] w-5' : 'bg-zinc-300 dark:bg-zinc-700 w-1.5'}`} 
              />
            ))}
          </div>
          <button 
            onClick={() => {
              if (step < slides.length - 1) setStep(step + 1);
              else onClose();
            }}
            className="flex items-center justify-center gap-1 px-4 py-2 rounded-full ios-button-primary active:scale-95 transition-all font-semibold text-xs shadow-md shadow-blue-500/25"
          >
            <span>{step < slides.length - 1 ? t.tutorialNext : t.tutorialStart}</span>
            {step < slides.length - 1 && <ChevronRight size={13} />}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [isDark, setIsDark] = useState(false);
  const [route, setRoute] = useState<AppRoute>('landing');
  const { paletteId: currentPalette, selectPalette: handlePaletteSelect } = useThemePalette();
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  
  const [isLoading, setIsLoading] = useState(true);
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
    
    const hasSeen = localStorage.getItem('mystic_tutorial_seen');
    if (!hasSeen) {
      setShowTutorial(true);
    }
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'my' : 'en');
  const openTutorial = () => setShowTutorial(true);
  const closeTutorial = () => {
    localStorage.setItem('mystic_tutorial_seen', 'true');
    setShowTutorial(false);
  };

  return (
    <ErrorBoundary language={language}>
      <ToastContainer />
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      {!isLoading && (
        <>
          <AnimatePresence mode="wait">
            {route === 'landing' && (
              <motion.div 
                key="landing" 
                layoutId="app-route-view"
                layout
                initial={{ opacity: 0, scale: 0.98 }} 
                animate={{ opacity: 1, scale: 1 }} 
                exit={{ opacity: 0, scale: 0.98 }} 
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#FAFAFA] dark:bg-[#000000]"
              >
                <LandingPage 
                  language={language} 
                  isDark={isDark} 
                  toggleLanguage={toggleLanguage} 
                  toggleTheme={toggleTheme}
                  onOpenThemeModal={() => setIsThemeModalOpen(true)}
                  onSelectRoute={setRoute} 
                  onOpenTutorial={openTutorial}
                />
              </motion.div>
            )}
            {route === 'tarot' && (
              <motion.div 
                key="tarot" 
                layoutId="app-route-view"
                layout
                initial={{ opacity: 0, x: 20, scale: 0.98 }} 
                animate={{ opacity: 1, x: 0, scale: 1 }} 
                exit={{ opacity: 0, x: -20, scale: 0.98 }} 
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#FAFAFA] dark:bg-[#000000]"
              >
                <TarotApp 
                  language={language} 
                  isDark={isDark} 
                  toggleLanguage={toggleLanguage} 
                  toggleTheme={toggleTheme}
                  onOpenThemeModal={() => setIsThemeModalOpen(true)}
                  onBack={() => setRoute('landing')}
                />
              </motion.div>
            )}
            {route === 'aichat' && (
              <motion.div 
                key="aichat" 
                layoutId="app-route-view"
                layout
                initial={{ opacity: 0, x: 20, scale: 0.98 }} 
                animate={{ opacity: 1, x: 0, scale: 1 }} 
                exit={{ opacity: 0, x: -20, scale: 0.98 }} 
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#FAFAFA] dark:bg-[#000000]"
              >
                <AITarotChatApp 
                  language={language} 
                  isDark={isDark} 
                  toggleLanguage={toggleLanguage} 
                  toggleTheme={toggleTheme}
                  onOpenThemeModal={() => setIsThemeModalOpen(true)}
                  onBack={() => setRoute('landing')}
                />
              </motion.div>
            )}
            {route === 'pickapile' && (
              <motion.div 
                key="pickapile" 
                layoutId="app-route-view"
                layout
                initial={{ opacity: 0, x: 20, scale: 0.98 }} 
                animate={{ opacity: 1, x: 0, scale: 1 }} 
                exit={{ opacity: 0, x: -20, scale: 0.98 }} 
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="absolute inset-0 overflow-y-auto overflow-x-hidden bg-[#FAFAFA] dark:bg-[#000000]"
              >
                <PickAPileApp 
                  language={language} 
                  isDark={isDark} 
                  toggleLanguage={toggleLanguage} 
                  toggleTheme={toggleTheme}
                  onOpenThemeModal={() => setIsThemeModalOpen(true)}
                  onBack={() => setRoute('landing')}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Global Theme Customizer Modal */}
          <ThemeSettingsModal
            isOpen={isThemeModalOpen}
            onClose={() => setIsThemeModalOpen(false)}
            language={language}
            currentPalette={currentPalette}
            onSelectPalette={handlePaletteSelect}
            isDark={isDark}
            toggleTheme={toggleTheme}
          />

          <AnimatePresence>
            {showTutorial && <TutorialOverlay onClose={closeTutorial} language={language} />}
          </AnimatePresence>
        </>
      )}
    </ErrorBoundary>
  );
}

function LandingPage({ 
  language, 
  isDark, 
  toggleLanguage, 
  toggleTheme, 
  onOpenThemeModal,
  onSelectRoute,
  onOpenTutorial
}: { 
  language: Language; 
  isDark: boolean; 
  toggleLanguage: () => void; 
  toggleTheme: () => void;
  onOpenThemeModal: () => void;
  onSelectRoute: (route: AppRoute) => void;
  onOpenTutorial: () => void;
}) {
  const t = translations[language];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen flex flex-col font-sans bg-[#FAFAFA] dark:bg-[#000000] select-none"
    >
      {/* iOS Top Bar */}
      <header className="flex-none pt-safe ios-glass z-30">
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <MysticLogo size="sm" />
            <span className="font-bold text-sm tracking-tight text-zinc-900 dark:text-zinc-100 uppercase">Mystic</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onOpenThemeModal}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
              title={t.themeSettings}
            >
              <Palette size={16} />
            </button>
            <button 
              onClick={onOpenTutorial}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
              title="Guide"
            >
              <Info size={16} />
            </button>
            <button 
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              <Languages size={14} />
              <span className="uppercase">{language}</span>
            </button>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 flex flex-col w-full">
        <div className="flex flex-col items-center justify-center flex-1 px-4 max-w-3xl mx-auto py-6 pb-20">
          <motion.div 
            initial={{ y: 15, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: 0.05, duration: 0.6, ease: "easeOut" }}
            className="mb-4"
          >
            <MysticLogo size="lg" />
          </motion.div>
          
          <motion.h1 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-1.5 text-center"
          >
            {t.landingTitle}
          </motion.h1>
          
          <motion.p 
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="text-zinc-500 dark:text-zinc-400 text-center mb-8 max-w-sm text-xs sm:text-sm leading-relaxed"
          >
            {t.landingSubtitle}
          </motion.p>

          {/* 3 App Choices in iOS Grouped Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
            {/* 1. Mystic Tarot */}
            <motion.button
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectRoute('tarot')}
              className="group relative flex flex-col justify-between text-left p-5 ios-card-interactive"
            >
              <div className="flex items-center justify-between mb-3.5 w-full">
                <div className="w-11 h-11 rounded-[14px] bg-[#4259A8] dark:bg-[#4E68C8] flex items-center justify-center text-white shadow-sm">
                  <Layers className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="p-1.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                  <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold mb-1 text-zinc-900 dark:text-zinc-100 flex items-center justify-between w-full">
                  <span>{t.appTitle}</span>
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">{t.tarotDesc}</p>
              </div>
            </motion.button>

            {/* 2. AI Tarot Chat */}
            <motion.button
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectRoute('aichat')}
              className="group relative flex flex-col justify-between text-left p-5 ios-card-interactive"
            >
              <div className="flex items-center justify-between mb-3.5 w-full">
                <div className="w-11 h-11 rounded-[14px] bg-[#6C47A8] dark:bg-[#7D54C4] flex items-center justify-center text-white shadow-sm">
                  <Bot className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="p-1.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                  <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold mb-1 text-zinc-900 dark:text-zinc-100 flex items-center justify-between w-full">
                  <span>{t.aiChatTitle}</span>
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {t.aiChatDesc}
                </p>
              </div>
            </motion.button>

            {/* 3. Pick a Pile */}
            <motion.button
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectRoute('pickapile')}
              className="group relative flex flex-col justify-between text-left p-5 ios-card-interactive"
            >
              <div className="flex items-center justify-between mb-3.5 w-full">
                <div className="w-11 h-11 rounded-[14px] bg-[#B8582B] dark:bg-[#CE6533] flex items-center justify-center text-white shadow-sm">
                  <Gem className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <span className="p-1.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                  <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
              <div>
                <h2 className="text-base font-bold mb-1 text-zinc-900 dark:text-zinc-100 flex items-center justify-between w-full">
                  <span>{t.pickAPileTitle}</span>
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed">
                  {t.pickAPileDesc}
                </p>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
