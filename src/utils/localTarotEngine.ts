import { TarotCardData, FULL_DECK } from '../data/tarot';
import { Language } from '../translations';

export type CategoryId = 'daily' | 'general' | 'love' | 'career' | 'yesno';

export interface LocalReadingResult {
  en: string;
  my: string;
}

interface CardProfile {
  nameEn: string;
  nameMy: string;
  essenceEn: string;
  essenceMy: string;
  dailyAdviceEn: string;
  dailyAdviceMy: string;
  generalPastEn: string;
  generalPastMy: string;
  generalPresentEn: string;
  generalPresentMy: string;
  generalFutureEn: string;
  generalFutureMy: string;
  loveSinglesEn: string;
  loveSinglesMy: string;
  loveCouplesEn: string;
  loveCouplesMy: string;
  careerEn: string;
  careerMy: string;
  polarity: 'yes' | 'no' | 'maybe';
  yesNoReasonEn: string;
  yesNoReasonMy: string;
}

// Helper to extract element & energy from card
export function getCardElement(id: string): { element: string; suit: string; elementMy: string; suitMy: string } {
  if (id.startsWith('w')) return { element: 'Fire (Passion & Action)', suit: 'Wands', elementMy: 'မီးဓာတ် (စွမ်းအင်နှင့် ဆန္ဒ)', suitMy: 'ဒုတ် (Wands)' };
  if (id.startsWith('c')) return { element: 'Water (Emotion & Intuition)', suit: 'Cups', elementMy: 'ရေဓာတ် (ခံစားချက်နှင့် ပင်ကိုယ်သိစိတ်)', suitMy: 'ခွက် (Cups)' };
  if (id.startsWith('s')) return { element: 'Air (Intellect & Truth)', suit: 'Swords', elementMy: 'လေဓာတ် (ဉာဏ်ပညာနှင့် အမှန်တရား)', suitMy: 'ဓား (Swords)' };
  if (id.startsWith('p')) return { element: 'Earth (Material & Grounding)', suit: 'Pentacles', elementMy: 'မြေဓာတ် (စည်းစိမ်နှင့် ခိုင်မာမှု)', suitMy: 'ဒင်္ဂါး (Pentacles)' };
  return { element: 'Spirit (Destiny & Archetype)', suit: 'Major Arcana', elementMy: 'ဝိညာဉ်ဓာတ် (ကံကြမ္မာနှင့် မဟာနိမိတ်)', suitMy: 'မဟာနိမိတ် (Major Arcana)' };
}

