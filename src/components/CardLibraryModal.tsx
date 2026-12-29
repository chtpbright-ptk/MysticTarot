import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, BookOpen, Search } from 'lucide-react';
import { MAJOR_ARCANA, MINOR_ARCANA, TarotCardData } from '../data/tarot';
import { translations, Language } from '../translations';

interface CardLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export function CardLibraryModal({ isOpen, onClose, language }: CardLibraryModalProps) {
  const t = translations[language];
  const [activeTab, setActiveTab] = useState<'major' | 'minor'>('major');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDetailCard, setSelectedDetailCard] = useState<TarotCardData | null>(null);

  const filteredCards = useMemo(() => {
    const list = activeTab === 'major' ? (MAJOR_ARCANA || []) : (MINOR_ARCANA || []);
    if (!searchQuery.trim()) return list;
    
    const query = searchQuery.toLowerCase();
    return list.filter(card => 
      (card?.name?.[language] || '').toLowerCase().includes(query) ||
      (card?.meaning?.[language] || '').toLowerCase().includes(query)
    );
  }, [activeTab, searchQuery, language]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
            onClick={onClose}
          >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-zinc-200 dark:border-zinc-800"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-100 dark:border-zinc-800 flex-none">
              <div className="flex items-center gap-2">
                <BookOpen className="text-amber-500" size={24} />
                <h2 className="text-xl sm:text-2xl font-serif font-semibold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">
                  {t.libraryTitle}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500"
              >
                <X size={24} />
              </button>
            </div>

            {/* Custom Interactive Tabs & Search */}
            <div className="flex flex-col sm:flex-row px-6 pt-4 pb-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/20 flex-none gap-4 items-center">
              <div className="flex gap-2 w-full sm:w-auto">
                <button
                  onClick={() => { setActiveTab('major'); setSearchQuery(''); }}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === 'major'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30'
                      : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                  }`}
                >
                  {language === 'en' ? 'Major Arcana' : 'မေဂျာကဒ်'}
                </button>
                <button
                  onClick={() => { setActiveTab('minor'); setSearchQuery(''); }}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeTab === 'minor'
                      ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30'
                      : 'bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                  }`}
                >
                  {language === 'en' ? 'Minor Arcana' : 'မိုင်နာကဒ်'}
                </button>
              </div>
              <div className="relative flex-1 w-full max-w-none sm:max-w-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-zinc-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'en' ? 'Search cards...' : 'ရှာဖွေရန်...'}
                  className="block w-full pl-10 pr-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-full leading-5 bg-white dark:bg-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 sm:text-sm transition-colors text-zinc-900 dark:text-zinc-100"
                />
              </div>
            </div>
            
            {/* Cards Grid */}
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
              {filteredCards.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-zinc-500 py-12">
                  <Search className="w-12 h-12 mb-4 opacity-20" />
                  <p className="text-lg font-medium">{language === 'en' ? 'No cards found.' : 'ကတ်များ မတွေ့ပါ။'}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCards.map((card) => (
                    <button 
                      key={card.id}
                      onClick={() => setSelectedDetailCard(card)}
                      className="group flex flex-col items-center bg-zinc-50 dark:bg-zinc-950/50 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 hover:border-amber-500/30 transition-all text-center focus:outline-none focus:ring-2 focus:ring-amber-500/50 active:scale-[0.98]"
                    >
                      <div className="w-24 h-40 border-2 border-zinc-300 dark:border-zinc-700 rounded-xl flex items-center justify-center bg-white dark:bg-zinc-950 mb-4 shadow-md relative overflow-hidden group-hover:border-amber-500 group-hover:shadow-[0_0_15px_rgba(245,158,11,0.2)] transition-all">
                        <span className="font-serif text-5xl text-zinc-300 dark:text-zinc-700 absolute group-hover:scale-110 group-hover:text-amber-500/20 transition-all">
                          {card.imagePlaceholder}
                        </span>
                      </div>
                      <h3 className="font-serif font-semibold text-lg mb-1 text-zinc-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors">
                        {card.name[language]}
                      </h3>
                      <p className="text-[11px] font-sans text-amber-600 dark:text-amber-400 font-medium tracking-wider uppercase mb-2">
                        {activeTab === 'major' 
                          ? (language === 'en' ? `Major • Key ${card.id}` : `မေဂျာ • နံပါတ် ${card.id}`)
                          : (language === 'en' ? `Minor • Suit ${card.id[0].toUpperCase()}` : `မိုင်နာ • အုပ်စု ${card.id[0].toUpperCase()}`)
                        }
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 px-2 text-center italic">
                        {card.meaning[language]}
                      </p>
                      <span className="mt-2 text-[10px] text-amber-600 dark:text-amber-400 font-sans tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        {language === 'en' ? 'Click to Read' : 'ဖတ်ရှုရန် နှိပ်ပါ'}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* Detail Popup Overlay */}
      <AnimatePresence>
        {selectedDetailCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
            onClick={() => setSelectedDetailCard(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-amber-500/20 shadow-2xl relative text-center"
            >
              <button
                onClick={() => setSelectedDetailCard(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500"
              >
                <X size={20} />
              </button>

              <div className="w-28 h-48 border-2 border-amber-500/50 rounded-2xl mx-auto flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 mb-6 shadow-xl relative overflow-hidden">
                <span className="font-serif text-6xl text-amber-500/20 absolute">
                  {selectedDetailCard.imagePlaceholder}
                </span>
                <span className="font-serif text-3xl text-amber-600 dark:text-amber-400 font-bold">
                  {selectedDetailCard.imagePlaceholder}
                </span>
              </div>

              <h3 className="font-serif font-bold text-2xl text-zinc-900 dark:text-zinc-100 mb-2">
                {selectedDetailCard.name[language]}
              </h3>
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider mb-6">
                <Sparkles size={12} />
                {activeTab === 'major' 
                  ? (language === 'en' ? 'Major Arcana' : 'မေဂျာကဒ်')
                  : (language === 'en' ? 'Minor Arcana' : 'မိုင်နာကဒ်')
                }
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-950/40 p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 text-left">
                <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-2">
                  {language === 'en' ? 'Mystical Meaning' : 'နက်နဲသောအဓိပ္ပာယ်'}
                </h4>
                <p className="text-zinc-700 dark:text-zinc-300 font-serif leading-relaxed text-base">
                  {selectedDetailCard.meaning[language]}
                </p>
              </div>

              <button
                onClick={() => setSelectedDetailCard(null)}
                className="mt-6 w-full py-3 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 rounded-full font-medium transition-colors shadow-lg"
              >
                {language === 'en' ? 'Close definition' : 'ဖတ်ပြီးပါပြီ'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
