import { FULL_DECK, TarotCardData } from '../data/tarot';
import { Language } from '../translations';

export type AIPersona = 'guide' | 'truth' | 'seer';

export interface ChatResponseResult {
  text: string;
  translatedText: string;
  bilingual: {
    en: string;
    my: string;
  };
  cards: Array<{ name: string; symbol: string; meaning: string }>;
}

// Helper to determine if the user is explicitly inquiring about their previously drawn cards
function isAskingAboutDrawnCards(query: string, persistentCards?: any[]): boolean {
  if (!persistentCards || persistentCards.length === 0) return false;
  const q = query.toLowerCase();

  const cardKeywords = [
    'my card', 'drawn card', 'my reading', 'previous card', 'recent spread', 'what does this card mean',
    'explain this card', 'connect', 'combination', 'cards mean', 'cards indicate',
    'ဆွဲထားသော', 'ကျွန်ုပ်၏ကတ်', 'ကတ်များ', 'ဟောစာတမ်းမှ', 'ကတ်၏အဓိပ္ပာယ်', 'ဆက်စပ်မှု'
  ];

  if (cardKeywords.some(kw => q.includes(kw))) return true;

  // Check if query contains any of the persistent card names
  for (const card of persistentCards) {
    const enName = (typeof card.name === 'object' ? card.name.en : String(card.name || '')).toLowerCase();
    const myName = (typeof card.name === 'object' ? card.name.my : String(card.name || '')).toLowerCase();
    if ((enName && q.includes(enName)) || (myName && q.includes(myName))) {
      return true;
    }
  }

  return false;
}

// Generate dynamic query-seeded cards from the deck so every distinct question gets fresh, varied cards
function getDynamicCardsForQuery(query: string, count: number = 2): TarotCardData[] {
  let hash = 0;
  for (let i = 0; i < query.length; i++) {
    hash = (hash << 5) - hash + query.charCodeAt(i) + (i * 17);
    hash |= 0;
  }
  const positiveHash = Math.abs(hash) + Date.now();
  
  // Shuffle copy of deck using seed + randomness for healthy diversity
  const deckCopy = [...FULL_DECK];
  for (let i = deckCopy.length - 1; i > 0; i--) {
    const j = Math.floor((Math.abs(Math.sin(positiveHash + i)) * 10000) % (i + 1));
    [deckCopy[i], deckCopy[j]] = [deckCopy[j], deckCopy[i]];
  }

  return deckCopy.slice(0, count);
}

// Classify question topic
type QuestionCategory = 'love' | 'career' | 'timing' | 'decision' | 'spiritual' | 'general';

function classifyQuestion(query: string): QuestionCategory {
  const q = query.toLowerCase();
  
  if (q.includes('ရည်းစား') || q.includes('ချစ်သူ') || q.includes('အချစ်') || q.includes('သံယောဇဉ်') || 
      q.includes('love') || q.includes('crush') || q.includes('partner') || q.includes('relationship') || 
      q.includes('marriage') || q.includes('marry') || q.includes('ex') || q.includes('heart') ||
      q.includes('ဘယ်တော့ရည်းစားရမှာလဲ')) {
    return 'love';
  }

  if (q.includes('အလုပ်') || q.includes('အလုပ်အကိုင်') || q.includes('အလုပ်အကိုင်အခြေအနေ') || q.includes('ရာထူး') || 
      q.includes('စီးပွား') || q.includes('ငွေ') || q.includes('ဝင်ငွေ') || q.includes('လုပ်ငန်း') || q.includes('စာမေးပွဲ') ||
      q.includes('job') || q.includes('career') || q.includes('work') || q.includes('money') || 
      q.includes('finance') || q.includes('wealth') || q.includes('promotion') || q.includes('interview') || 
      q.includes('business') || q.includes('exam')) {
    return 'career';
  }

  if (q.includes('ဘယ်တော့') || q.includes('ဘယ်အချိန်') || q.includes('ဘယ်လောက်ကြာ') || 
      q.includes('when') || q.includes('timing') || q.includes('timeline') || q.includes('how long') || q.includes('soon')) {
    return 'timing';
  }

  if (q.includes('ဆုံးဖြတ်') || q.includes('သင့်သလား') || q.includes('ရွေးချယ်') || 
      q.includes('should i') || q.includes('decision') || q.includes('choose') || q.includes('choice') || q.includes('yes or no')) {
    return 'decision';
  }

  if (q.includes('စိတ်') || q.includes('ငြိမ်းချမ်း') || q.includes('တရား') || q.includes('ဝိညာဉ်') || 
      q.includes('spiritual') || q.includes('soul') || q.includes('peace') || q.includes('meditation') || q.includes('energy')) {
    return 'spiritual';
  }

  return 'general';
}