// Comprehensive card profile generator using card data
export function getCardProfile(card: TarotCardData): CardProfile {
  const id = card.id;
  const nameEn = card.name.en;
  const nameMy = card.name.my;
  const meaningEn = card.meaning.en;
  const meaningMy = card.meaning.my;
  const { suit, element } = getCardElement(id);

  // Polarity determination for Yes/No
  let polarity: 'yes' | 'no' | 'maybe' = 'yes';
  const negativeKeywords = ['death', 'tower', 'devil', 'swords', 'conflict', 'loss', 'grief', 'heartbreak', 'betrayal', 'delay'];
  const neutralKeywords = ['priestess', 'hermit', 'hanged', 'temperance', 'wheel', 'two of', 'four of swords', 'seven of pentacles'];

  const nameAndMeaningLower = (nameEn + ' ' + meaningEn).toLowerCase();
  
  if (
    id === '13' || id === '15' || id === '16' || 
    id === 's3' || id === 's5' || id === 's7' || id === 's8' || id === 's9' || id === 's10' || 
    id === 'p5' || id === 'w5'
  ) {
    polarity = 'no';
  } else if (
    id === '2' || id === '9' || id === '10' || id === '12' || id === '14' || 
    id === 's2' || id === 's4' || id === 'p2' || id === 'p7' || id === 'c4' || id === 'c7'
  ) {
    polarity = 'maybe';
  } else {
    polarity = 'yes';
  }

  // Generate distinct interpretations for this specific card
  return {
    nameEn,
    nameMy,
    essenceEn: meaningEn,
    essenceMy: meaningMy,
    
    // Daily Advice
    dailyAdviceEn: `Today's energy is centered around ${nameEn} (${element}). It urges you to embody ${meaningEn.toLowerCase()} 
• Focus: Embrace deliberate action and clear judgment.
• Do: Protect your morning focus and take initiative on pending items.
• Don't: Allow temporary doubts to derail your long-term confidence.
• Action Step: Resolve one key priority today with quiet resolve.`,
    dailyAdviceMy: `ယနေ့အတွက် အဓိက စွမ်းအင်သည် ${nameMy} ဖြစ်ပြီး (${meaningMy}) ကို ညွှန်ပြနေပါသည်။
• အဓိက အာရုံစိုက်ရန်: သင့်လုပ်ဆောင်ချက်များကို စနစ်တကျနှင့် ပြတ်သားစွာ အကောင်အထည်ဖော်ပါ။
• ဆောင်ရန်: မနက်ခင်းအချိန်ကို အကျိုးရှိစွာ သုံးပြီး ကြန့်ကြာနေသော ကိစ္စများကို ဦးစားပေး ပြီးမြောက်အောင် လုပ်ဆောင်ပါ။
• ရှောင်ရန်: ယာယီ စိုးရိမ်ပူပန်မှုများကြောင့် သင့်ယုံကြည်မှုကို မလျော့ပါးစေပါနှင့်။
• လက်တွေ့ လုပ်ဆောင်ရန်: ယနေ့အတွက် အရေးအကြီးဆုံး ဦးစားပေးတစ်ခုကို တည်ငြိမ်စွာ အပြီးသတ်ပါ။`,

    // General Spread Positions
    generalPastEn: `In the past or foundational position, ${nameEn} indicates that your current trajectory was shaped by ${meaningEn.toLowerCase()} You have learned valuable lessons regarding discernment, boundaries, and personal growth.`,
    generalPastMy: `အတိတ် သို့မဟုတ် အခြေခံအနေအထားတွင် ${nameMy} သည် သင်ဖြတ်သန်းခဲ့သော (${meaningMy}) ကို ပြသနေပါသည်။ ဤအတွေ့အကြုံများက သင့်အား ရင့်ကျက်မှုနှင့် စိတ်ပိုင်းဆိုင်ရာ ခွန်အားကို ဖြစ်ပေါ်စေခဲ့ပါသည်။`,

    generalPresentEn: `In the present challenge position, ${nameEn} highlights an immediate focal point: navigating ${meaningEn.toLowerCase()} It is crucial to address current circumstances with clarity and self-honesty rather than avoidance.`,
    generalPresentMy: `ပစ္စုပ္ပန် စိန်ခေါ်မှု အနေအထားတွင် ${nameMy} သည် သင်ရင်ဆိုင်နေရသော (${meaningMy}) ကို ဖော်ပြနေပါသည်။ လက်ရှိအခြေအနေကို ရှောင်လွှဲမနေဘဲ ရိုးသားစွာ သုံးသပ်ကိုင်တွယ်ရန် လိုအပ်ပါသည်။`,

    generalFutureEn: `In the outcome and advice position, ${nameEn} promises that consistent application of ${meaningEn.toLowerCase()} will lead to breakthrough, alignment, and sustainable elevation.`,
    generalFutureMy: `အနာဂတ်နှင့် လမ်းညွှန်ချက် အနေအထားတွင် ${nameMy} သည် (${meaningMy}) ကို စဉ်ဆက်မပြတ် ကျင့်သုံးခြင်းဖြင့် အောင်မြင်မှုနှင့် တည်ငြိမ်သော ဘဝတိုးတက်မှုကို ရရှိစေမည်ဖြစ်ကြောင်း အာမခံနေပါသည်။`,

    // Love: Singles
    loveSinglesEn: `${nameEn} advises that attracting authentic, soul-aligned love starts with honoring your self-worth. You are letting go of superficial dynamics and preparing for reciprocal emotional safety. Stay open to unexpected social encounters.`,
    loveSinglesMy: `${nameMy} ၏ လမ်းညွှန်ချက်အရ စစ်မှန်သော အချစ်ကို ရရှိရန်အတွက် မိမိကိုယ်ကို တန်ဖိုးထားမှုဖြင့် စတင်ရပါမည်။ ဟန်ပြဆက်ဆံရေးများကို စွန့်လွှတ်ပြီး သင့်အား အမှန်တကယ် လေးစားနားလည်မည့်သူနှင့် ဆုံဆည်းရန် အဆင်သင့်ဖြစ်နေပါပြီ။`,

    // Love: Couples
    loveCouplesEn: `${nameEn} encourages honest, compassionate communication in your relationship. Revisit mutual dreams, clear unspoken resentments, and practice active listening to strengthen your shared bond.`,
    loveCouplesMy: `${nameMy} အရ အိမ်ထောင်ရှင်နှင့် ချစ်သူများအကြားတွင် ပွင့်လင်းရိုးသားသော စကားပြောဆိုမှုနှင့် နွေးထွေးသော နားလည်မှုက အဓိကသော့ချက်ဖြစ်ပါသည်။ မလိုလားအပ်သော စိတ်ဝမ်းကွဲမှုများကို ဖြေရှင်းပြီး အတူတကွ ရင်းနှီးမှု ပိုမိုခိုင်မာစေပါမည်။`,

    // Career
    careerEn: `${nameEn} brings strong momentum to your professional and financial affairs. It highlights ${meaningEn.toLowerCase()} Take calculated risks, demonstrate leadership, and protect your workload boundaries to accelerate your career ascent.`,
    careerMy: `${nameMy} သည် လုပ်ငန်းခွင်နှင့် စီးပွားရေးတွင် သိသာသော အရှိန်အဟုန်ကို ဆောင်ကြဉ်းပေးပါသည်။ (${meaningMy}) ကို အခြေခံ၍ သင့်ကျွမ်းကျင်မှုကို ထက်မြက်စွာ ပြသကာ ရာထူးတိုးခြင်းနှင့် ငွေကြေးခိုင်မာမှုကို ရယူပါ။`,

    // Yes/No
    polarity,
    yesNoReasonEn: polarity === 'yes' 
      ? `Favorable / Yes. ${nameEn} embodies positive momentum, alignment, and fertile ground. Proceeding with integrity and disciplined execution will yield the desired outcome.`
      : polarity === 'no'
      ? `Caution / No. ${nameEn} signals friction, misaligned expectations, or hidden challenges. Pausing to reassess terms and gather more clarity is strongly recommended.`
      : `Cosmic Guidance / Balanced Alignment. ${nameEn} indicates that the outcome is evolving. The result hinges directly upon your clear choices, boundaries, and emotional self-honesty.`,
    yesNoReasonMy: polarity === 'yes'
      ? `ဖြစ်နိုင်ပါသည် (Yes)။ ${nameMy} သည် ကောင်းမွန်သော စွမ်းအင်၊ အခွင့်အလမ်းနှင့် အထောက်အပံ့များကို ပြသနေပါသည်။ ယုံကြည်မှုရှိရှိ ပြင်ဆင်ပြီး ရှေ့သို့ ဆက်လက်လှမ်းချီပါ။`
      : polarity === 'no'
      ? `မဖြစ်နိုင်ပါ (No) / သတိပြုရန်။ ${nameMy} သည် အတားအဆီးများ၊ မသေချာမှုများနှင့် စိန်ခေါ်မှုများကို ညွှန်ပြနေပါသည်။ အလောတကြီး ဆုံးဖြတ်ခြင်းထက် အခြေအနေများကို ပြန်လည်စစ်ဆေးပါ။`
      : `စကြဝဠာ အနေအထား (Cosmic Guidance)။ ${nameMy} သည် အဖြေသည် မသေချာသေးဘဲ သင့်ကိုယ်ပိုင် ဆုံးဖြတ်ချက်နှင့် စည်းမျဉ်းများအပေါ် တိုက်ရိုက် မူတည်နေကြောင်း ဖော်ပြနေပါသည်။`
  };
}

