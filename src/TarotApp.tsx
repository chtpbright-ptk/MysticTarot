import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Moon, 
  Sun, 
  Languages, 
  Sparkles, 
  RefreshCcw, 
  Stars, 
  ChevronLeft, 
  BookOpen, 
  X,
  Heart,
  HeartHandshake,
  Clock,
  RotateCcw,
  Palette
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { translations, Language } from './translations';
import { FULL_DECK, TarotCardData } from './data/tarot';
import { TarotCard } from './components/TarotCard';
import { CardLibraryModal } from './components/CardLibraryModal';
import { generateLocalTarotReading } from './utils/localTarotEngine';
import { toast } from './utils/toast';

type CategoryId = 'daily' | 'general' | 'love' | 'career' | 'yesno';

const getReadingText = (result: any, lang: Language): string => {
  if (!result) return "";
  if (typeof result === 'string') return result;
  if (typeof result === 'object' && result !== null) {
    if (result[lang] && typeof result[lang] === 'string') return result[lang];
    if (result.en && typeof result.en === 'string') return result.en;
    if (result.my && typeof result.my === 'string') return result.my;
  }
  return String(result || "");
};

function LoveReadingDualForms({ text, language }: { text: string; language: Language }) {
  const [activeTab, setActiveTab] = useState<'all' | 'singles' | 'couples'>('all');
  const isMy = language === 'my';

  // Parse into Singles and Relationships
  let singlesText = '';
  let couplesText = '';

  const couplesSplitKeywords = [
    'For Relationships:',
    'Relationships (အိမ်ထောင်ရှင်/ချစ်သူများအတွက်) :',
    'Relationships (အိမ်ထောင်ရှင်/ချစ်သူများအတွက်)',
    'Relationships:'
  ];

  let splitIndex = -1;
  for (const kw of couplesSplitKeywords) {
    const idx = text.indexOf(kw);
    if (idx !== -1) {
      splitIndex = idx;
      break;
    }
  }

  if (splitIndex !== -1) {
    singlesText = text.substring(0, splitIndex).trim();
    couplesText = text.substring(splitIndex).trim();
  } else {
    // Fallback: split by double newlines if no exact keyword found
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);
    const half = Math.ceil(paragraphs.length / 2);
    singlesText = paragraphs.slice(0, half).join('\n\n');
    couplesText = paragraphs.slice(half).join('\n\n');
  }

  // Clean headers from text if present
  const cleanSingles = singlesText
    .replace(/^For Singles:\s*/i, '')
    .replace(/^Singles\s*\([^)]*\)\s*:\s*/i, '')
    .trim();

  const cleanCouples = couplesText
    .replace(/^For Relationships:\s*/i, '')
    .replace(/^Relationships\s*\([^)]*\)\s*:\s*/i, '')
    .trim();

  return (
    <div className="space-y-4">
      {/* iOS Segmented Selector */}
      <div className="flex items-center justify-center p-1 bg-zinc-200/70 dark:bg-zinc-800/70 rounded-full max-w-xs sm:max-w-sm mx-auto">
        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm'
              : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          {isMy ? 'အားလုံး' : 'All'}
        </button>
        <button
          onClick={() => setActiveTab('singles')}
          className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'singles'
              ? 'bg-white dark:bg-zinc-700 text-rose-500 dark:text-rose-400 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          <Heart size={12} className="text-rose-500" />
          <span>{isMy ? 'တစ်ကိုယ်ရည်' : 'Singles'}</span>
        </button>
        <button
          onClick={() => setActiveTab('couples')}
          className={`flex-1 flex items-center justify-center gap-1 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'couples'
              ? 'bg-white dark:bg-zinc-700 text-pink-500 dark:text-pink-400 shadow-sm'
              : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
          }`}
        >
          <HeartHandshake size={12} className="text-pink-500" />
          <span>{isMy ? 'ချစ်သူ/အိမ်ထောင်ရှင်' : 'Couples'}</span>
        </button>
      </div>

      {/* Form 1: For Singles */}
      {(activeTab === 'all' || activeTab === 'singles') && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="p-5 sm:p-6 rounded-[22px] bg-rose-500/[0.04] dark:bg-rose-500/[0.06] border border-rose-500/20 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center gap-2.5 mb-3.5 pb-2.5 border-b border-rose-500/15">
            <div className="w-7 h-7 rounded-full bg-rose-500/15 text-rose-500 flex items-center justify-center">
              <Heart size={15} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-rose-600 dark:text-rose-400 tracking-tight">
                {isMy ? 'တစ်ကိုယ်ရည်သမားများအတွက် (For Singles)' : 'For Singles & Prospective Love'}
              </h4>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                {isMy ? 'အချစ်သစ်ရှာဖွေခြင်းနှင့် မိမိကိုယ်ကို တန်ဖိုးထားမှု စွမ်းအင်' : 'Self-worth, romantic timing & prospective connections'}
              </p>
            </div>
          </div>
          <div className="text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap select-text">
            {cleanSingles}
          </div>
        </motion.div>
      )}

      {/* Form 2: For Relationships & Couples */}
      {(activeTab === 'all' || activeTab === 'couples') && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, delay: activeTab === 'all' ? 0.08 : 0, ease: "easeOut" }}
          className="p-5 sm:p-6 rounded-[22px] bg-purple-500/[0.04] dark:bg-purple-500/[0.06] border border-purple-500/20 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center gap-2.5 mb-3.5 pb-2.5 border-b border-purple-500/15">
            <div className="w-7 h-7 rounded-full bg-pink-500/15 text-pink-500 flex items-center justify-center">
              <HeartHandshake size={15} />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-pink-600 dark:text-pink-400 tracking-tight">
                {isMy ? 'ချစ်သူ/အိမ်ထောင်ရှင်များအတွက် (For Relationships)' : 'For Couples & Committed Relationships'}
              </h4>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">
                {isMy ? 'အပြန်အလှန် နားလည်မှု၊ သံယောဇဉ်နှင့် ရေရှည်ခိုင်မြဲမှု' : 'Intimacy, communication dynamics & long-term partnership'}
              </p>
            </div>
          </div>
          <div className="text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap select-text">
            {cleanCouples}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function FormattedReadingResult({ 
  text, 
  categoryId, 
  language 
}: { 
  text?: string; 
  categoryId?: CategoryId; 
  language: Language;
}) {
  if (!text || typeof text !== 'string') return null;

  try {
    // 1. Structured Yes/No Spread
    if (categoryId === 'yesno') {
      const isYes = text.includes("YES") || text.includes("ဟုတ်ပါသည်");
      const isNo = text.includes("NO") || text.includes("မဟုတ်ပါ");

      const badgeText = isYes ? (language === 'en' ? 'YES' : 'ဟုတ်ပါသည်') :
                        isNo ? (language === 'en' ? 'NO' : 'မဟုတ်ပါ') :
                        (language === 'en' ? 'MAYBE / UNCERTAIN' : 'မသေချာပါ / စောင့်ကြည့်ပါ');
      
      const badgeBg = isYes ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' :
                      isNo ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30' :
                      'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30';

      return (
        <div className="space-y-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex justify-center"
          >
            <span className={`px-6 py-2 rounded-full text-base font-bold tracking-wider uppercase border shadow-sm ${badgeBg}`}>
              {badgeText}
            </span>
          </motion.div>
          
          <div className="p-5 sm:p-6 rounded-[22px] bg-zinc-500/[0.03] dark:bg-zinc-800/40 border border-black/[0.06] dark:border-white/[0.08]">
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed text-sm sm:text-base">{text}</p>
          </div>
        </div>
      );
    }

    // 2. Structured Love Spread: Two separate dedicated forms (For singles and for relationships)
    if (categoryId === 'love') {
      return (
        <LoveReadingDualForms 
          text={text} 
          language={language} 
        />
      );
    }

    // 3. General, Daily, & Career Spreads: Paragraph breakdown
    const paragraphs = text
      .split(/\n\n+/)
      .map(p => p.trim())
      .filter(p => p.length > 0);

    return (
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
        className="space-y-3.5"
      >
        {paragraphs.map((paragraph, i) => (
          <motion.div 
            key={i} 
            variants={{
              hidden: { opacity: 0, y: 15, scale: 0.98 },
              visible: { opacity: 1, y: 0, scale: 1 }
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="p-5 sm:p-6 rounded-[22px] bg-zinc-500/[0.03] dark:bg-zinc-800/40 border border-black/[0.06] dark:border-white/[0.08]"
          >
            <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed text-sm sm:text-base">{paragraph}</p>
          </motion.div>
        ))}
      </motion.div>
    );
  } catch (renderError) {
    console.error("FormattedReadingResult render error:", renderError);
    return (
      <div className="p-5 rounded-[22px] bg-amber-50 dark:bg-zinc-900 border border-amber-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 leading-relaxed text-sm">
        {text}
      </div>
    );
  }
}

const CATEGORIES = [
  { id: 'daily', en: 'catDaily', cards: 1 },
  { id: 'yesno', en: 'catYesNo', cards: 1 },
  { id: 'general', en: 'catGeneral', cards: 3 },
  { id: 'love', en: 'catLove', cards: 3 },
  { id: 'career', en: 'catCareer', cards: 3 },
] as const;

export function TarotApp({ 
  language, 
  toggleLanguage, 
  isDark, 
  toggleTheme, 
  onBack,
  onOpenThemeModal
}: { 
  language: Language; 
  toggleLanguage: () => void; 
  isDark: boolean; 
  toggleTheme: () => void; 
  onBack: () => void; 
  onOpenThemeModal?: () => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('general');
  const [deck, setDeck] = useState<TarotCardData[]>([]);
  const [drawnCards, setDrawnCards] = useState<TarotCardData[]>([]);

  const [isReading, setIsReading] = useState(false);
  const [readingResult, setReadingResult] = useState<{ en: string; my: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);
  const [isLibraryOpen, setIsLibraryOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);
  const shuffleTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const readingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up pending requests and timers on unmount
  useEffect(() => {
    return () => {
      if (shuffleTimeoutRef.current) clearTimeout(shuffleTimeoutRef.current);
      if (readingTimeoutRef.current) clearTimeout(readingTimeoutRef.current);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, []);

  const cancelPendingReading = () => {
    if (shuffleTimeoutRef.current) clearTimeout(shuffleTimeoutRef.current);
    if (readingTimeoutRef.current) clearTimeout(readingTimeoutRef.current);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  const handleProtectedAction = (action: () => void) => {
    cancelPendingReading();
    if (isReading) {
      setPendingAction(() => action);
    } else {
      action();
    }
  };
  
  // Card definition state
  const [selectedDetailCard, setSelectedDetailCard] = useState<TarotCardData | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [isDragDown, setIsDragDown] = useState(false);
  const [startDragX, setStartDragX] = useState(0);
  const [scrollLeftVal, setScrollLeftVal] = useState(0);

  const handleDragMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragDown(true);
    setStartDragX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftVal(scrollRef.current.scrollLeft);
  };

  const handleDragMouseLeave = () => {
    setIsDragDown(false);
  };

  const handleDragMouseUp = () => {
    setIsDragDown(false);
  };

  const handleDragMouseMove = (e: React.MouseEvent) => {
    if (!isDragDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startDragX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeftVal - walk;
  };

  const t = translations[language];
  const categoryInfo = CATEGORIES.find(c => c.id === selectedCategory)!;
  const maxCards = categoryInfo.cards;

  useEffect(() => {
    if ((readingResult || isReading) && resultRef.current) {
      const scrollTimer = setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(scrollTimer);
    }
  }, [readingResult, isReading]);

  useEffect(() => {
    shuffleDeck(true);
  }, []);

  const shuffleDeck = (initial = false) => {
    cancelPendingReading();
    if (isShuffling) return;
    setIsShuffling(true);
    setDrawnCards([]);
    setReadingResult(null);
    setError(null);

    shuffleTimeoutRef.current = setTimeout(() => {
      const newDeck = [...FULL_DECK].sort(() => Math.random() - 0.5);
      setDeck(newDeck);
      setIsShuffling(false);
    }, 1100);
  };

  const handleCategoryChange = (id: CategoryId) => {
    if (id === selectedCategory) return;
    
    handleProtectedAction(() => {
      cancelPendingReading();
      setSelectedCategory(id);
      setDrawnCards([]);
      setReadingResult(null);
      setError(null);
      
      const newDeck = [...FULL_DECK].sort(() => Math.random() - 0.5);
      setDeck(newDeck);
    });
  };

  const drawCardFromSpread = (card: TarotCardData) => {
    if (drawnCards.length >= maxCards || isReading || isShuffling) return;
    if (drawnCards.find(c => c.id === card.id)) return;

    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(25);
    }

    setDrawnCards(prev => {
      const updated = [...prev, card];
      try {
        localStorage.setItem('tarot_selected_cards', JSON.stringify(updated.map(c => ({
          name: c.name,
          symbol: c.imagePlaceholder,
          meaning: c.meaning
        }))));
      } catch (e) {
        console.warn("Failed to persist selected cards:", e);
      }
      return updated;
    });
  };

  const getReading = async (e?: React.SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!drawnCards || drawnCards.length !== maxCards || isReading) return;
    
    cancelPendingReading();

    setIsReading(true);
    setError(null);
    
    try {
      // 3s deep contemplation delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Synchronous local reading generator using exact drawn cards and category lens
      const readingData = generateLocalTarotReading(drawnCards, selectedCategory);
      
      setReadingResult(readingData);
      
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (confettiErr) {
        console.warn("Confetti effect failed gracefully:", confettiErr);
      }
    } catch (err: any) {
      console.error("Error generating tarot reading:", err);
      const errorMsg = err?.message || (t?.error || 'Error generating reading. Please try again.');
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setIsReading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col font-sans bg-[#FAFAFA] dark:bg-[#000000] overflow-hidden select-none">
      
      {/* iOS Navigation Header */}
      <header className="flex-none pt-safe ios-glass z-30">
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 max-w-4xl mx-auto w-full">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleProtectedAction(onBack)}
              style={{ color: 'var(--theme-primary)' }}
              className="flex items-center gap-1 hover:opacity-75 active:scale-95 transition-all text-sm sm:text-base font-medium py-1 px-1 -ml-2 cursor-pointer"
            >
              <ChevronLeft size={22} className="stroke-[2.5]" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <h1 className="font-semibold text-sm sm:text-base tracking-tight text-zinc-900 dark:text-zinc-50">{t.appTitle}</h1>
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
              onClick={() => setIsLibraryOpen(true)}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
              title={t.libraryBtn}
            >
              <BookOpen size={16} />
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

        {/* Category Pills Bar */}
        <div 
          ref={scrollRef}
          onMouseDown={handleDragMouseDown}
          onMouseLeave={handleDragMouseLeave}
          onMouseUp={handleDragMouseUp}
          onMouseMove={handleDragMouseMove}
          className="flex justify-start sm:justify-center overflow-x-auto scrollbar-hide px-4 pb-3 pt-1 border-t border-black/[0.04] dark:border-white/[0.06] cursor-grab active:cursor-grabbing"
        >
          <div className="flex gap-1.5 p-1 bg-zinc-200/70 dark:bg-zinc-800/70 rounded-full max-w-full">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                disabled={isReading}
                className={`relative px-3 sm:px-4 py-1 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'text-zinc-900 dark:text-white font-semibold'
                    : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                {selectedCategory === cat.id && (
                  <motion.div
                    layoutId="ios-category-pill"
                    className="absolute inset-0 bg-white dark:bg-zinc-700 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.12)]"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{t[cat.en as keyof typeof t]}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 overflow-y-auto scrollbar-hide px-4 pt-6 pb-48 w-full max-w-4xl mx-auto">
        
        <div className="text-center mb-5 px-4">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-1">{t.subtitle}</h2>
          <p className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm font-normal">
            {drawnCards.length < maxCards ? t.drawCardsPrompt : (language === 'en' ? "Cards selected. Ready to reveal insights." : "ကတ်များ ရွေးချယ်ပြီးပါပြီ။ လမ်းညွှန်ချက် ဖတ်ရှုနိုင်ပါပြီ။")}
          </p>
        </div>

        {/* Deck Spread */}
        {drawnCards.length < maxCards && !isReading && (() => {
          const remainingCards = deck.filter(c => !drawnCards.some(dc => dc.id === c.id));
          const VISIBLE_SPREAD_LIMIT = 21;
          const visibleCards = remainingCards.slice(0, Math.min(VISIBLE_SPREAD_LIMIT, remainingCards.length));
          const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
          
          const totalCards = visibleCards.length;
          const totalAngle = isMobile ? 100 : 130;
          const angleStep = totalCards > 1 ? totalAngle / (totalCards - 1) : 0;
          const startAngle = -totalAngle / 2;
          const radius = isMobile ? 220 : 360;

          return (
            <div className="mb-10 flex flex-col items-center">
              <div className="relative w-full h-48 sm:h-72 flex justify-center items-center perspective-1000 max-w-xl sm:max-w-3xl mx-auto touch-pan-y overflow-visible">
                {visibleCards.map((card, i) => {
                  const angleDeg = startAngle + i * angleStep;
                  const angleRad = (angleDeg * Math.PI) / 180;

                  const x = radius * Math.sin(angleRad);
                  const y = radius * (1 - Math.cos(angleRad));
                  const rotate = angleDeg;

                  return (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, x: -100, y: 50, scale: 0.7, rotate: -30 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        x: isShuffling ? [0, (Math.random() - 0.5) * 30, 0] : x,
                        y: isShuffling ? [0, (Math.random() - 0.5) * 30, 0] : y,
                        rotate: isShuffling ? [0, (Math.random() - 0.5) * 40, 0] : rotate,
                        zIndex: i
                      }}
                      whileHover={!isShuffling ? { y: y - 24, scale: 1.1, zIndex: 100 } : undefined}
                      whileTap={!isShuffling ? { y: y - 10, scale: 1.02, zIndex: 100 } : undefined}
                      transition={{ 
                        duration: isShuffling ? 0.5 : 0.35, 
                        delay: isShuffling ? 0 : i * 0.012,
                        type: isShuffling ? "tween" : "spring", 
                        stiffness: 280, 
                        damping: 24
                      }}
                      className="absolute cursor-pointer will-change-transform transform-gpu select-none"
                      onClick={() => drawCardFromSpread(card)}
                    >
                      <TarotCard
                        layoutId={`card-${card.id}`}
                        card={null}
                        isFlipped={false}
                        language={language}
                        index={i}
                        category={selectedCategory}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Drawn Cards Grid */}
        <div className={`flex flex-wrap justify-center gap-3 sm:gap-8 mb-8 ${maxCards === 1 ? 'items-center' : ''}`}>
          {Array.from({ length: maxCards }).map((_, i) => {
            const card = drawnCards[i];
            const labels = maxCards === 1 ? [t.catDaily] : [t.card1Label, t.card2Label, t.card3Label];
            return (
              <div key={`slot-${i}`} className="flex flex-col items-center">
                {card ? (
                  <TarotCard 
                    layoutId={`card-${card.id}`}
                    card={card} 
                    isFlipped={true} 
                    language={language}
                    index={i}
                    label={labels[i]}
                    category={selectedCategory}
                    onClick={() => setSelectedDetailCard(card)}
                    initial={{ rotateY: 0, scale: 0.6, y: 30 }}
                    animate={{ rotateY: 180, scale: 1, y: 0 }}
                    transition={{
                      layout: { type: "spring", stiffness: 320, damping: 24 },
                      rotateY: { type: "spring", stiffness: 180, damping: 20, delay: 0.05 },
                      scale: { type: "spring", stiffness: 350, damping: 20 },
                      default: { duration: 0.4 }
                    }}
                    whileHover={{ scale: 1.04, y: -6, zIndex: 50 }}
                    whileTap={{ scale: 0.96, zIndex: 50 }}
                  />
                ) : (
                  <div className="flex flex-col items-center">
                    <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-2 font-sans">{labels[i]}</p>
                    <div className="w-16 h-28 sm:w-32 sm:h-56 lg:w-40 lg:h-64 border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-[18px] opacity-60 flex items-center justify-center bg-white/40 dark:bg-zinc-900/40">
                      <Stars size={20} className="text-zinc-300 dark:text-zinc-700" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Reveal Reading Action Button */}
        {drawnCards.length === maxCards && !readingResult && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -8 }}
            className="flex flex-col items-center justify-center mb-8"
          >
            <button
              onClick={getReading}
              disabled={isReading}
              className="px-8 py-3.5 ios-button-gold active:scale-95 font-bold rounded-full transition-all flex items-center gap-2.5 text-sm sm:text-base tracking-wide uppercase cursor-pointer disabled:opacity-75"
            >
              {isReading ? (
                <>
                  <div className="w-4 h-4 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin" />
                  <span>{language === 'en' ? 'Synthesizing Reading...' : 'လမ်းညွှန်ချက် ဖတ်ရှုနေပါသည်...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>{t.btnReveal}</span>
                </>
              )}
            </button>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-normal">
              {isReading 
                ? (language === 'en' ? 'Deep cosmic thinking & channeling insights (3s)...' : 'နက်နဲစွာ သုံးသပ်တွေးခေါ်၍ စကြဝဠာနှင့် ဆက်သွယ်နေသည် (၃ စက္ကန့်)...')
                : (language === 'en' ? 'Tap to synthesize card insights and practical guidance' : 'ကတ်များ၏ လမ်းညွှန်ချက်ကို ကြည့်ရှုရန် နှိပ်ပါ')
              }
            </p>
          </motion.div>
        )}

        {/* Reading Result Area */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-xl mx-auto p-5 ios-card text-center mb-8 space-y-3"
            >
              <div className="flex items-center justify-center gap-2 text-rose-500 font-semibold text-sm">
                <Clock size={18} />
                <span>{language === 'en' ? 'Notice' : 'သတိပြုရန်'}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {error}
              </p>
              <div className="flex justify-center gap-2 pt-1">
                <button
                  onClick={() => handleProtectedAction(getReading)}
                  className="px-4 py-2 ios-button-primary rounded-full text-xs font-semibold active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCcw size={13} />
                  <span>{language === 'en' ? 'Retry' : 'ပြန်လည်ကြိုးစားမည်'}</span>
                </button>
                <button
                  onClick={() => {
                    setDrawnCards([]);
                    setReadingResult(null);
                    setError(null);
                  }}
                  className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full text-xs font-semibold active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>{language === 'en' ? 'Start Fresh' : 'အသစ်ပြန်စမည်'}</span>
                </button>
              </div>
            </motion.div>
          )}

          {isReading && (
            <motion.div
              ref={resultRef}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-xl mx-auto p-6 sm:p-8 ios-card relative overflow-hidden animate-pulse mb-10"
            >
              <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded-full w-1/3 mx-auto mb-6"></div>
              <div className="space-y-3">
                <div className="h-3 bg-zinc-200/70 dark:bg-zinc-800/70 rounded-full w-full"></div>
                <div className="h-3 bg-zinc-200/70 dark:bg-zinc-800/70 rounded-full w-11/12"></div>
                <div className="h-3 bg-zinc-200/70 dark:bg-zinc-800/70 rounded-full w-4/5"></div>
              </div>
            </motion.div>
          )}

          {readingResult && !isReading && (
            <div className="space-y-6 max-w-xl mx-auto mb-10">
              <motion.div
                ref={resultRef}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="ios-card p-6 sm:p-8 relative overflow-hidden shadow-xl border border-black/[0.06] dark:border-white/[0.08]"
              >
                {/* Mystic Accent Light */}
                <div 
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none transition-colors duration-300" 
                  style={{ backgroundColor: 'var(--theme-glow)' }}
                />

                <div className="flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.08] pb-4 mb-6">
                  <div className="flex items-center gap-2 theme-text">
                    <Sparkles size={18} />
                    <h3 className="font-bold text-base sm:text-lg tracking-tight">{t.readingTitle}</h3>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                    {categoryInfo ? t[categoryInfo.en as keyof typeof t] : ''}
                  </span>
                </div>

                {/* Formatted Reading Insights */}
                <FormattedReadingResult 
                  text={getReadingText(readingResult, language)} 
                  categoryId={selectedCategory} 
                  language={language}
                />

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setDrawnCards([]);
                      setReadingResult(null);
                      shuffleDeck();
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-full text-xs sm:text-sm font-semibold active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-zinc-300 dark:hover:bg-zinc-700 cursor-pointer"
                  >
                    <RotateCcw size={15} />
                    <span>{t.btnDrawNew}</span>
                  </button>
                  <button
                    onClick={() => shuffleDeck()}
                    disabled={isShuffling}
                    className="w-full sm:w-auto px-6 py-2.5 ios-button-primary rounded-full text-xs sm:text-sm font-semibold active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RefreshCcw size={15} className={isShuffling ? "animate-spin" : ""} />
                    <span>{t.shuffle}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Bottom Action Bar */}
      <footer className="fixed bottom-0 left-0 right-0 ios-glass-nav border-t border-black/[0.04] dark:border-white/[0.06] p-4 z-20 flex justify-center items-center pb-safe">
        <div className="flex items-center gap-3 w-full max-w-sm">
          <button
            onClick={() => shuffleDeck()}
            disabled={isShuffling || isReading}
            className="flex-1 py-3 px-4 rounded-full bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-semibold shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 active:scale-95 transition-all flex items-center justify-center gap-2 border border-black/[0.04] dark:border-white/[0.06] cursor-pointer disabled:opacity-50"
          >
            <RefreshCcw size={15} className={isShuffling ? "animate-spin theme-text" : "theme-text"} />
            <span>{t.shuffle}</span>
          </button>
          
          <button
            onClick={() => {
              if (deck.length > 0 && drawnCards.length < maxCards) {
                const nextCard = deck.find(c => !drawnCards.some(dc => dc.id === c.id));
                if (nextCard) drawCardFromSpread(nextCard);
              }
            }}
            disabled={drawnCards.length >= maxCards || isReading || isShuffling}
            className="flex-1 py-3 px-4 rounded-full ios-button-primary text-xs sm:text-sm font-semibold active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Sparkles size={15} />
            <span>{t.btnDrawCard} ({drawnCards.length}/{maxCards})</span>
          </button>
        </div>
      </footer>

      {/* Card Library Modal */}
      <CardLibraryModal
        isOpen={isLibraryOpen}
        onClose={() => setIsLibraryOpen(false)}
        language={language}
      />

      {/* Card Detail Popup Modal for already drawn cards */}
      <AnimatePresence>
        {selectedDetailCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDetailCard(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ type: "spring", damping: 26, stiffness: 340 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm ios-card p-6 border border-black/[0.08] dark:border-white/[0.12] relative text-center"
            >
              {/* Grab Bar Indicator */}
              <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mx-auto mb-4" />

              <button
                onClick={() => setSelectedDetailCard(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 cursor-pointer"
              >
                <X size={18} />
              </button>

              <div 
                className="w-20 h-32 border-2 rounded-[18px] mx-auto flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 mb-4 shadow-sm relative overflow-hidden"
                style={{ borderColor: 'var(--theme-border)' }}
              >
                <span className="font-serif text-4xl opacity-20 absolute" style={{ color: 'var(--theme-primary)' }}>
                  {selectedDetailCard.imagePlaceholder}
                </span>
                <span className="font-serif text-2xl font-bold" style={{ color: 'var(--theme-primary)' }}>
                  {selectedDetailCard.imagePlaceholder}
                </span>
              </div>

              <h3 className="font-bold text-lg text-zinc-900 dark:text-zinc-100 mb-1">
                {selectedDetailCard.name[language]}
              </h3>

              <div className="bg-zinc-100/80 dark:bg-zinc-800/80 p-4 rounded-[18px] text-left mt-3">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-1">
                  {language === 'en' ? 'Core Meaning' : 'အဓိက အဓိပ္ပာယ်'}
                </h4>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-xs sm:text-base">
                  {selectedDetailCard.meaning[language]}
                </p>
              </div>

              <button
                onClick={() => setSelectedDetailCard(null)}
                className="mt-4 w-full py-2.5 ios-button-primary rounded-full font-medium text-xs sm:text-sm active:scale-95 transition-all cursor-pointer"
              >
                {language === 'en' ? 'Close' : 'ပိတ်မည်'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirmation Exit Sheet */}
      <AnimatePresence>
        {pendingAction && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.92, y: 15 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.92, y: 15 }} 
              className="ios-card p-6 max-w-xs w-full text-center"
            >
              <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                {language === 'en' ? 'Leave Reading?' : 'ထွက်ခွာမည်လား?'}
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 mb-5 text-xs leading-relaxed">
                {language === 'en' 
                  ? 'This will cancel the active reading.' 
                  : 'လက်ရှိ ဖတ်ရှုခြင်း လုပ်ငန်းစဉ် ရပ်တန့်သွားပါမည်။'}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPendingAction(null)}
                  className="flex-1 py-2.5 px-3 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold active:scale-95 transition-all cursor-pointer"
                >
                  {language === 'en' ? 'Cancel' : 'ပယ်ဖျက်မည်'}
                </button>
                <button
                  onClick={() => {
                    if (pendingAction) pendingAction();
                    setIsReading(false);
                    setPendingAction(null);
                  }}
                  className="flex-1 py-2.5 px-3 rounded-full bg-[#FF3B30] text-white text-xs font-semibold active:scale-95 transition-all cursor-pointer"
                >
                  {language === 'en' ? 'Leave' : 'ထွက်မည်'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