/**
 * Generate intelligent, granular, bilingual Tarot Chat response with instant EN <-> MY translation
 */
export function generateLocalTarotChatResponse(
  message: string,
  language: Language,
  persona: AIPersona = 'guide',
  persistentCards?: Array<{ name: any; symbol: string; meaning: any; keywords?: any; advice?: any }>
): ChatResponseResult {
  const isMy = language === 'my';
  const query = message.trim();
  const isDrawnCardsQuery = isAskingAboutDrawnCards(query, persistentCards);

  let drawnCardsEn: Array<{ name: string; symbol: string; meaning: string }>;
  let drawnCardsMy: Array<{ name: string; symbol: string; meaning: string }>;

  // If user is specifically querying their drawn spread from TarotApp
  if (isDrawnCardsQuery && persistentCards && persistentCards.length > 0) {
    drawnCardsEn = persistentCards.slice(0, 3).map(c => ({
      name: typeof c.name === 'object' ? (c.name.en || c.name.my || 'Tarot Card') : String(c.name),
      symbol: c.symbol || '🎴',
      meaning: typeof c.meaning === 'object' ? (c.meaning.en || c.meaning.my || '') : String(c.meaning || '')
    }));

    drawnCardsMy = persistentCards.slice(0, 3).map(c => ({
      name: typeof c.name === 'object' ? (c.name.my || c.name.en || 'တားရော့ကတ်') : String(c.name),
      symbol: c.symbol || '🎴',
      meaning: typeof c.meaning === 'object' ? (c.meaning.my || c.meaning.en || '') : String(c.meaning || '')
    }));

    const card1En = drawnCardsEn[0];
    const card2En = drawnCardsEn[1] || drawnCardsEn[0];
    const card3En = drawnCardsEn[2];

    const card1My = drawnCardsMy[0];
    const card2My = drawnCardsMy[1] || drawnCardsMy[0];
    const card3My = drawnCardsMy[2];

    let personaIntroMy = "သင့်ယခင် ဟောစာတမ်းမှ ဆွဲယူထားသော ကတ်များ၏ အသေးစိတ် ဆက်စပ်မှု လမ်းညွှန်ချက် ဖြစ်ပါသည် -";
    if (persona === 'truth') personaIntroMy = "ဆွဲယူထားသော ကတ်များမှ တိုက်ရိုက်ဖော်ပြနေသည့် ပကတိ အမှန်တရားနှင့် စိန်ခေါ်မှုများ -";
    if (persona === 'seer') personaIntroMy = "ဆွဲထားသော ကတ်များ၏ နက်နဲသော စကြာဝဠာ စွမ်းအင် အချိတ်အဆက် လမ်းညွှန်ချက် -";

    let personaIntroEn = "Here is an in-depth breakdown of your drawn tarot cards:";
    if (persona === 'truth') personaIntroEn = "Unfiltered truth and practical implications of your drawn cards:";
    if (persona === 'seer') personaIntroEn = "Cosmic alignment and energetic synergy between your drawn cards:";

    const cardSummaryMy = drawnCardsMy.map((c, idx) => `• ကတ် (${idx + 1}): [${c.symbol} ${c.name}] — ${c.meaning}`).join('\n');
    const cardSummaryEn = drawnCardsEn.map((c, idx) => `• Card ${idx + 1}: [${c.symbol} ${c.name}] — ${c.meaning}`).join('\n');

    const textMy = `${personaIntroMy}

၁။ ရွေးချယ်ထားသော ကတ်များ၏ အဓိပ္ပာယ် ဖွင့်ဆိုချက်:
${cardSummaryMy}

၂။ ကတ်များ၏ အပြန်အလှန် ဆက်စပ်မှုနှင့် သုံးသပ်ချက် (Synergy Analysis):
[${card1My.name}] နှင့် [${card2My.name}]${card3My ? ` နှင့် [${card3My.name}]` : ''} ကတ်တို့သည် သင့်လက်ရှိ အခြေအနေတွင် အသွင်ကူးပြောင်းမှု တစ်ခု ဖြစ်ပေါ်နေကြောင်း ပူးတွဲပြသနေပါသည်။ အဓိက အချက်မှာ မိမိကိုယ်ကို သံသယဝင်နေခြင်းကို ရပ်တန့်ပြီး ကတ်များက ညွှန်ပြသော ပင်ကိုယ်စွမ်းရည်ကို အပြည့်အဝ အသုံးချရန် ဖြစ်ပါသည်။

၃။ လက်တွေ့ ဆောင်ရွက်ရန် အကြံပြုချက်များ (Actionable Advice):
• ဆောင်ရန်: အစီအစဉ်များကို စနစ်တကျ ပြန်လည်ရေးဆွဲပြီး ရဲဝင့်စွာ ရှေ့ဆက်ပါ။
• ရှောင်ရန်: စိုးရိမ်ပူပန်မှုလွန်ကဲခြင်းနှင့် မသေချာသော ကောလာဟလများကို အာရုံစိုက်ခြင်းမှ ရှောင်ကြဉ်ပါ။
• စွမ်းအင် သက်ရောက်မှု: လာမည့် ၃ ပတ်အတွင်း ဤကတ်များ၏ အကျိုးသက်ရောက်မှု အထွတ်အထိပ်သို့ ရောက်ရှိပါလိမ့်မည်။`;

    const textEn = `${personaIntroEn}

1. Granular Meaning of Your Cards:
${cardSummaryEn}

2. Card Synergy & Situational Analysis:
The interplay between [${card1En.name}] and [${card2En.name}]${card3En ? ` alongside [${card3En.name}]` : ''} shows an active energetic shift in your situation. While one card highlights your core foundation, the other illuminates the immediate catalyst for transformation.

3. Practical Recommendations:
• Do: Integrate the wisdom of [${card1En.name}] by grounding your intentions and taking deliberate steps.
• Don't: Hesitate or succumb to self-doubt when the path opens.
• Energy Timeline: The full manifestation of this card combination is expected within the next 2 to 4 weeks.`;

    const chosenCards = isMy ? drawnCardsMy : drawnCardsEn;
    return {
      text: isMy ? textMy : textEn,
      translatedText: isMy ? textEn : textMy,
      bilingual: { en: textEn, my: textMy },
      cards: chosenCards
    };
  }

  // Draw dynamic fresh cards for this specific question
  const rawCards = getDynamicCardsForQuery(query, 2);
  drawnCardsEn = rawCards.map(c => ({
    name: c.name.en,
    symbol: c.imagePlaceholder,
    meaning: c.meaning.en
  }));

  drawnCardsMy = rawCards.map(c => ({
    name: c.name.my,
    symbol: c.imagePlaceholder,
    meaning: c.meaning.my
  }));

  const card1En = drawnCardsEn[0];
  const card2En = drawnCardsEn[1];

  const card1My = drawnCardsMy[0];
  const card2My = drawnCardsMy[1];

  const category = classifyQuestion(query);

  let textMy = '';
  let textEn = '';

  if (category === 'love') {
    let introMy = "သင့်အချစ်ရေးနှင့် နှလုံးသားရေးရာ မေးခွန်းအတွက် ကတ်များ ဖတ်ရှုချက် -";
    if (persona === 'truth') introMy = "အချစ်ရေးအတွက် ပွင့်လင်းလက်တွေ့ကျသော အမှန်တရားနှင့် လမ်းညွှန်ချက် -";
    if (persona === 'seer') introMy = "စကြာဝဠာ ချစ်ခြင်းမေတ္တာ စွမ်းအင် စီးဆင်းမှုအရ ဟောစာတမ်း -";

    let introEn = "Intuitive Love & Relationship Reading for your question:";
    if (persona === 'truth') introEn = "Direct, grounded truth regarding your romantic path:";
    if (persona === 'seer') introEn = "Cosmic heart alignment and energetic forecast:";

    textMy = `${introMy}

၁။ လက်ရှိ အခြေအနေ သုံးသပ်ချက် (Current Situational Dynamics):
သင့်မေးခွန်းအတွက် ကျရောက်သော ကတ်များမှာ [${card1My.symbol} ${card1My.name}] နှင့် [${card2My.symbol} ${card2My.name}] ဖြစ်ပါသည်။ 
[${card1My.name}] က သင့်နှလုံးသားထဲတွင် အပြောင်းအလဲသစ် သို့မဟုတ် နားလည်မှုအသစ်တစ်ခု စတင်ဖြစ်ပေါ်နေကြောင်း ဖော်ပြပြီး၊ [${card2My.name}] က သင့်ဘက်မှ ပွင့်လင်းရိုးသားသော ဆက်ဆံရေးကို တည်ဆောက်ရန် အချက်ပြနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များနှင့် ဆောင်ရန်/ရှောင်ရန်များ (Practical Suggestions):
• ဆောင်ရန်: မိမိကိုယ်ကို တန်ဖိုးထားပါ။ စိတ်ဝင်စားရာ ဝါသနာတူ အသိုင်းအဝိုင်းများတွင် တက်ကြွစွာ ပါဝင်ပြီး သင့်ခံစားချက်ကို သဘာဝကျကျ ဖော်ပြပါ။
• ရှောင်ရန်: အတိတ်က နာကျင်မှုဟောင်းများကို ပြန်လည်နှိုင်းယှဉ်နေခြင်းနှင့် အလွန်အမင်း စိတ်စောခြင်းကို ရှောင်ကြဉ်ပါ။
• စိတ်ထား: "မှန်ကန်သော မေတ္တာသည် အချိန်တန်လျှင် သဘာဝအတိုင်း ရောက်ရှိလာမည်" ဟူသော တည်ငြိမ်မှုဖြင့် ဖြတ်သန်းပါ။

၃။ ခန့်မှန်း အချိန်ကာလ (Estimated Timeline):
လာမည့် ၆ ပတ် မှ ၁၀ ပတ်အတွင်း (သို့မဟုတ် မိမိဘက်မှ လူမှုဆက်ဆံရေး အသစ်များ စတင်ပြုလုပ်ပြီး မကြာမီ) အချစ်ရေးတွင် ထူးခြားသော အခွင့်အလမ်း သို့မဟုတ် ချစ်သူသစ် တွေ့ဆုံနိုင်သည့် အလားအလာ အထူးကောင်းမွန်နေပါသည်။`;

    textEn = `${introEn}

1. Current Situational Dynamics:
The cards drawn for your question are [${card1En.symbol} ${card1En.name}] and [${card2En.symbol} ${card2En.name}].
[${card1En.name}] signifies a blossoming phase of emotional clarity, while [${card2En.name}] encourages authentic vulnerability and open communication in your connections.

2. Practical Suggestions & Actions:
• Do: Practice genuine self-appreciation, nurture your passions, and engage actively with like-minded communities.
• Don't: Project past disappointments onto new potential connections or rush the natural pace of bonding.
• Mindset: Approach love with lighthearted curiosity and confidence in your inherent worth.

3. Estimated Timeline:
Within the next 6 to 10 weeks, a notable romantic breakthrough, encounter with a new partner, or deepening of emotional connection is strongly indicated.`;
  } else if (category === 'career') {
    let introMy = "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် အခွင့်အလမ်းဆိုင်ရာ သုံးသပ်ချက် -";
    if (persona === 'truth') introMy = "လုပ်ငန်းခွင်နှင့် ငွေကြေးအတွက် လက်တွေ့ကျသော တွက်ချက်မှု အဖြေ -";
    if (persona === 'seer') introMy = "ကြယ်တာရာများ၏ အလုပ်အကိုင် စွမ်းအင် လမ်းညွှန်ချက် -";

    let introEn = "Professional & Career Guidance Reading:";
    if (persona === 'truth') introEn = "Pragmatic assessment of your professional trajectory:";
    if (persona === 'seer') introEn = "Energetic forecast for your career and prosperity:";

    textMy = `${introMy}

၁။ အခြေအနေ သုံးသပ်ချက် (Career Situation):
ကျရောက်သော ကတ်များဖြစ်သည့် [${card1My.symbol} ${card1My.name}] နှင့် [${card2My.symbol} ${card2My.name}] အရ သင့်တွင် လုံလောက်သော ကျွမ်းကျင်မှုနှင့် အရည်အချင်းရှိနေပြီး တိုးတက်ရန် အလားအလာကောင်းများ ရရှိနေပြီ ဖြစ်ပါသည်။
[${card1My.name}] သည် သင့်ကြိုးစားမှုများ၏ အခြေခံခိုင်မာမှုကို ပြသပြီး၊ [${card2My.name}] က အခွင့်အရေးသစ်များကို သတ္တိရှိရှိ ဖမ်းဆုပ်ရန် တိုက်တွန်းနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များ (Actionable Steps):
• မိမိ၏ လုပ်ငန်းကျွမ်းကျင်မှုများကို ထပ်မံဖြည့်ဆည်းပါ၊ မိတ်ဆွေ ကွန်ရက်များကို တိုးချဲ့ပါ။
• လုပ်ငန်းခွင်တွင် တာဝန်ယူလိုစိတ် အသစ်များကို ဖော်ထုတ်ပြသပါ။
• စိတ်မရှည်ဘဲ ချက်ချင်းရလဒ်ကို မျှော်လင့်ခြင်းထက် ရေရှည်အကျိုးကို ကြည့်ပါ။

၃။ ခန့်မှန်း အချိန်ကာလ (Estimated Timeline):
လာမည့် ၁ လမှ ၂ လခွဲအတွင်း လုပ်ငန်းခွင် အပြောင်းအလဲ၊ ရာထူးတိုးခြင်း သို့မဟုတ် ငွေကြေးဆိုင်ရာ အခွင့်အလမ်းကောင်းများ ထင်ရှားစွာ ပေါ်ထွက်လာပါလိမ့်မည်။`;

    textEn = `${introEn}

1. Career Situational Analysis:
Your reading channels [${card1En.symbol} ${card1En.name}] and [${card2En.symbol} ${card2En.name}].
[${card1En.name}] confirms your solid skill foundation, while [${card2En.name}] calls for decisive action, strategic initiative, and embracing high-value opportunities.

2. Practical Steps & Strategy:
• Do: Refine your professional portfolio, reach out to mentors or industry peers, and step up for leadership opportunities.
• Don't: Hesitate due to perfectionism or settle for stagnant environments.
• Mindset: Focus on delivering undeniable value with steady, disciplined consistency.

3. Estimated Timeline:
Significant career developments, new offers, promotions, or positive financial milestones are projected within 4 to 8 weeks.`;
  } else if (category === 'timing') {
    textMy = `အချိန်ကာလ ခန့်မှန်းချက်ဆိုင်ရာ ဖတ်ရှုမှု -

၁။ ကတ်များ၏ အဓိပ္ပာယ်:
[${card1My.symbol} ${card1My.name}] နှင့် [${card2My.symbol} ${card2My.name}] က သင့်ကိစ္စရပ်သည် လက်ရှိတွင် လျင်မြန်စွာ အရှိန်ရနေပြီး အတားအဆီးများ စတင်ပြေလျော့နေပြီဖြစ်ကြောင်း ဖော်ပြပါသည်။

၂။ လက်တွေ့ ဆောင်ရွက်ချက်:
• အချိန်ကို စောင့်ဆိုင်းနေရုံသာမက မိမိဘက်မှ လိုအပ်သော ကြိုတင်ပြင်ဆင်မှုများကို အပြီးသတ် လုပ်ဆောင်ထားပါ။
• စိတ်ရှည်မှုနှင့် အာရုံစူးစိုက်မှုကို ထိန်းသိမ်းပါ။

၃။ ခန့်မှန်း အချိန်ကာလ (Timeline Window):
လာမည့် ၃ ပတ်မှ ၆ ပတ်အတွင်း (သို့မဟုတ် လာမည့် လပြည့်/လကွယ် ကာလအနီး) သင်မျှော်လင့်ထားသော ကိစ္စရပ်တွင် ရှင်းလင်းသော အဖြေ သို့မဟုတ် အကောင်အထည်ဖော်မှု စတင်တွေ့မြင်ရပါလိမ့်မည်။`;

    textEn = `Timing & Temporal Energy Forecast:

1. Card Symbolism & Momentum:
Channeling [${card1En.symbol} ${card1En.name}] and [${card2En.symbol} ${card2En.name}], the cards indicate that the momentum surrounding your question is steadily building toward positive resolution.

2. Recommended Preparation:
• Put necessary operational foundations in place rather than waiting passively.
• Keep your energy clear and aligned with your desired outcome.

3. Estimated Timeline Window:
Expected between 3 to 6 weeks (aligned with the upcoming lunar cycle), where tangible milestones will visibly emerge.`;
  } else if (category === 'decision') {
    textMy = `ဆုံးဖြတ်ချက်နှင့် ရွေးချယ်မှုဆိုင်ရာ လမ်းညွှန်ချက် -

၁။ ကတ်များ၏ အကြံပြုချက်:
[${card1My.symbol} ${card1My.name}] သည် သင့်အား ရေရှည်တည်တံ့သော အကျိုးကို အာရုံစိုက်ရန် သတိပေးပြီး၊ [${card2My.symbol} ${card2My.name}] က သင့်အတွင်းစိတ် ပင်ကိုယ်အသိဉာဏ်ကို လိုက်နာရန် အားပေးနေပါသည်။

၂။ ဆုံးဖြတ်ချက် လမ်းပြ:
• ရွေးချယ်မှု (၂) ခုအနက် သင့်စိတ်ကို ပိုမိုငြိမ်းချမ်းစေပြီး မိမိတန်ဖိုးနှင့် ကိုက်ညီသော လမ်းကို ရွေးချယ်ပါ။
• ချက်ချင်းရလဒ်ထက် သင်၏ ရေရှည်တိုးတက်မှုကို အထောက်အကူပြုမည့် ဆုံးဖြတ်ချက်ကို ဦးစားပေးပါ။

၃။ ရလဒ် အလားအလာ:
ဤရွေးချယ်မှုကို ပြတ်သားစွာ ပြုလုပ်ပြီးသည်နှင့် ၁ လအတွင်း စိတ်သက်သာရာရမှုနှင့် အပြုသဘောဆောင်သော ရလဒ်များ ရရှိပါလိမ့်မည်။`;

    textEn = `Decision & Strategic Choice Guidance:

1. Card Insights:
[${card1En.symbol} ${card1En.name}] urges you to weigh long-term sustainability over temporary convenience, while [${card2En.symbol} ${card2En.name}] validates your inner moral compass.

2. Decision Matrix:
• Choose the path that offers alignment with your authentic values and peace of mind.
• Do not make choices out of fear of missing out or external peer pressure.

3. Outcome Forecast:
Decisive commitment within the coming 7–10 days will yield clarity and forward momentum within 1 month.`;
  } else {
    let personaHeaderMy = "တားရော့ကတ်များ၏ အထွေထွေ လမ်းညွှန်ချက် -";
    if (persona === 'truth') personaHeaderMy = "တိုက်ရိုက် လက်တွေ့ကျသော အမြင်နှင့် အမှန်တရား -";
    if (persona === 'seer') personaHeaderMy = "နက်နဲသော စကြာဝဠာ အသိပေးချက် -";

    let personaHeaderEn = "General Tarot Guidance for Your Inquiry:";
    if (persona === 'truth') personaHeaderEn = "Direct & Grounded Reality Assessment:";
    if (persona === 'seer') personaHeaderEn = "Intuitive & Cosmic Energy Overview:";

    textMy = `${personaHeaderMy}

၁။ လက်ရှိ အခြေအနေ (Current Energy):
မေးခွန်းအတွက် ရွေးချယ်မိသော ကတ်များမှာ [${card1My.symbol} ${card1My.name}] နှင့် [${card2My.symbol} ${card2My.name}] ဖြစ်ပါသည်။ 
[${card1My.name}] က "${card1My.meaning}" ဟု ညွှန်ပြနေပြီး၊ [${card2My.name}] က "${card2My.meaning}" ဟု အသိပေးနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက် (Guidance):
• လက်ရှိ အခိုက်အတန့်တွင် စိတ်ကို အေးချမ်းစွာ ထားရှိပြီး နေ့စဉ် လုပ်ငန်းဆောင်တာများကို အာရုံစိုက်ပါ။
• မလိုအပ်သော သံသယများကို ဖယ်ရှားပြီး မိမိ၏ စွမ်းရည်ကို အပြည့်အဝ ယုံကြည်ပါ။

၃။ ရှေ့ဆက်ရမည့် စွမ်းအင် လမ်းကြောင်း:
လာမည့် ၂ ပတ်မှ ၄ ပတ်အတွင်း အခြေအနေများသည် ပိုမိုရှင်းလင်းလာပြီး သင့်အတွက် အကျိုးရှိသော လမ်းစများ ပေါ်ထွက်လာပါလိမ့်မည်။`;

    textEn = `${personaHeaderEn}

1. Current Energetic Field:
The cards revealed for your question are [${card1En.symbol} ${card1En.name}] and [${card2En.symbol} ${card2En.name}].
[${card1En.name}] highlights "${card1En.meaning}", while [${card2En.name}] reflects "${card2En.meaning}".

2. Practical Takeaways:
• Ground your daily habits and maintain focused clarity on what you can directly influence.
• Let go of peripheral doubts and trust the natural progression of your efforts.

3. Forward Energy Outlook:
Within 2 to 4 weeks, key insights will crystallize, presenting clear, favorable avenues forward.`;
  }

  const chosenCards = isMy ? drawnCardsMy : drawnCardsEn;

  return {
    text: isMy ? textMy : textEn,
    translatedText: isMy ? textEn : textMy,
    bilingual: {
      en: textEn,
      my: textMy
    },
    cards: chosenCards
  };
}
