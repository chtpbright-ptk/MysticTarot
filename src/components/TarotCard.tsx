import { motion } from "motion/react";
import { TarotCardData } from "../data/tarot";

interface TarotCardProps {
  card: TarotCardData | null;
  isFlipped: boolean;
  onClick?: () => void;
  label?: string;
  language: 'en' | 'my';
  index: number;
  layoutId?: string;
  className?: string;
  animate?: any;
  initial?: any;
  whileHover?: any;
  whileTap?: any;
  transition?: any;
  style?: any;
  category?: string; // e.g. 'love', 'career', 'yesno', 'general', 'daily'
}

export function TarotCard({ 
  card, 
  isFlipped, 
  onClick, 
  label, 
  language, 
  index, 
  layoutId, 
  className, 
  animate, 
  initial, 
  whileHover, 
  whileTap,
  transition, 
  style,
  category = 'general'
}: TarotCardProps) {
  
  // Custom styles for different categories / modes
  const getCoverStyles = () => {
    switch (category) {
      case 'love':
        return {
          bgClass: "bg-gradient-to-br from-rose-950 via-red-950 to-pink-950",
          borderClass: "border-rose-500/50 dark:border-rose-400/40",
          glowClass: "group-hover:shadow-[0_0_22px_rgba(244,63,94,0.65)]",
          innerPattern: (
            <div className="w-full h-full rounded-lg border border-rose-500/30 flex flex-col items-center justify-center p-3">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full border-2 border-rose-500/40 flex items-center justify-center relative animate-pulse">
                <div className="w-6 h-6 sm:w-10 sm:h-10 rotate-45 border border-rose-500/50 flex items-center justify-center">
                  <span className="text-xl sm:text-2xl text-rose-400">♥</span>
                </div>
              </div>
              <div className="text-[7px] sm:text-[9px] tracking-widest text-rose-400/60 uppercase font-serif mt-3">AMOUR</div>
            </div>
          )
        };
      case 'career':
        return {
          bgClass: "bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950",
          borderClass: "border-emerald-500/50 dark:border-emerald-400/40",
          glowClass: "group-hover:shadow-[0_0_22px_rgba(16,185,129,0.65)]",
          innerPattern: (
            <div className="w-full h-full rounded-lg border border-emerald-500/30 flex flex-col items-center justify-center p-3">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full border-2 border-emerald-500/40 flex items-center justify-center relative">
                <div className="w-5 h-5 sm:w-8 sm:h-8 rotate-45 border border-amber-500/50 bg-amber-500/10 flex items-center justify-center">
                  <span className="text-sm sm:text-lg text-amber-400">❖</span>
                </div>
              </div>
              <div className="text-[7px] sm:text-[9px] tracking-widest text-emerald-400/60 uppercase font-serif mt-3">PROSPERITY</div>
            </div>
          )
        };
      case 'yesno':
        return {
          bgClass: "bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950",
          borderClass: "border-indigo-500/50 dark:border-indigo-400/40",
          glowClass: "group-hover:shadow-[0_0_22px_rgba(99,102,241,0.65)]",
          innerPattern: (
            <div className="w-full h-full rounded-lg border border-indigo-500/30 flex flex-col items-center justify-center p-3">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full border-2 border-indigo-500/40 flex items-center justify-center relative">
                <div className="w-6 h-6 sm:w-10 sm:h-10 rounded-full border border-indigo-400/40 flex items-center justify-center bg-indigo-500/5">
                  <span className="text-base sm:text-xl text-indigo-300">☯</span>
                </div>
              </div>
              <div className="text-[7px] sm:text-[9px] tracking-widest text-indigo-400/60 uppercase font-serif mt-3">DESTINY</div>
            </div>
          )
        };
      default:
        return {
          bgClass: "bg-gradient-to-br from-zinc-900 via-stone-900 to-zinc-950 dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50",
          borderClass: "border-amber-500/30 dark:border-amber-400/20",
          glowClass: "group-hover:shadow-[0_0_22px_rgba(245,158,11,0.65)]",
          innerPattern: (
            <div className="w-full h-full border border-zinc-700/50 dark:border-zinc-300/50 rounded-lg flex flex-col items-center justify-center p-3 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PHBhdGggZD0ibTEwIDAgMTAgMTAtMTAgMTAgTDEwIDBaIiBmaWxsPSJyZ2JhKDEyOCwxMjgsMTI4LDAuMDUpIiz4PC9zdmc+')]">
              <div className="w-10 h-10 sm:w-16 sm:h-16 rounded-full border border-amber-500/40 flex items-center justify-center">
                <div className="w-4 h-4 sm:w-7 sm:h-7 rotate-45 border border-amber-500/30 flex items-center justify-center">
                  <span className="text-xs sm:text-base text-amber-500">✦</span>
                </div>
              </div>
              <div className="text-[7px] sm:text-[9px] tracking-widest text-amber-500/60 uppercase font-serif mt-3">ARCANA</div>
            </div>
          )
        };
    }
  };

  const cover = getCoverStyles();

  return (
    <div className={`flex flex-col items-center ${className || ''}`} style={style}>
      {label && <p className="text-[10px] sm:text-xs uppercase tracking-widest text-zinc-500 mb-2 sm:mb-3 font-sans font-medium">{label}</p>}
      
      <motion.div 
        layoutId={layoutId}
        className="relative w-16 h-28 sm:w-32 sm:h-56 lg:w-40 lg:h-64 cursor-pointer perspective-1000 group select-none"
        onClick={onClick}
        style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}
      >
        <motion.div
          className="w-full h-full relative preserve-3d will-change-transform"
          style={{ transformStyle: "preserve-3d", WebkitTransformStyle: "preserve-3d" }}
          initial={initial !== undefined ? initial : { rotateY: isFlipped ? 180 : 0 }}
          animate={animate || { rotateY: isFlipped ? 180 : 0 }}
          whileHover={whileHover}
          whileTap={whileTap}
          transition={transition || { duration: 0.8, type: "spring", stiffness: 260, damping: 20 }}
        >
          {/* Card Back (Cover Design) */}
          <div 
            className={`absolute inset-0 backface-hidden rounded-xl border p-1.5 sm:p-2 transition-all duration-300 shadow-xl ${cover.bgClass} ${cover.borderClass} ${cover.glowClass}`}
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          >
            {cover.innerPattern}
          </div>

          {/* Card Front */}
          <div 
            className="absolute inset-0 backface-hidden bg-zinc-50 dark:bg-zinc-900 rounded-xl border-2 border-zinc-300 dark:border-zinc-700 shadow-xl flex flex-col overflow-hidden group-hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] group-hover:border-amber-500/50 transition-all duration-300"
            style={{ 
              transform: "rotateY(180deg)", 
              backfaceVisibility: 'hidden', 
              WebkitBackfaceVisibility: 'hidden' 
            }}
          >
            <motion.div 
              className="flex-1 m-1 sm:m-2 border border-zinc-200 dark:border-zinc-800 rounded-lg flex flex-col items-center justify-center relative bg-white dark:bg-zinc-950"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: isFlipped ? 1 : 0, scale: isFlipped ? 1 : 0.95 }}
              transition={{ delay: isFlipped ? 0.3 : 0, duration: 0.5, ease: "easeOut" }}
            >
              {/* Decorative Stars */}
              <div className="absolute top-1 left-1 sm:top-2 sm:left-2 text-[8px] sm:text-xs text-amber-500/40">✦</div>
              <div className="absolute top-1 right-1 sm:top-2 sm:right-2 text-[8px] sm:text-xs text-amber-500/40">✦</div>

              <span className="font-serif text-2xl sm:text-5xl lg:text-6xl text-zinc-300/40 dark:text-zinc-700/30 absolute font-bold">
                {card ? card.imagePlaceholder : ''}
              </span>

              <div className="w-8 h-8 sm:w-20 sm:h-20 rounded-full border border-zinc-100 dark:border-zinc-800 flex items-center justify-center mb-4 sm:mb-6">
                <span className="font-serif text-xl sm:text-4xl text-amber-500 dark:text-amber-400 font-bold">
                  {card ? card.imagePlaceholder : ''}
                </span>
              </div>

              <div className="mt-auto mb-2 sm:mb-4 text-center z-10 px-1 sm:px-2 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-sm w-full py-2 border-t border-zinc-100 dark:border-zinc-800">
                <p className="font-serif font-semibold text-[9px] sm:text-[11px] lg:text-xs leading-tight text-zinc-800 dark:text-zinc-200 tracking-wide uppercase">
                  {card ? card.name[language] : ''}
                </p>
                <p className="text-[7px] sm:text-[9px] text-amber-600 dark:text-amber-400 font-sans tracking-widest uppercase font-medium mt-1">
                  {language === 'en' ? 'Click for Meaning' : 'ဖတ်ရှုရန် နှိပ်ပါ'}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
