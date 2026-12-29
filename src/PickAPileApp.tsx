import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Languages, 
  Sun, 
  Moon, 
  Sparkles, 
  RotateCcw, 
  Heart, 
  Briefcase, 
  Compass, 
  Calendar, 
  Gem, 
  Copy,
  Clock,
  X,
  ArrowLeft,
  ArrowRight,
  Palette
} from 'lucide-react';
import { Language, translations } from './translations';
import { toast } from './utils/toast';
import { generateLocalPickAPileReading } from './utils/localPickAPileEngine';

interface PickAPileAppProps {
  language: Language;
  toggleLanguage: () => void;
  isDark: boolean;
  toggleTheme: () => void;
  onBack: () => void;
  onOpenThemeModal?: () => void;
}

interface CategoryInfo {
  id: string;
  titleEn: string;
  titleMy: string;
  descEn: string;
  descMy: string;
  icon: React.ElementType;
  solidColor: string;
  solidColorDark: string;
  accentColor: string;
}

const CATEGORIES: CategoryInfo[] = [
  {
    id: 'general',
    titleEn: 'General Guidance',
    titleMy: 'အထွေထွေ လမ်းညွှန်ချက်',
    descEn: 'Spiritual clarity, current life compass & inner alignment',
    descMy: 'အတွင်းစိတ် ကြည်လင်မှု၊ ဘဝလမ်းပြနှင့် စွမ်းအင်သဟဇာတဖြစ်မှု',
    icon: Compass,
    solidColor: 'bg-[#4B4895]',
    solidColorDark: 'dark:bg-[#605DBA]',
    accentColor: 'text-[#4B4895]'
  },
  {
    id: 'love',
    titleEn: 'Love & Heart',
    titleMy: 'အချစ်နှင့် နှလုံးသားရေးရာ',
    descEn: 'Romantic connections, soulmates, healing & mutual devotion',
    descMy: 'အချစ်ရေး အလားအလာ၊ ချစ်သူသစ်၊ ကုစားမှုနှင့် သံယောဇဉ်ခိုင်မြဲမှု',
    icon: Heart,
    solidColor: 'bg-[#B8324E]',
    solidColorDark: 'dark:bg-[#D44765]',
    accentColor: 'text-[#B8324E]'
  },
  {
    id: 'career',
    titleEn: 'Career & Wealth',
    titleMy: 'အလုပ်အကိုင်နှင့် စီးပွားရေး',
    descEn: 'Professional growth, business success, interviews & financial flow',
    descMy: 'အလုပ်အကိုင် အခွင့်အလမ်း၊ ရာထူးတိုးခြင်းနှင့် ငွေကြေးဝင်လမ်းများ',
    icon: Briefcase,
    solidColor: 'bg-[#29784E]',
    solidColorDark: 'dark:bg-[#349864]',
    accentColor: 'text-[#29784E]'
  },
  {
    id: 'next30',
    titleEn: 'Next 30 Days',
    titleMy: 'ရှေ့ဆက်မည့် ရက် ၃၀',
    descEn: 'Milestones, key breakthroughs & timing across the upcoming month',
    descMy: 'လာမည့် တစ်လအတွင်း ဖြစ်ပေါ်လာမည့် အလှည့်အပြောင်းနှင့် အချိန်ကာလ',
    icon: Calendar,
    solidColor: 'bg-[#B55C1F]',
    solidColorDark: 'dark:bg-[#CE6C29]',
    accentColor: 'text-[#B55C1F]'
  }
];

interface PileInfo {
  id: number;
  titleEn: string;
  titleMy: string;
  crystalEn: string;
  crystalMy: string;
  solidColor: string;
  solidColorDark: string;
}

