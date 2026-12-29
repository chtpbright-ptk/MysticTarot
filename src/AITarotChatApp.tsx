import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Languages, 
  Sun, 
  Moon, 
  Sparkles, 
  Send, 
  Bot, 
  RotateCcw, 
  Copy,
  Compass,
  Zap,
  Eye,
  Check,
  Globe2,
  Palette
} from 'lucide-react';
import { Language, translations } from './translations';
import { toast } from './utils/toast';
import { generateLocalTarotChatResponse, AIPersona } from './utils/localTarotChatEngine';

interface AITarotChatAppProps {
  language: Language;
  toggleLanguage: () => void;
  isDark: boolean;
  toggleTheme: () => void;
  onBack: () => void;
  onOpenThemeModal?: () => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  translatedContent?: string;
  bilingual?: { en: string; my: string };
  isShowingTranslation?: boolean;
  cards?: Array<{ name: string; symbol: string; meaning: string }>;
  timestamp: string;
  hasTyped?: boolean;
}

function TypewriterText({
  fullText,
  isTyping,
  onComplete,
  onProgress,
  speed = 16
}: {
  fullText: string;
  isTyping: boolean;
  onComplete?: () => void;
  onProgress?: () => void;
  speed?: number;
}) {
  const [displayedLength, setDisplayedLength] = useState(isTyping ? 0 : fullText.length);

  useEffect(() => {
    if (!isTyping) {
      setDisplayedLength(fullText.length);
      return;
    }

    setDisplayedLength(0);
    let currentIndex = 0;
    const totalLength = fullText.length;
    // Adapt step size based on text length so long readings finish smoothly within 2-3s
    const step = totalLength > 400 ? 3 : totalLength > 180 ? 2 : 1;
    const intervalMs = Math.max(12, speed);

    const interval = setInterval(() => {
      currentIndex += step;
      if (currentIndex >= totalLength) {
        currentIndex = totalLength;
        setDisplayedLength(totalLength);
        clearInterval(interval);
        onComplete?.();
      } else {
        setDisplayedLength(currentIndex);
        onProgress?.();
      }
    }, intervalMs);

    return () => clearInterval(interval);
  }, [fullText, isTyping]);

  const visibleText = fullText.slice(0, displayedLength);
  const stillTyping = isTyping && displayedLength < fullText.length;

  return (
    <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap select-text">
      <span>{visibleText}</span>
      {stillTyping && (
        <motion.span
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block w-1.5 h-3.5 ml-1 align-middle rounded-sm"
          style={{ backgroundColor: 'var(--theme-primary, #007AFF)' }}
        />
      )}
    </div>
  );
}