/**
 * Main Dynamic Tarot Reading Generator
 * Produces unique, deeply customized readings for every specific card draw combination.
 */
export function generateLocalTarotReading(
  drawnCards: TarotCardData[],
  categoryId: CategoryId = 'general'
): LocalReadingResult {
  if (!drawnCards || drawnCards.length === 0) {
    const defaultCard = FULL_DECK[0];
    return generateSingleDailyReading(defaultCard);
  }

  const profiles = drawnCards.map(c => getCardProfile(c));

  switch (categoryId) {
    case 'daily':
      return generateSingleDailyReading(drawnCards[0]);

    case 'yesno':
      return generateYesNoReading(drawnCards[0]);

    case 'love':
      return generateLoveReading(profiles);

    case 'career':
      return generateCareerReading(profiles);

    case 'general':
    default:
      return generateGeneralReading(profiles);
  }
}

// 1. DAILY INSIGHT GENERATOR (1 Card)
function generateSingleDailyReading(card: TarotCardData): LocalReadingResult {
  const profile = getCardProfile(card);
  const { suit, element } = getCardElement(card.id);

  return {
    en: `🔮 Daily Insight: ${profile.nameEn}
Element: ${element}

1. Today's Core Theme:
${profile.nameEn} governs your atmospheric energy today, emphasizing ${profile.essenceEn.toLowerCase()} You are in an ideal alignment to make meaningful progress if you remain grounded.

2. Situational Dynamics & Actions:
• Do: Approach conversations with calm self-assurance and clear objectives.
• Don't: Let momentary distractions derail your structured daily flow.
• Key Focus: Dedicate focused energy to the one task that truly moves your long-term vision forward.

3. Action Step:
Take 10 minutes to organize your priorities and execute your primary task before checking non-urgent messages.`,
    my: `🔮 ယနေ့အတွက် အထူးဟောစာတမ်း: ${profile.nameMy}
စွမ်းအင်သဘာဝ: ${element}

၁။ ယနေ့အတွက် အဓိက စွမ်းအင်:
ယနေ့ သင့်ဘဝတွင် ${profile.nameMy} ကတ်၏ စွမ်းအင် လွှမ်းမိုးနေပြီး (${profile.essenceMy}) ကို ဖော်ပြနေပါသည်။ စိတ်တည်ငြိမ်စွာ ထားရှိပါက အောင်မြင်မှုကောင်းများ ရရှိပါလိမ့်မည်။

၂။ လက်တွေ့ အခြေအနေနှင့် ဆောင်ရန်/ရှောင်ရန်များ:
• ဆောင်ရန်: မိမိကိုယ်ကို ယုံကြည်မှုရှိရှိ စကားပြောဆိုပြီး ရည်မှန်းချက်များကို ပြတ်သားစွာ လုပ်ဆောင်ပါ။
• ရှောင်ရန်: အရေးမကြီးသော အာရုံလွင့်မှုများကြောင့် အချိန်မဖြုန်းပါနှင့်။
• အဓိက အာရုံစိုက်ရန်: သင့်ရေရှည်တိုးတက်မှုအတွက် အမှန်တကယ် အရေးပါသောအလုပ်ကို ဦးစားပေးပါ။

၃။ လက်တွေ့ ဆောင်ရွက်ရန် အချက်:
အရေးကြီးသော ဦးစားပေးတစ်ခုကို သတ်မှတ်ပြီး မနက်ပိုင်းအချိန်တွင် အပြီးသတ် ဆောင်ရွက်ပါ။`
  };
}