const PILES: PileInfo[] = [
  {
    id: 1,
    titleEn: 'Pile 1: Amethyst',
    titleMy: 'အုပ်စု ၁ - အမဲသစ်သလင်း',
    crystalEn: 'Intuition & Clarity',
    crystalMy: 'ပင်ကိုယ်အသိနှင့် ကြည်လင်မှု',
    solidColor: 'bg-[#534892]',
    solidColorDark: 'dark:bg-[#685BB4]'
  },
  {
    id: 2,
    titleEn: 'Pile 2: Obsidian',
    titleMy: 'အုပ်စု ၂ - ညိုမှောင်သလင်း',
    crystalEn: 'Protection & Truth',
    crystalMy: 'ကာကွယ်မှုနှင့် အမှန်တရား',
    solidColor: 'bg-[#2B2D33]',
    solidColorDark: 'dark:bg-[#3E414B]'
  },
  {
    id: 3,
    titleEn: 'Pile 3: Sunstone',
    titleMy: 'အုပ်စု ၃ - နေရောင်သလင်း',
    crystalEn: 'Vitality & Radiance',
    crystalMy: 'စွမ်းအင်နှင့် တောက်ပမှု',
    solidColor: 'bg-[#B25721]',
    solidColorDark: 'dark:bg-[#C9662B]'
  },
  {
    id: 4,
    titleEn: 'Pile 4: Jade',
    titleMy: 'အုပ်စု ၄ - ကျောက်စိမ်းသလင်း',
    crystalEn: 'Prosperity & Renewal',
    crystalMy: 'ကြွယ်ဝမှုနှင့် ရှင်သန်မှု',
    solidColor: 'bg-[#297554]',
    solidColorDark: 'dark:bg-[#34926A]'
  }
];