export function AITarotChatApp({
  language,
  toggleLanguage,
  isDark,
  toggleTheme,
  onBack,
  onOpenThemeModal
}: AITarotChatAppProps) {
  const isMy = language === 'my';
  const t = translations[language];

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('tarot_chat_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn("Failed to load tarot chat history:", e);
    }
    const welcomeEn = 'Welcome! I am your AI Tarot Reader. Ask me any question regarding your life, love, career, or timing (e.g. "When will I get a lover?"), and I will channel the cards to deliver situational clarity, practical advice, and estimated timelines for you.';
    const welcomeMy = 'မင်္ဂလာပါ! ကျွန်ုပ်သည် AI တားရော့ ဟောပြောသူ ဖြစ်ပါသည်။ သင့်ဘဝ၊ အချစ်ရေး၊ အလုပ်အကိုင်၊ "ဘယ်တော့ရည်းစားရမှာလဲ" သို့မဟုတ် အချိန်ကာလ ခန့်မှန်းချက်များအတွက် မည်သည့်မေးခွန်းမဆို မေးမြန်းနိုင်ပါသည်။ ကျွန်ုပ်သည် သင့်အတွက် တားရော့ကတ်များ ရွေးချယ်၍ လက်တွေ့ကျသော အခြေအနေ၊ အကြံပြုချက်နှင့် ခန့်မှန်းအချိန်ကာလများ တွက်ချက်ပေးပါမည်။';

    return [
      {
        id: 'welcome-msg',
        role: 'assistant',
        content: isMy ? welcomeMy : welcomeEn,
        translatedContent: isMy ? welcomeEn : welcomeMy,
        bilingual: {
          en: welcomeEn,
          my: welcomeMy
        },
        isShowingTranslation: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingSecondsLeft, setLoadingSecondsLeft] = useState(3);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [currentlyTypingId, setCurrentlyTypingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Persistent Drawn Cards state from localStorage
  const [drawnCardsContext, setDrawnCardsContext] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('tarot_selected_cards');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return [];
  });

  // Re-check localStorage when component mounts or updates
  useEffect(() => {
    try {
      const saved = localStorage.getItem('tarot_selected_cards');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setDrawnCardsContext(parsed);
        }
      }
    } catch (e) {}
  }, []);

  // AI Persona state
  const [persona, setPersona] = useState<AIPersona>(() => {
    try {
      const saved = localStorage.getItem('tarot_chat_persona');
      if (saved === 'truth' || saved === 'seer' || saved === 'guide') return saved;
    } catch (e) {}
    return 'guide';
  });

  useEffect(() => {
    try {
      localStorage.setItem('tarot_chat_persona', persona);
    } catch (e) {}
  }, [persona]);

  // Context-Aware Suggestion Chips with "ဘယ်တော့ရည်းစားရမှာလဲ?" and "အလုပ်အကိုင်အခြေအနေ" strictly FIRST
  const suggestionChips = useMemo(() => {
    if (isMy) {
      const primaryChips = [
        "ဘယ်တော့ရည်းစားရမှာလဲ?",
        "အလုပ်အကိုင်အခြေအနေ",
        "ယနေ့အတွက် အထွေထွေ လမ်းညွှန်ချက်။",
        "ငွေကြေးဥစ္စာ စွမ်းအင် မည်သို့ရှိသနည်း။",
        "ယခု ဆုံးဖြတ်ချက်ကို ချသင့်ပါသလား။"
      ];

      // If user has drawn cards, insert card-specific questions after top 2 quick-asks
      if (drawnCardsContext && drawnCardsContext.length > 0) {
        const card1 = drawnCardsContext[0];
        const name1 = typeof card1?.name === 'object' ? (card1.name.my || card1.name.en) : String(card1?.name || '');
        if (name1) {
          primaryChips.splice(2, 0, `${name1} ကတ်က ကျွန်ုပ်အတွက် ဘာကို ညွှန်ပြသနည်း။`);
        }
      }
      return primaryChips;
    } else {
      const primaryChips = [
        "When will I get a lover?",
        "Career & work situation",
        "What general guidance do the cards have?",
        "How are my finances & wealth energy?",
        "Should I make this decision now?"
      ];

      if (drawnCardsContext && drawnCardsContext.length > 0) {
        const card1 = drawnCardsContext[0];
        const name1 = typeof card1?.name === 'object' ? (card1.name.en || card1.name.my) : String(card1?.name || '');
        if (name1) {
          primaryChips.splice(2, 0, `What does ${name1} mean for my situation?`);
        }
      }
      return primaryChips;
    }
  }, [drawnCardsContext, isMy]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Save conversation history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tarot_chat_history', JSON.stringify(messages));
    } catch (e) {
      console.warn("Failed to save chat history:", e);
    }
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessageWithPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isLoading) return;

    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(20);
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);
    setLoadingSecondsLeft(3);

    const countdownInterval = setInterval(() => {
      setLoadingSecondsLeft(prev => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    try {
      // 3-second thoughtful animation for deep thinking simulation
      await new Promise(resolve => setTimeout(resolve, 3000));

      let savedCards = undefined;
      const savedCardsJson = localStorage.getItem('tarot_selected_cards');
      if (savedCardsJson) {
        try {
          savedCards = JSON.parse(savedCardsJson);
        } catch (e) {}
      }

      // Generate intelligent offline local response based directly on the user's specific query and drawn cards
      const result = generateLocalTarotChatResponse(trimmed, language, persona, savedCards);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.text,
        translatedContent: result.translatedText,
        bilingual: result.bilingual,
        isShowingTranslation: false,
        cards: result.cards,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        hasTyped: false
      };

      setCurrentlyTypingId(assistantMsg.id);
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      toast.error(isMy ? 'မက်ဆေ့ခ်ျ ပို့ဆောင်ရာတွင် အမှားတစ်ခု ဖြစ်ပေါ်ခဲ့ပါသည်။' : 'Failed to generate response.');
    } finally {
      clearInterval(countdownInterval);
      setIsLoading(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessageWithPrompt(inputMessage);
  };

  const handleToggleTranslation = (msgId: string) => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(15);
    }
    // Instantly complete typing if translating
    if (currentlyTypingId === msgId) {
      setCurrentlyTypingId(null);
    }
    setMessages(prev => prev.map(msg => {
      if (msg.id === msgId) {
        return {
          ...msg,
          hasTyped: true,
          isShowingTranslation: !msg.isShowingTranslation
        };
      }
      return msg;
    }));
  };

  const handleClearChat = () => {
    const welcomeEn = 'Welcome! I am your AI Tarot Reader. Ask me any question regarding your life, love, career, or timing, and I will channel the cards to provide answers.';
    const welcomeMy = 'မင်္ဂလာပါ! ကျွန်ုပ်သည် AI တားရော့ ဟောပြောသူ ဖြစ်ပါသည်။ သင့်ဘဝ၊ အချစ်ရေး၊ အလုပ်အကိုင်၊ "ဘယ်တော့ရည်းစားရမှာလဲ" သို့မဟုတ် အချိန်ကာလ ခန့်မှန်းချက်များအတွက် မည်သည့်မေးခွန်းမဆို မေးမြန်းနိုင်ပါသည်။';

    const initialWelcome: ChatMessage = {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      content: isMy ? welcomeMy : welcomeEn,
      translatedContent: isMy ? welcomeEn : welcomeMy,
      bilingual: {
        en: welcomeEn,
        my: welcomeMy
      },
      isShowingTranslation: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([initialWelcome]);
    try {
      localStorage.setItem('tarot_chat_history', JSON.stringify([initialWelcome]));
    } catch (e) {}
    toast.success(isMy ? 'စကားပြောမှတ်တမ်းကို ရှင်းလင်းပြီးပါပြီ။' : 'Chat history cleared.');
  };

  const copyMessage = (msg: ChatMessage) => {
    const textToCopy = msg.isShowingTranslation && msg.translatedContent 
      ? msg.translatedContent 
      : msg.content;

    navigator.clipboard.writeText(textToCopy);
    setCopiedMsgId(msg.id);
    setTimeout(() => setCopiedMsgId(null), 2000);
    toast.success(isMy ? 'ကူးယူလိုက်ပါပြီ။' : 'Copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 flex flex-col font-sans bg-[#FAFAFA] dark:bg-[#000000] overflow-hidden select-none">
      
      {/* iOS Top Bar */}
      <header className="flex-none pt-safe ios-glass z-30">
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 max-w-3xl mx-auto w-full">
          <div className="flex items-center gap-2.5">
            <button
              onClick={onBack}
              style={{ color: 'var(--theme-primary)' }}
              className="flex items-center gap-1 hover:opacity-75 active:scale-95 transition-all text-sm sm:text-base font-medium py-1 px-1 -ml-2 cursor-pointer"
            >
              <ChevronLeft size={22} className="stroke-[2.5]" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#AF52DE]/15 text-[#AF52DE] flex items-center justify-center border border-purple-500/20 shadow-sm">
                <Bot size={18} />
              </div>
              <div>
                <h1 className="font-semibold text-sm sm:text-base tracking-tight text-zinc-900 dark:text-zinc-50">{t.aiChatTitle}</h1>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {onOpenThemeModal && (
              <button 
                onClick={onOpenThemeModal}
                className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
                title={t.themeSettings}
              >
                <Palette size={15} />
              </button>
            )}
            <button
              onClick={handleClearChat}
              title={isMy ? 'စကားပြောမှတ်တမ်းရှင်းမည်' : 'Clear Chat'}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-600 dark:text-zinc-400 cursor-pointer"
            >
              <RotateCcw size={15} />
            </button>
            <button 
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all flex items-center gap-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              <Languages size={13} />
              <span className="uppercase">{language}</span>
            </button>
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 hover:bg-zinc-300 dark:hover:bg-zinc-700 active:scale-95 transition-all text-zinc-700 dark:text-zinc-300 cursor-pointer"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>

        {/* iOS Segmented Persona Controls */}
        <div className="px-4 pb-2.5 pt-1 border-t border-black/[0.04] dark:border-white/[0.06]">
          <div className="max-w-md mx-auto flex items-center justify-center p-1 bg-zinc-200/70 dark:bg-zinc-800/70 rounded-full">
            <button
              onClick={() => setPersona('guide')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                persona === 'guide'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Compass size={13} />
              <span>{isMy ? 'လမ်းညွှန်ဆရာ' : 'Empathetic Guide'}</span>
            </button>

            <button
              onClick={() => setPersona('truth')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                persona === 'truth'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Zap size={13} />
              <span>{isMy ? 'အမှန်တရား' : 'Truth-Teller'}</span>
            </button>

            <button
              onClick={() => setPersona('seer')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                persona === 'seer'
                  ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              <Eye size={13} />
              <span>{isMy ? 'နက္ခတ်ဆရာ' : 'Mystic Seer'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 max-w-3xl mx-auto w-full space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isShowingAlt = !!msg.isShowingTranslation;
            const currentDisplayText = isShowingAlt && msg.translatedContent 
              ? msg.translatedContent 
              : msg.content;

            return (
              <motion.div
                key={msg.id}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[88%] sm:max-w-[80%] flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-4 sm:p-5 rounded-[22px] transition-all ${
                      msg.role === 'user'
                        ? 'text-white rounded-br-sm shadow-sm'
                        : 'ios-card text-zinc-800 dark:text-zinc-200 rounded-bl-sm border border-black/[0.06] dark:border-white/[0.08]'
                    }`}
                    style={
                      msg.role === 'user'
                        ? { backgroundColor: 'var(--theme-primary)', color: '#ffffff' }
                        : undefined
                    }
                  >
                    {/* Drawn Cards Preview */}
                    {msg.cards && msg.cards.length > 0 && (
                      <div className="mb-3.5 pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08]">
                        <p 
                          className="text-[10px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1"
                          style={{ color: 'var(--theme-primary)' }}
                        >
                          <Sparkles size={12} />
                          <span>{t.aiChatCardLabel}</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {msg.cards.map((c, idx) => (
                            <div 
                              key={idx} 
                              className="flex items-center gap-2 p-2 rounded-[14px] text-xs font-medium border"
                              style={{
                                backgroundColor: 'var(--theme-subtle-bg)',
                                borderColor: 'var(--theme-border)',
                                color: 'var(--theme-primary)'
                              }}
                            >
                              <span className="text-lg">{c.symbol}</span>
                              <span className="font-semibold text-xs">{c.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Translation Status Badge if currently translated */}
                    {msg.role === 'assistant' && isShowingAlt && (
                      <div 
                        className="mb-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-medium"
                        style={{
                          backgroundColor: 'var(--theme-subtle-bg)',
                          borderColor: 'var(--theme-border)',
                          color: 'var(--theme-primary)'
                        }}
                      >
                        <Globe2 size={11} />
                        <span>{isMy ? 'အင်္ဂလိပ်ဘာသာသို့ ပြောင်းထားသည်' : 'Translated to Myanmar'}</span>
                      </div>
                    )}

                    {/* Main Message Content */}
                    {msg.role === 'assistant' && currentlyTypingId === msg.id && !msg.hasTyped ? (
                      <TypewriterText
                        fullText={currentDisplayText}
                        isTyping={true}
                        onProgress={() => {
                          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        onComplete={() => {
                          setCurrentlyTypingId(null);
                          setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, hasTyped: true } : m));
                        }}
                      />
                    ) : (
                      <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap select-text">
                        {currentDisplayText}
                      </div>
                    )}
                  </div>

                  {/* Footer actions: Translate button, timestamp & copy */}
                  <div className="flex items-center gap-2.5 mt-1.5 px-1.5 text-[11px] text-zinc-400">
                    <span>{msg.timestamp}</span>

                    {msg.role === 'assistant' && msg.translatedContent && (
                      <button
                        onClick={() => handleToggleTranslation(msg.id)}
                        style={{ color: 'var(--theme-primary)' }}
                        className="flex items-center gap-1 text-[11px] font-medium hover:underline active:scale-95 transition-all cursor-pointer"
                        title="Toggle Translation"
                      >
                        <Languages size={12} />
                        <span>
                          {isShowingAlt 
                            ? (isMy ? 'မူရင်း မြန်မာ' : 'Show Original') 
                            : (isMy ? 'English ဘာသာသို့' : 'Translate to မြန်မာ')}
                        </span>
                      </button>
                    )}

                    {msg.role === 'assistant' && (
                      <button 
                        onClick={() => copyMessage(msg)}
                        className="hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer flex items-center gap-1"
                        title="Copy text"
                      >
                        {copiedMsgId === msg.id ? <Check size={12} className="text-emerald-500" /> : <Copy size={11} />}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* 3s Loading Thinking Indicator */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex justify-start"
          >
            <div className="p-4 rounded-[22px] ios-card rounded-bl-sm flex items-center gap-3">
              <div 
                className="w-4 h-4 border-2 rounded-full animate-spin" 
                style={{
                  borderColor: 'var(--theme-border)',
                  borderTopColor: 'var(--theme-primary)'
                }}
              />
              <p 
                className="text-xs font-medium"
                style={{ color: 'var(--theme-primary)' }}
              >
                {isMy 
                  ? `နက်နဲစွာ သုံးသပ်တွေးခေါ်၍ ကတ်များ ရွေးချယ်နေပါသည် (${loadingSecondsLeft}s)...` 
                  : `Deep cosmic thinking & channeling insights (${loadingSecondsLeft}s)...`
                }
              </p>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Chips Bar */}
      <div className="flex-none px-4 py-2 border-t border-black/[0.04] dark:border-white/[0.06] overflow-x-auto scrollbar-hide">
        <div className="max-w-3xl mx-auto flex gap-1.5 min-w-max">
          {suggestionChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSendMessageWithPrompt(chip)}
              disabled={isLoading}
              style={
                i < 2 
                  ? {
                      backgroundColor: 'var(--theme-subtle-bg)',
                      borderColor: 'var(--theme-border)',
                      color: 'var(--theme-primary)'
                    }
                  : undefined
              }
              className={`px-3.5 py-1.5 rounded-full border text-xs font-medium active:scale-95 transition-all shadow-sm disabled:opacity-50 cursor-pointer ${
                i >= 2 
                  ? 'bg-white dark:bg-zinc-800 border-black/[0.06] dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                  : 'font-semibold'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* iOS Bottom Input Bar */}
      <div className="flex-none ios-glass-nav pb-safe p-3">
        <form onSubmit={handleSendMessage} className="max-w-3xl mx-auto flex items-center gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={t.aiChatPlaceholder}
            disabled={isLoading}
            className="flex-1 px-4 py-2.5 rounded-full bg-zinc-200/70 dark:bg-zinc-800/80 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all border border-transparent disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            style={{ backgroundColor: 'var(--theme-primary)' }}
            className="p-2.5 rounded-full text-white disabled:opacity-40 hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center cursor-pointer"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