// 2. YES / NO GENERATOR (1 Card)
function generateYesNoReading(card: TarotCardData): LocalReadingResult {
  const profile = getCardProfile(card);
  const { element } = getCardElement(card.id);

  return {
    en: `${profile.yesNoReasonEn}

Core Card Energy: ${profile.nameEn} (${element})
${profile.essenceEn}

Practical Advice:
${profile.polarity === 'yes'
  ? 'The momentum is with you. Execute with thorough preparation, open communication, and steady conviction.'
  : profile.polarity === 'no'
  ? 'Do not force a premature resolution. Review agreements, seek wise council, and allow hidden details to emerge.'
  : 'Pause and reflect on what you truly desire. Clarify your boundaries before making binding commitments.'}`,
    my: `${profile.yesNoReasonMy}

အဓိက ကတ်၏ စွမ်းအင်: ${profile.nameMy} (${element})
${profile.essenceMy}

လက်တွေ့ အကြံပြုချက်:
${profile.polarity === 'yes'
  ? 'အခွင့်အလမ်းကောင်းများ ရှိနေပါသည်။ စနစ်တကျ ပြင်ဆင်ပြီး ရဲဝင့်ပြတ်သားစွာ ရှေ့သို့ ဆက်လက် လုပ်ဆောင်ပါ။'
  : profile.polarity === 'no'
  ? 'အလောတကြီး မဆုံးဖြတ်ပါနှင့်။ အချက်အလက်များကို သေချာစွာ စစ်ဆေးပြီး အခြေအနေများ ပိုမိုရှင်းလင်းလာသည်အထိ စောင့်ကြည့်ပါ။'
  : 'သင့်အတွင်းစိတ် ဆန္ဒအမှန်ကို ပြန်လည်ဆန်းစစ်ပါ။ မည်သည့် ကတိကဝတ်မဆို မပြုလုပ်မီ သင့်စည်းမျဉ်းများကို သေချာစွာ သတ်မှတ်ပါ။'}`
  };
}

