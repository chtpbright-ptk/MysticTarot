import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Check, 
  Palette, 
  Sun, 
  Moon, 
  Sparkles, 
  RotateCcw,
  Sliders
} from 'lucide-react';
import { 
  THEME_PALETTES, 
  ThemePaletteId, 
  DEFAULT_THEME_ID, 
  applyThemePalette 
} from '../utils/themeEngine';
import { Language, translations } from '../translations';
import { toast } from '../utils/toast';

interface ThemeSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  currentPalette: ThemePaletteId;
  onSelectPalette: (paletteId: ThemePaletteId) => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export function ThemeSettingsModal({
  isOpen,
  onClose,
  language,
  currentPalette,
  onSelectPalette,
  isDark,
  toggleTheme
}: ThemeSettingsModalProps) {
  const t = translations[language];

  if (!isOpen) return null;

  const activePaletteObj = THEME_PALETTES.find(p => p.id === currentPalette) || THEME_PALETTES[0];

  const handlePaletteClick = (paletteId: ThemePaletteId) => {
    onSelectPalette(paletteId);
    applyThemePalette(paletteId);
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(20);
    }
    toast.success(
      language === 'en' 
        ? `${THEME_PALETTES.find(p => p.id === paletteId)?.name.en} palette applied!` 
        : `${THEME_PALETTES.find(p => p.id === paletteId)?.name.my} ပြောင်းလဲပြီးပါပြီ။`
    );
  };

  const handleReset = () => {
    handlePaletteClick(DEFAULT_THEME_ID);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md ios-card p-6 border border-black/[0.08] dark:border-white/[0.12] shadow-2xl relative flex flex-col max-h-[90vh] overflow-hidden"
        >
          {/* Top iOS Grab Bar */}
          <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto mb-3" />

          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-black/[0.06] dark:border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-sm transition-colors duration-300"
                style={{ backgroundColor: activePaletteObj.primary }}
              >
                <Palette size={16} />
              </div>
              <div>
                <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100">
                  {t.themeSettings}
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {t.themeSubtitle}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Settings Content */}
          <div className="flex-1 overflow-y-auto scrollbar-hide py-4 space-y-5">
            
            {/* 1. Appearance / Dark Mode Switcher */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {t.appearanceTitle}
                </span>
                <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">
                  {isDark ? t.darkMode : t.lightMode}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-100 dark:bg-zinc-800/70 rounded-2xl border border-black/[0.04] dark:border-white/[0.06]">
                <button
                  onClick={() => isDark && toggleTheme()}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    !isDark
                      ? 'bg-white text-zinc-900 shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  <Sun size={15} className={!isDark ? 'text-amber-500' : ''} />
                  <span>{t.lightMode}</span>
                </button>
                <button
                  onClick={() => !isDark && toggleTheme()}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    isDark
                      ? 'bg-zinc-700 text-white shadow-sm'
                      : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                  }`}
                >
                  <Moon size={15} className={isDark ? 'text-indigo-400' : ''} />
                  <span>{t.darkMode}</span>
                </button>
              </div>
            </div>

            {/* 2. Color Palettes Selection */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  {t.palettesTitle}
                </span>
                <span className="text-[11px] font-semibold text-zinc-500">
                  {THEME_PALETTES.length} {language === 'en' ? 'Palettes' : 'အရောင်များ'}
                </span>
              </div>

              <div className="space-y-2.5">
                {THEME_PALETTES.map((palette) => {
                  const isSelected = currentPalette === palette.id;
                  
                  return (
                    <motion.button
                      key={palette.id}
                      onClick={() => handlePaletteClick(palette.id)}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full p-3.5 rounded-[20px] text-left transition-all duration-200 flex items-center justify-between border ${
                        isSelected
                          ? 'bg-zinc-100 dark:bg-zinc-800/90 shadow-md ring-2 ring-offset-2 dark:ring-offset-zinc-900'
                          : 'bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 border-black/[0.06] dark:border-white/[0.08]'
                      }`}
                      style={{
                        borderColor: isSelected ? palette.primary : undefined,
                        boxShadow: isSelected ? `0 4px 20px ${palette.glow}` : undefined,
                        outlineColor: isSelected ? palette.primary : undefined
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-9 h-9 rounded-2xl flex items-center justify-center text-lg shadow-sm border border-black/[0.06] dark:border-white/[0.08]"
                          style={{ backgroundColor: palette.subtleBg }}
                        >
                          {palette.symbol}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                              {palette.name[language]}
                            </h4>
                            {isSelected && (
                              <span 
                                className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white uppercase tracking-wider"
                                style={{ backgroundColor: palette.primary }}
                              >
                                {language === 'en' ? 'Active' : 'အသုံးပြုနေသည်'}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 mt-0.5">
                            {palette.description[language]}
                          </p>
                        </div>
                      </div>

                      {/* Swatch dots & selection checkmark */}
                      <div className="flex items-center gap-2.5">
                        <div className="flex -space-x-1">
                          {palette.swatches.map((color, idx) => (
                            <span 
                              key={idx} 
                              className="w-3.5 h-3.5 rounded-full border-2 border-white dark:border-zinc-800 shadow-sm"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>

                        {isSelected && (
                          <div 
                            className="w-5 h-5 rounded-full flex items-center justify-center text-white"
                            style={{ backgroundColor: palette.primary }}
                          >
                            <Check size={12} strokeWidth={3} />
                          </div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* 3. Live Aesthetic Preview Card */}
            <div 
              className="p-4 rounded-[20px] border transition-all duration-300"
              style={{
                backgroundColor: activePaletteObj.subtleBg,
                borderColor: activePaletteObj.border
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={14} style={{ color: activePaletteObj.primary }} />
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: activePaletteObj.primary }}>
                  {language === 'en' ? 'Live Aesthetic Preview' : 'လက်တွေ့ အသွင်အပြင် စမ်းသပ်မှု'}
                </span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                {language === 'en' 
                  ? `Selected palette: ${activePaletteObj.name.en}. Buttons, glows, borders, and ambient accents will dynamically reflect this palette.`
                  : `ရွေးချယ်ထားသော အရောင်- ${activePaletteObj.name.my}။ ခလုတ်များ၊ အလင်းတန်းများနှင့် အနားသတ်များ အားလုံး ပြောင်းလဲသွားပါမည်။`}
              </p>
              <div className="flex items-center gap-2">
                <button
                  className="px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-sm transition-all"
                  style={{ 
                    backgroundColor: activePaletteObj.primary,
                    boxShadow: `0 4px 14px ${activePaletteObj.glow}`
                  }}
                >
                  {language === 'en' ? 'Primary Button' : 'ပင်မခလုတ်'}
                </button>
                <span 
                  className="px-3 py-1 rounded-full text-xs font-semibold border"
                  style={{
                    color: activePaletteObj.primary,
                    borderColor: activePaletteObj.border,
                    backgroundColor: 'rgba(255, 255, 255, 0.5)'
                  }}
                >
                  {activePaletteObj.symbol} {activePaletteObj.name[language]}
                </span>
              </div>
            </div>

          </div>

          {/* Footer Controls */}
          <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
            <button
              onClick={handleReset}
              className="px-3 py-2 rounded-full text-xs font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw size={13} />
              <span>{t.resetTheme}</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full text-xs font-bold text-white shadow-md active:scale-95 transition-all"
              style={{ 
                backgroundColor: activePaletteObj.primary,
                boxShadow: `0 4px 14px ${activePaletteObj.glow}`
              }}
            >
              {language === 'en' ? 'Done' : 'ပြီးပါပြီ'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