export function PickAPileApp({
  language,
  toggleLanguage,
  isDark,
  toggleTheme,
  onBack,
  onOpenThemeModal
}: PickAPileAppProps) {
  const isMy = language === 'my';
  const t = translations[language];

  // 2-Step Flow: 'category' -> 'piles'
  const [step, setStep] = useState<'category' | 'piles'>('category');
  const [selectedCategory, setSelectedCategory] = useState<CategoryInfo>(CATEGORIES[0]);
  const [userQuestion, setUserQuestion] = useState('');
  const [selectedPile, setSelectedPile] = useState<PileInfo | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [readingResult, setReadingResult] = useState<string | null>(null);
  const [isFullScreenReveal, setIsFullScreenReveal] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(3);

  const resultRef = useRef<HTMLDivElement>(null);

  const handleSelectCategory = (cat: CategoryInfo) => {
    setSelectedCategory(cat);
    setStep('piles');
    setSelectedPile(null);
    setReadingResult(null);
  };

  const handleSelectPile = (pile: PileInfo) => {
    setSelectedPile(pile);
    setIsFullScreenReveal(true);
    generateReading(pile, selectedCategory.id);
  };

  const generateReading = async (pile: PileInfo, catId: string) => {
    setIsGenerating(true);
    setReadingResult(null);
    setSecondsLeft(3);

    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    try {
      // 3-second thoughtful animation for deep thinking simulation
      await new Promise(resolve => setTimeout(resolve, 3000));

      const readingData = generateLocalPickAPileReading(pile.id, catId, userQuestion);
      const text = isMy ? readingData.my : readingData.en;
      
      setReadingResult(text);
    } catch (err: any) {
      console.error('Pick a Pile error:', err);
      toast.error(isMy ? 'ဟောစာတမ်း ပြုလုပ်ရာတွင် အမှားတစ်ခု ဖြစ်ပေါ်ခဲ့ပါသည်။' : 'Failed to generate Pick a Pile reading.');
    } finally {
      clearInterval(timer);
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!readingResult) return;
    navigator.clipboard.writeText(readingResult);
    toast.success(isMy ? 'ဟောစာတမ်းကို ကူးယူလိုက်ပါပြီ။' : 'Reading copied to clipboard!');
  };

  const handleResetPile = () => {
    setSelectedPile(null);
    setReadingResult(null);
    setIsFullScreenReveal(false);
  };

  const handleBackToCategory = () => {
    setStep('category');
    setSelectedPile(null);
    setReadingResult(null);
    setIsFullScreenReveal(false);
  };

  return (
    <div className="fixed inset-0 flex flex-col font-sans bg-[#FAFAFA] dark:bg-[#000000] overflow-y-auto select-none pb-20">
      
      {/* iOS Top Bar */}
      <header className="flex-none pt-safe ios-glass z-30 sticky top-0">
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-2">
            <button
              onClick={step === 'piles' ? handleBackToCategory : onBack}
              style={{ color: 'var(--theme-primary)' }}
              className="flex items-center gap-1 hover:opacity-75 active:scale-95 transition-all text-sm sm:text-base font-medium py-1 px-1 -ml-2 cursor-pointer"
            >
              <ChevronLeft size={22} className="stroke-[2.5]" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FF9500]/15 text-[#FF9500] flex items-center justify-center border border-amber-500/20 shadow-sm">
                <Gem size={17} />
              </div>
              <h1 className="font-semibold text-sm sm:text-base tracking-tight text-zinc-900 dark:text-zinc-50">
                {t.pickAPileTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenThemeModal && (
              <button
                onClick={onOpenThemeModal}
                className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
                title={t.themeSettings}
              >
                <Palette size={16} />
              </button>
            )}
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300"
            >
              <Languages size={14} />
              <span className="uppercase">{language}</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 pt-6">
        <AnimatePresence mode="wait">
          {/* STEP 1: CATEGORY SELECTION */}
          {step === 'category' && (
            <motion.div
              key="category-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              <div className="text-center mb-6 max-w-lg">
                <span 
                  className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider inline-block mb-2 border"
                  style={{
                    backgroundColor: 'var(--theme-subtle-bg)',
                    borderColor: 'var(--theme-border)',
                    color: 'var(--theme-primary)'
                  }}
                >
                  {isMy ? 'အဆင့် ၁ - ကဏ္ဍ ရွေးချယ်ပါ' : 'Step 1: Choose Category'}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold mb-1 text-zinc-900 dark:text-zinc-100">
                  {isMy ? 'သင် စူးစမ်းလိုသော ဘဝကဏ္ဍကို ရွေးပါ' : 'Select Sphere of Life'}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm">
                  {isMy 
                    ? 'အကြောင်းအရာ ရွေးချယ်ပြီးပါက သက်ဆိုင်ရာ ကတ်အုပ်စု (၄) ခု ပေါ်လာပါမည်။'
                    : 'Choose your desired area of inquiry below. 4 crystal piles will appear next.'}
                </p>
              </div>

              {/* 4 Category Cards in iOS Grouped List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-8">
                {CATEGORIES.map(cat => {
                  const Icon = cat.icon;
                  return (
                    <motion.div
                      key={cat.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectCategory(cat)}
                      className="p-5 ios-card-interactive flex flex-col justify-between group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-10 h-10 rounded-[14px] ${cat.solidColor} ${cat.solidColorDark} flex items-center justify-center text-white shadow-sm`}>
                          <Icon size={20} />
                        </div>
                        <span className="p-1.5 rounded-full bg-zinc-200/50 dark:bg-zinc-800 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                          <ArrowRight size={15} />
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 mb-0.5">
                          {isMy ? cat.titleMy : cat.titleEn}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          {isMy ? cat.descMy : cat.descEn}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2: PILE SELECTION FOR THE CHOSEN CATEGORY */}
          {step === 'piles' && (
            <motion.div
              key="piles-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              {/* Category Breadcrumb */}
              <div className="w-full flex items-center justify-between mb-4 pb-2.5 border-b border-black/[0.06] dark:border-white/[0.08]">
                <button
                  onClick={handleBackToCategory}
                  style={{ color: 'var(--theme-primary)' }}
                  className="flex items-center gap-1 text-xs font-semibold hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>{isMy ? 'ကဏ္ဍ ပြန်ပြောင်းမည်' : 'Change Category'}</span>
                </button>

                <div className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-200/80 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                  {React.createElement(selectedCategory.icon, { size: 13 })}
                  <span>{isMy ? selectedCategory.titleMy : selectedCategory.titleEn}</span>
                </div>
              </div>

              {/* Headline */}
              <div className="text-center mb-5 max-w-md">
                <h2 className="text-xl sm:text-2xl font-bold mb-1 text-zinc-900 dark:text-zinc-100">
                  {isMy ? 'စိတ်ခံစားချက်အလိုက် သလင်းကျောက် အုပ်စုကို ရွေးပါ' : 'Select Your Crystal Pile'}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-xs">
                  {isMy 
                    ? `[${selectedCategory.titleMy}] အတွက် သင့်စိတ်ကို အဆွဲဆောင်ဆုံး သလင်းကျောက်ကို ရွေးချယ်ပါ။`
                    : `Focusing on ${selectedCategory.titleEn}: Tap the crystal pile that calls to you.`}
                </p>
              </div>

              {/* Optional Question Input */}
              <div className="mb-6 w-full max-w-md">
                <input
                  type="text"
                  value={userQuestion}
                  onChange={e => setUserQuestion(e.target.value)}
                  placeholder={isMy ? 'မေးခွန်း သို့မဟုတ် ဆန္ဒ (မထည့်လည်း ရွေးနိုင်ပါသည်)...' : 'Specific question (optional)...'}
                  className="w-full px-4 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.12] text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500/40 shadow-sm"
                />
              </div>

              {/* 4 Crystal Piles Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full mb-8">
                {PILES.map(pile => (
                  <motion.div
                    key={pile.id}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleSelectPile(pile)}
                    className="p-4 ios-card-interactive flex flex-col items-center text-center group"
                  >
                    <div className={`w-14 h-20 rounded-[16px] mb-3 ${pile.solidColor} ${pile.solidColorDark} shadow-sm flex items-center justify-center text-white border border-black/5 dark:border-white/15 relative group-hover:scale-105 transition-transform`}>
                      <Gem size={24} className="drop-shadow-sm" />
                    </div>
                    <h3 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 mb-0.5">
                      {isMy ? pile.titleMy : pile.titleEn}
                    </h3>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                      {isMy ? pile.crystalMy : pile.crystalEn}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Fullscreen Reading Reveal Sheet Modal */}
      <AnimatePresence>
        {isFullScreenReveal && selectedPile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ type: "spring", damping: 26, stiffness: 340 }}
              className="ios-card p-6 sm:p-7 max-w-lg w-full relative my-6 text-center border border-black/[0.08] dark:border-white/[0.12]"
            >
              {/* Grab Bar Indicator */}
              <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto mb-3" />

              <button
                onClick={handleResetPile}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 transition-colors"
                title="Close"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center mb-5">
                <div className={`w-16 h-22 rounded-[18px] ${selectedPile.solidColor} ${selectedPile.solidColorDark} flex items-center justify-center text-white shadow-sm mb-2.5 border border-black/5 dark:border-white/20`}>
                  <Gem size={28} />
                </div>
                <div className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 mb-1">
                  {isMy ? selectedCategory.titleMy : selectedCategory.titleEn}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {isMy ? selectedPile.titleMy : selectedPile.titleEn}
                </h3>
                <p 
                  className="text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {isMy ? selectedPile.crystalMy : selectedPile.crystalEn}
                </p>
              </div>

              {/* 3-Second Loading State */}
              {isGenerating && (
                <div className="py-8 flex flex-col items-center justify-center text-center">
                  <div 
                    className="w-8 h-8 border-2 rounded-full animate-spin mb-3" 
                    style={{
                      borderColor: 'var(--theme-border)',
                      borderTopColor: 'var(--theme-primary)'
                    }}
                  />
                  <p 
                    className="text-xs sm:text-sm font-semibold flex items-center gap-1.5"
                    style={{ color: 'var(--theme-primary)' }}
                  >
                    <Clock size={14} className="animate-pulse" />
                    <span>{isMy ? `နက်နဲစွာ သုံးသပ်တွေးခေါ်နေပါသည် (${secondsLeft} စက္ကန့်)...` : `Channeling crystal energy & insights (${secondsLeft}s)...`}</span>
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    {isMy ? 'ရွေးချယ်ထားသော ကဏ္ဍနှင့် အလားအလာများကို ချိန်ညှိနေပါသည်...' : 'Aligning situational analysis and future outlook...'}
                  </p>
                </div>
              )}

              {/* Generated Reading Result */}
              {!isGenerating && readingResult && (
                <div ref={resultRef} className="space-y-4 text-left">
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.12 }
                      }
                    }}
                    className="space-y-3"
                  >
                    {readingResult.split(/\n\n+/).map((paragraph, pIdx) => (
                      <motion.div
                        key={pIdx}
                        variants={{
                          hidden: { opacity: 0, y: 14, scale: 0.98 },
                          visible: { opacity: 1, y: 0, scale: 1 }
                        }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="p-4 sm:p-5 rounded-[20px] bg-zinc-100/70 dark:bg-zinc-800/70 text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm leading-relaxed"
                      >
                        {paragraph.trim()}
                      </motion.div>
                    ))}
                  </motion.div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <button
                      onClick={handleBackToCategory}
                      className="px-3.5 py-2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft size={13} />
                      <span>{isMy ? 'ကဏ္ဍ အသစ်' : 'Categories'}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleCopy}
                        className="px-3.5 py-2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Copy size={13} />
                        <span>{isMy ? 'ကူးမည်' : 'Copy'}</span>
                      </button>
                      <button
                        onClick={handleResetPile}
                        style={{ backgroundColor: 'var(--theme-primary)' }}
                        className="px-4 py-2 rounded-full text-white text-xs font-semibold active:scale-95 transition-all shadow-md cursor-pointer"
                      >
                        <span>{isMy ? 'အခြားကတ် ရွေးမည်' : 'Pick Another'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