// 3. LOVE & CONNECTIONS GENERATOR (3 Cards)
function generateLoveReading(profiles: CardProfile[]): LocalReadingResult {
  const p1 = profiles[0] || profiles[profiles.length - 1];
  const p2 = profiles[1] || profiles[0];
  const p3 = profiles[2] || profiles[profiles.length - 1];

  return {
    en: `For Singles:
Drawn Cards: ${p1.nameEn}, ${p2.nameEn}, ${p3.nameEn}

${p1.loveSinglesEn}
The influence of ${p2.nameEn} reveals that breaking away from repetitive past emotional habits is opening doors to genuine romantic discovery. With ${p3.nameEn} grounding your outcome, entering new connections from a place of wholehearted self-respect guarantees mutual appreciation and emotional safety.

For Relationships:
Drawn Cards: ${p1.nameEn}, ${p2.nameEn}, ${p3.nameEn}

${p1.loveCouplesEn}
${p2.nameEn} highlights an opportunity to dissolve small misunderstandings through gentle vulnerability and active listening. Finally, ${p3.nameEn} solidifies your partnership foundation—reaffirming shared values, deepening emotional intimacy, and creating harmonious long-term synergy.`,
    my: `Singles (တစ်ကိုယ်ရည်သမားများအတွက်) :
ရွေးချယ်ထားသော ကတ်များ: ${p1.nameMy}၊ ${p2.nameMy}၊ ${p3.nameMy}

${p1.loveSinglesMy}
${p2.nameMy} ၏ စွမ်းအင်အရ အတိတ်က နာကျင်ခဲ့ရသော ပုံစံဟောင်းများကို စွန့်လွှတ်ခြင်းသည် ချစ်သူသစ်နှင့် စစ်မှန်သော နှလုံးသားချင်း ထပ်တူကျမှုကို ဆောင်ကြဉ်းပေးပါမည်။ ${p3.nameMy} ၏ လမ်းညွှန်မှုဖြင့် မိမိကိုယ်ကို တန်ဖိုးထားသော စိတ်ထားဖြင့် ချစ်ခြင်းမေတ္တာကို ကြိုဆိုပါက လေးစားမှုရှိပြီး အေးချမ်းသော အချစ်ရေးကို ပိုင်ဆိုင်ရပါလိမ့်မည်။

Relationships (အိမ်ထောင်ရှင်/ချစ်သူများအတွက်) :
ရွေးချယ်ထားသော ကတ်များ: ${p1.nameMy}၊ ${p2.nameMy}၊ ${p3.nameMy}

${p1.loveCouplesMy}
${p2.nameMy} အရ အချင်းချင်း နားလည်မှုလွဲမှားခြင်းများကို ပွင့်လင်းစွာ စကားပြောဆိုဖြေရှင်းရန် အချိန်ကောင်းဖြစ်ပါသည်။ ${p3.nameMy} သည် သင့်လက်တွဲဖော်နှင့်အတူ ခိုင်မာသော ဘဝပန်းတိုင်များ တည်ဆောက်နိုင်ပြီး အပြန်အလှန် ချစ်ခင်ယုံကြည်မှုကို ပိုမိုနက်ရှိုင်းစေမည် ဖြစ်ပါသည်။`
  };
}

// 4. CAREER & FINANCE GENERATOR (3 Cards)
function generateCareerReading(profiles: CardProfile[]): LocalReadingResult {
  const p1 = profiles[0] || profiles[profiles.length - 1];
  const p2 = profiles[1] || profiles[0];
  const p3 = profiles[2] || profiles[profiles.length - 1];

  return {
    en: `💼 Professional Trajectory & Work Dynamics:
Foundational Anchor: ${p1.nameEn} — ${p1.careerEn}

Current Strategic Focus: ${p2.nameEn}
${p2.essenceEn} Harness this energy to streamline workflows, negotiate key milestones, and present your initiatives with authority.

Upcoming Milestone & Financial Alignment: ${p3.nameEn}
${p3.nameEn} confirms that your disciplined consistency is compounding into recognized expertise, commercial expansion, and sustainable financial growth across the upcoming weeks.`,
    my: `💼 လုပ်ငန်းခွင် အခြေအနေနှင့် စီးပွားရေး သုံးသပ်ချက်:
အခြေခံ စွမ်းအင်: ${p1.nameMy} — ${p1.careerMy}

လက်ရှိ မဟာဗျူဟာမြောက် အာရုံစိုက်ရန်: ${p2.nameMy}
${p2.essenceMy} ဤစွမ်းအင်ကို အသုံးချ၍ လုပ်ငန်းခွင် စွမ်းဆောင်ရည်ကို မြှင့်တင်ပါ၊ ညှိနှိုင်းမှုများတွင် ခိုင်မာစွာ ရပ်တည်ပြီး သင့်အရည်အချင်းကို အသိအမှတ်ပြုခံရအောင် ပြသပါ။

လာမည့် အောင်မြင်မှုနှင့် ငွေကြေးခိုင်မာမှု: ${p3.nameMy}
${p3.nameMy} သည် သင့်ကြိုးစားမှုများမှတစ်ဆင့် ရာထူးတိုးခြင်း၊ စီးပွားဥစ္စာ တိုးပွားခြင်းနှင့် ရေရှည်တည်တံ့သော အောင်မြင်မှုများကို လာမည့် သီတင်းပတ်များအတွင်း ဆောင်ကြဉ်းပေးမည်ဖြစ်ကြောင်း အတည်ပြုနေပါသည်။`
  };
}

// 5. GENERAL SPREAD GENERATOR (3 Cards: Past, Present, Future)
function generateGeneralReading(profiles: CardProfile[]): LocalReadingResult {
  const p1 = profiles[0] || profiles[profiles.length - 1];
  const p2 = profiles[1] || profiles[0];
  const p3 = profiles[2] || profiles[profiles.length - 1];

  return {
    en: `🔮 Spread Overview & Synthesis:
1. Past / Foundational Influence: ${p1.nameEn}
${p1.generalPastEn}

2. Present / Immediate Challenge: ${p2.nameEn}
${p2.generalPresentEn}

3. Future / Guidance & Resolution: ${p3.nameEn}
${p3.generalFutureEn}

Core Synthesis:
Aligning the wisdom of ${p1.nameEn}, the vigilance of ${p2.nameEn}, and the vision of ${p3.nameEn} gives you an unbreakable blueprint. Trust your internal compass and move forward with calm, decisive action.`,
    my: `🔮 တားရော့ ဟောစာတမ်း သုံးသပ်ချက်:
၁။ အတိတ် / မူလအခြေခံ အနေအထား: ${p1.nameMy}
${p1.generalPastMy}

၂။ ပစ္စုပ္ပန် / လက်ရှိ စိန်ခေါ်မှု အနေအထား: ${p2.nameMy}
${p2.generalPresentMy}

၃။ အနာဂတ် / လမ်းညွှန်ချက်နှင့် အဖြေ: ${p3.nameMy}
${p3.generalFutureMy}

အဓိက ပေါင်းစပ်လမ်းညွှန်ချက်:
${p1.nameMy} ၏ သင်ခန်းစာ၊ ${p2.nameMy} ၏ လက်ရှိသတိပြုဖွယ်ရာများနှင့် ${p3.nameMy} ၏ အနာဂတ်ရလဒ်ကောင်းများကို ပေါင်းစပ်၍ သင့်စိတ်၏ ပင်ကိုယ်ဉာဏ်ကို ယုံကြည်ကာ ပြတ်သားတည်ငြိမ်စွာ ဆက်လက် လျှောက်လှမ်းပါ။`
  };
}
