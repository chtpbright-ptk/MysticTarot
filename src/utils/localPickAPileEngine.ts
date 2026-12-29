import { Language } from '../translations';

export interface PileReadingData {
  en: string;
  my: string;
}

export interface CrystalPileMeta {
  id: number;
  nameEn: string;
  nameMy: string;
  stoneEn: string;
  stoneMy: string;
  symbol: string;
  color: string;
  gradient: string;
}

export const CRYSTAL_PILES_META: CrystalPileMeta[] = [
  {
    id: 1,
    nameEn: 'Pile 1: Amethyst',
    nameMy: 'အုပ်စု ၁ - အမဲသစ်သလင်း',
    stoneEn: 'Amethyst (Intuition & Clarity)',
    stoneMy: 'အမဲသစ်သလင်း (ပင်ကိုယ်အသိနှင့် ကြည်လင်မှု)',
    symbol: '🔮',
    color: 'purple',
    gradient: 'from-purple-600 via-indigo-600 to-violet-800'
  },
  {
    id: 2,
    nameEn: 'Pile 2: Obsidian',
    nameMy: 'အုပ်စု ၂ - ညိုမှောင်သလင်း',
    stoneEn: 'Obsidian (Protection & Truth)',
    stoneMy: 'ညိုမှောင်သလင်း (ကာကွယ်မှုနှင့် အမှန်တရား)',
    symbol: '🛡️',
    color: 'slate',
    gradient: 'from-zinc-700 via-slate-800 to-zinc-900'
  },
  {
    id: 3,
    nameEn: 'Pile 3: Sunstone',
    nameMy: 'အုပ်စု ၃ - နေရောင်သလင်း',
    stoneEn: 'Sunstone (Vitality & Radiance)',
    stoneMy: 'နေရောင်သလင်း (စွမ်းအင်နှင့် တောက်ပမှု)',
    symbol: '☀️',
    color: 'amber',
    gradient: 'from-amber-500 via-yellow-600 to-orange-700'
  },
  {
    id: 4,
    nameEn: 'Pile 4: Jade',
    nameMy: 'အုပ်စု ၄ - ကျောက်စိမ်းသလင်း',
    stoneEn: 'Jade (Prosperity & Renewal)',
    stoneMy: 'ကျောက်စိမ်းသလင်း (ကြွယ်ဝမှုနှင့် ရှင်သန်မှု)',
    symbol: '🌿',
    color: 'emerald',
    gradient: 'from-emerald-600 via-teal-700 to-green-800'
  }
];

export function generateLocalPickAPileReading(
  pileId: number,
  category: string = 'general',
  question?: string
): PileReadingData {
  const cat = category.toLowerCase();
  const q = (question || '').trim();

  // 1. LOVE & HEART CATEGORY
  if (cat.includes('love') || cat.includes('အချစ်')) {
    if (pileId === 1) { // Amethyst in Love
      return {
        en: `🔮 Love Reading: Pile 1 — Amethyst (Intuition & Emotional Harmony)

1. Current Situational Dynamics:
Your heart center is experiencing a gentle awakening. You have evolved past superficial attractions and are now ready for authentic soul connection, emotional safety, and intellectual harmony.

2. Practical Suggestions & Actions:
• Do: Allow yourself to be vulnerable with someone who demonstrates steady, consistent loyalty.
• Don't: Hide behind emotional defenses or overanalyze simple sweet gestures.
• Mindset: "I am deserving of a calm, deep love that brings peace to my spirit."

3. Estimated Timeline:
Within the next 4 to 6 weeks, a key conversation will clear emotional ambiguity or invite a significant soul-resonant meeting.`,
        my: `🔮 အချစ်ရေး ဟောစာတမ်း: အုပ်စု ၁ — အမဲသစ်သလင်း (ပင်ကိုယ်အသိနှင့် စိတ်ခံစားမှု သဟဇာတဖြစ်မှု)

၁။ လက်ရှိ နှလုံးသား အခြေအနေ သုံးသပ်ချက်:
သင့်နှလုံးသားသည် ယခင်ကထက် ပိုမိုရင့်ကျက်လာပြီး ဟန်ပြချစ်ခြင်းထက် စိတ်ချင်းနီးစပ်မှု၊ အပြန်အလှန် လေးစားမှုနှင့် စိတ်အေးချမ်းမှုကို တန်ဖိုးထားနေပြီ ဖြစ်ပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များနှင့် ဆောင်ရန်/ရှောင်ရန်များ:
• ဆောင်ရန်: သင့်အပေါ် အလေးထားပြီး တည်ငြိမ်သော သဘောထားရှိသူနှင့် ရိုးသားပွင့်လင်းစွာ စကားပြောဆိုပါ။
• ရှောင်ရန်: အတိတ်က စိတ်ဒဏ်ရာများကြောင့် ကာရံထားသော အတားအဆီးများနောက်တွင် ပုန်းအောင်းမနေပါနှင့်။
• စိတ်ထား: "ကျွန်ုပ်သည် ငြိမ်းချမ်းပြီး စစ်မှန်သော မေတ္တာနှင့် ထိုက်တန်ပါသည်" ဟု ယုံကြည်ပါ။

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၄ ပတ်မှ ၆ ပတ်အတွင်း မသေချာသော အခြေအနေများ ရှင်းလင်းသွားမည်ဖြစ်ပြီး နှလုံးသားချင်း ထပ်တူကျမည့် ဆုံဆည်းမှု ဖြစ်ပေါ်လာပါလိမ့်မည်။`
      };
    } else if (pileId === 2) { // Obsidian in Love
      return {
        en: `🛡️ Love Reading: Pile 2 — Obsidian (Protection & Cutting Karmic Ties)

1. Current Situational Dynamics:
Pile 2 highlights a period of releasing unhealthy romantic attachments, one-sided emotional drains, or unspoken resentments. You are reclaiming your sovereignty and learning what you will no longer tolerate.

2. Practical Suggestions & Actions:
• Do: Set firm boundaries on how others treat your time, emotions, and affection.
• Don't: Reopen closed doors or chase individuals who offer inconsistent energy.
• Mindset: "My peace of mind is non-negotiable; I attract only reciprocal respect."

3. Estimated Timeline:
The next 3 to 5 weeks will bring profound emotional liberation, making room for true, uplifting love.`,
        my: `🛡️ အချစ်ရေး ဟောစာတမ်း: အုပ်စု ၂ — ညိုမှောင်သလင်း (ကာကွယ်မှုနှင့် သံယောဇဉ်ဟောင်း ဖြတ်တောက်ခြင်း)

၁။ လက်ရှိ နှလုံးသား အခြေအနေ သုံးသပ်ချက်:
ဤအုပ်စုသည် သင့်အား တစ်ဖက်သတ် စိတ်ပင်ပန်းစေသော ဆက်ဆံရေးများ၊ သံယောဇဉ်ဟောင်းများနှင့် စိတ်အနှောင့်အယှက်များကို ပြတ်သားစွာ စွန့်လွှတ်ရမည့် အချိန်ဖြစ်ကြောင်း ပြသနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များနှင့် ဆောင်ရန်/ရှောင်ရန်များ:
• ဆောင်ရန်: သင့်ခံစားချက်နှင့် အချိန်ကို လေးစားမှုမရှိသူများအား ပြတ်သားသော စည်းမျဉ်းများ သတ်မှတ်ပါ။
• ရှောင်ရန်: မရေရာသော လူဟောင်းများထံသို့ ပြန်လည်ခြေဦးလှည့်ခြင်းကို လုံးဝ ရှောင်ကြဉ်ပါ။
• စိတ်ထား: "ငါ့၏ စိတ်အေးချမ်းမှုသည် အရေးအကြီးဆုံးဖြစ်ပြီး ငါ့ကို အလေးထားသူသာ ငါ့ဘဝထဲ နေရာရမည်။"

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၃ ပတ်မှ ၅ ပတ်အတွင်း နှလုံးသားအတွင်း ကြီးမားသော လွတ်လပ်မှုနှင့် စွမ်းအင်သစ်များ ပြည့်လျှံလာပါလိမ့်မည်။`
      };
    } else if (pileId === 3) { // Sunstone in Love
      return {
        en: `☀️ Love Reading: Pile 3 — Sunstone (Radiance, Passion & Magnetic Chemistry)

1. Current Situational Dynamics:
Your romantic aura is extraordinarily magnetic right now. Confidence, laughter, and playful flirtation are in high alignment, turning heads and drawing warm romantic attention.

2. Practical Suggestions & Actions:
• Do: Dress in colors that uplift you, accept invitations to social outings, and share your genuine warmth.
• Don't: Dim your brightness to make others comfortable.
• Mindset: "Joy is my natural state; I attract love effortlessly through my authenticity."

3. Estimated Timeline:
Within the next 2 to 4 weeks, expect exciting romantic sparks, sweet surprises, or a passionate resurgence in your love life.`,
        my: `☀️ အချစ်ရေး ဟောစာတမ်း: အုပ်စု ၃ — နေရောင်သလင်း (တောက်ပမှု၊ စိတ်အားထက်သန်မှုနှင့် ဆွဲဆောင်အား)

၁။ လက်ရှိ နှလုံးသား အခြေအနေ သုံးသပ်ချက်:
သင့်ထံတွင် ချစ်စဖွယ် ဆွဲဆောင်မှုနှင့် တက်ကြွလန်းဆန်းသော စွမ်းအင်များ အထွတ်အထိပ်သို့ ရောက်ရှိနေပါသည်။ ပျော်ရွှင်ဖွယ် အခိုက်အတန့်များနှင့် စိတ်လှုပ်ရှားဖွယ် ဆုံဆည်းမှုများ စတင်နီးကပ်လာနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များနှင့် ဆောင်ရန်/ရှောင်ရန်များ:
• ဆောင်ရန်: လူမှုအသိုင်းအဝိုင်းများသို့ ပျော်ရွှင်စွာ သွားရောက်ပါ၊ မိမိ၏ ချစ်ခင်နှစ်လိုဖွယ် အသွင်အပြင်ကို ယုံကြည်မှုရှိရှိ ဖော်ထုတ်ပါ။
• ရှောင်ရန်: သူတစ်ပါး အကြိုက် လိုက်လျောရန်အတွက် သင့်ကိုယ်ပိုင် တောက်ပမှုကို လျှော့မချပါနှင့်။
• စိတ်ထား: "ပျော်ရွှင်မှုသည် ကျွန်ုပ်၏ ပင်ကိုယ်စွမ်းအင်ဖြစ်ပြီး စစ်မှန်သော ချစ်ခြင်းကို ဆွဲဆောင်နေပါသည်။"

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၂ ပတ်မှ ၄ ပတ်အတွင်း အချစ်ရေးတွင် ရင်ခုန်ကြည်နူးဖွယ် အခွင့်အလမ်း သို့မဟုတ် စိတ်လှုပ်ရှားဖွယ် ချစ်သူသစ် ပေါ်ထွက်လာပါလိမ့်မည်။`
      };
    } else { // Jade in Love
      return {
        en: `🌿 Love Reading: Pile 4 — Jade (Nurturing Devotion, Healing & Long-term Commitment)

1. Current Situational Dynamics:
Pile 4 signifies deep healing and lasting partnership. If you are building toward long-term commitment, marriage, or healing from past heartache, this crystal stabilizes your emotional soil for permanent harmony.

2. Practical Suggestions & Actions:
• Do: Practice active listening, create peaceful shared rituals, and cultivate patient consistency.
• Don't: Let minor misunderstandings blow out of proportion.
• Mindset: "We grow together slowly, deeply, and beautifully like ancient roots."

3. Estimated Timeline:
Over the next 1 to 2 months, emotional security and mutual dedication will solidify significantly.`,
        my: `🌿 အချစ်ရေး ဟောစာတမ်း: အုပ်စု ၄ — ကျောက်စိမ်းသလင်း (တည်တံ့ခိုင်မြဲမှု၊ ကုစားခြင်းနှင့် ရေရှည်လက်တွဲဖော်)

၁။ လက်ရှိ နှလုံးသား အခြေအနေ သုံးသပ်ချက်:
ကျောက်စိမ်းသလင်းသည် အချစ်ရေးတွင် ရေရှည်တည်တံ့သော ချစ်ခြင်း၊ အိမ်ထောင်ပြုခြင်း သို့မဟုတ် စိတ်ဒဏ်ရာများ အပြီးသတ် ကုစားပျောက်ကင်းခြင်းကို ညွှန်ပြနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များနှင့် ဆောင်ရန်/ရှောင်ရန်များ:
• ဆောင်ရန်: စိတ်ရှည်သည်းခံမှုနှင့် အပြန်အလှန် နားလည်မှုကို ဦးစားပေး တည်ဆောက်ပါ။
• ရှောင်ရန်: သေးငယ်သော သဘောထားကွဲလွဲမှုများကို ကြီးကြီးမားမား မဖြစ်စေပါနှင့်။
• စိတ်ထား: "ခိုင်မာသော ချစ်ခြင်းသည် အချိန်နှင့်အမျှ ပိုမိုနက်ရှိုင်း၍ သစ်လွင်ရှင်သန်လာမည်။"

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၁ လမှ ၂ လအတွင်း အချစ်ရေးတွင် ခိုင်မာသော ကတိကဝတ်နှင့် စိတ်အေးချမ်းမှု အပြည့်အဝ ရရှိပါလိမ့်မည်။`
      };
    }
  }

  // 2. CAREER & WEALTH CATEGORY
  if (cat.includes('career') || cat.includes('အလုပ်')) {
    if (pileId === 1) { // Amethyst in Career
      return {
        en: `🔮 Career Reading: Pile 1 — Amethyst (Strategic Vision & Mastery)

1. Professional Trajectory:
Your intellectual clarity is at a peak. It is time to step into a higher role, formulate strategic long-range career goals, or acquire specialized certifications.

2. Action Steps:
• Formulate your 6-month career roadmap with specific milestones.
• Trust your strategic analysis during team deliberations or independent projects.
• Timeline: Breakthrough opportunity or leadership recognition within 4 to 8 weeks.`,
        my: `🔮 အလုပ်အကိုင် ဟောစာတမ်း: အုပ်စု ၁ — အမဲသစ်သလင်း (မဟာဗျူဟာမြောက် အမြင်နှင့် ကျွမ်းကျင်မှု)

၁။ လုပ်ငန်းခွင် အခြေအနေ သုံးသပ်ချက်:
သင့်ဉာဏ်ပညာနှင့် မဟာဗျူဟာမြောက် စဉ်းစားတွေးခေါ်မှု စွမ်းရည်သည် အထွတ်အထိပ်သို့ ရောက်ရှိနေပါသည်။ ရာထူးတိုးခြင်း သို့မဟုတ် ပိုမိုမြင့်မားသော တာဝန်များကို ရယူရန် အချိန်ကောင်း ဖြစ်ပါသည်။

၂။ လက်တွေ့ ဆောင်ရွက်ချက်:
• လာမည့် ၆ လအတွက် တိကျသော အလုပ်အကိုင် ရည်မှန်းချက်များကို ရေးဆွဲပါ။
• မိမိ၏ ကျွမ်းကျင်မှုနှင့် ဆုံးဖြတ်ချက်များကို ယုံကြည်မှုရှိရှိ အကောင်အထည်ဖော်ပါ။
• ခန့်မှန်းကာလ: လာမည့် ၄ ပတ်မှ ၈ ပတ်အတွင်း ထူးခြားသော အခွင့်အလမ်း သို့မဟုတ် အသိအမှတ်ပြုမှု ရရှိပါလိမ့်မည်။`
      };
    } else if (pileId === 2) { // Obsidian in Career
      return {
        en: `🛡️ Career Reading: Pile 2 — Obsidian (Overcoming Workplace Politics & Negotiation)

1. Professional Trajectory:
You are clearing out work-related stagnation or unfair workloads. It is time to advocate for your market worth, negotiate better terms, or exit dead-end environments.

2. Action Steps:
• Stand firm on your salary and compensation negotiations.
• Document your achievements systematically.
• Timeline: Critical contract/role breakthrough within 3 to 5 weeks.`,
        my: `🛡️ အလုပ်အကိုင် ဟောစာတမ်း: အုပ်စု ၂ — ညိုမှောင်သလင်း (လုပ်ငန်းခွင် အတားအဆီးကျော်လွှားခြင်းနှင့် ညှိနှိုင်းမှု)

၁။ လုပ်ငန်းခွင် အခြေအနေ သုံးသပ်ချက်:
မမျှတသော တာဝန်ယူရမှုများနှင့် လုပ်ငန်းခွင် မသမာမှုများကို ကျော်လွှားရမည့် အချိန်ဖြစ်သည်။ သင့်ထိုက်တန်သော အခွင့်အရေးနှင့် လုပ်ခလစာကို ရဲဝင့်စွာ တောင်းဆိုရမည်။

၂။ လက်တွေ့ ဆောင်ရွက်ချက်:
• မိမိ၏ လုပ်ဆောင်ချက်များကို စနစ်တကျ မှတ်တမ်းတင်ပြီး ခိုင်မာစွာ တင်ပြပါ။
• တိုးတက်မှုမရှိသော လုပ်ငန်းခွင်တွင် တွန့်ဆုတ်မနေဘဲ အသစ်ကို ရှာဖွေပါ။
• ခန့်မှန်းကာလ: လာမည့် ၃ ပတ်မှ ၅ ပတ်အတွင်း အခွင့်အလမ်း အလှည့်အပြောင်း ရရှိပါလိမ့်မည်။`
      };
    } else if (pileId === 3) { // Sunstone in Career
      return {
        en: `☀️ Career Reading: Pile 3 — Sunstone (Financial Abundance & Commercial Success)

1. Professional Trajectory:
Sunstone brings high-voltage commercial vitality. Side hustles, sales, promotions, and entrepreneurial ventures are favored with strong financial returns.

2. Action Steps:
• Launch public-facing campaigns, showcase your products/services boldly.
• Radiate positive enthusiasm in interviews and client pitches.
• Timeline: Substantial financial/contract victory within 2 to 4 weeks.`,
        my: `☀️ အလုပ်အကိုင် ဟောစာတမ်း: အုပ်စု ၃ — နေရောင်သလင်း (ငွေကြေးကြွယ်ဝမှုနှင့် စီးပွားအောင်မြင်မှု)

၁။ လုပ်ငန်းခွင် အခြေအနေ သုံးသပ်ချက်:
စီးပွားရေး၊ အရောင်းအဝယ်၊ ရာထူးတိုးခြင်းနှင့် ငွေကြေးဝင်လမ်းများ ပွင့်လန်းလာမည့် အလွန်အားကောင်းသော စွမ်းအင်ဖြစ်ပါသည်။

၂။ လက်တွေ့ ဆောင်ရွက်ချက်:
• မိမိ၏ လုပ်ငန်း/ဝန်ဆောင်မှုများကို သတ္တိရှိရှိ လူအများသိအောင် ကြော်ငြာပါ။
• အင်တာဗျူးများနှင့် အစည်းအဝေးများတွင် တက်ကြွရဲရင့်စွာ တင်ပြပါ။
• ခန့်မှန်းကာလ: လာမည့် ၂ ပတ်မှ ၄ ပတ်အတွင်း သိသာထင်ရှားသော ငွေကြေးအကျိုးအမြတ် ရရှိပါလိမ့်မည်။`
      };
    } else { // Jade in Career
      return {
        en: `🌿 Career Reading: Pile 4 — Jade (Sustainable Wealth & Institutional Growth)

1. Professional Trajectory:
Jade provides grounded stability and compounding growth. Long-term investments, steady career ascents, and institutional prestige are building permanent momentum.

2. Action Steps:
• Focus on disciplined consistency, client retention, and high-quality craft.
• Save and invest intelligently for compounded returns.
• Timeline: Solid institutional elevation across the next 1 to 2 months.`,
        my: `🌿 အလုပ်အကိုင် ဟောစာတမ်း: အုပ်စု ၄ — ကျောက်စိမ်းသလင်း (ရေရှည်ကြွယ်ဝမှုနှင့် လုပ်ငန်းခိုင်မာခြင်း)

၁။ လုပ်ငန်းခွင် အခြေအနေ သုံးသပ်ချက်:
ကျောက်စိမ်းသည် ရေရှည်တည်တံ့သော စီးပွားဥစ္စာ၊ တည်ငြိမ်သောအလုပ်အကိုင်နှင့် လုပ်ငန်းဂုဏ်သိက္ခာ မြင့်တက်လာခြင်းကို ဆောင်ကြဉ်းပေးပါသည်။

၂။ လက်တွေ့ ဆောင်ရွက်ချက်:
• လုပ်ငန်းအရည်အသွေးကို စဉ်ဆက်မပြတ် ထိန်းသိမ်းပြီး ဖောက်သည်များနှင့် ရေရှည်ဆက်ဆံရေး တည်ဆောက်ပါ။
• ငွေကြေးကို ပညာရှိရှိ စုဆောင်းရင်းနှီးမြှုပ်နှံပါ။
• ခန့်မှန်းကာလ: လာမည့် ၁ လမှ ၂ လအတွင်း အခြေခံခိုင်မာသော အောင်မြင်မှု ရရှိပါလိမ့်မည်။`
      };
    }
  }

  // 3. NEXT 30 DAYS CATEGORY
  if (cat.includes('next30') || cat.includes('၃၀') || cat.includes('days')) {
    if (pileId === 1) { // Amethyst
      return {
        en: `🔮 30-Day Forecast: Pile 1 — Amethyst (Mental Clarity & Major Realization)

• Days 1–10: Shedding mental confusion; sudden clarity regarding a lingering puzzle.
• Days 11–20: Making an inspired decision; establishing a healthy new daily routine.
• Days 21–30: Witnessing the rewarding results of trusting your quiet intuition.`,
        my: `🔮 ရှေ့ဆက်မည့် ရက် ၃၀ ကြိုတင်ဟောစာတမ်း: အုပ်စု ၁ — အမဲသစ်သလင်း

• ရက် ၁ မှ ၁၀: စိတ်ရှုပ်ထွေးမှုများ ကင်းစင်သွားပြီး မဖြေရှင်းနိုင်သော ပြဿနာတစ်ခုအတွက် အဖြေရရှိခြင်း။
• ရက် ၁၁ မှ ၂၀: မှန်ကန်သော ဆုံးဖြတ်ချက်တစ်ခု ချမှတ်နိုင်ပြီး နေ့စဉ်အလေ့အကျင့်သစ်များ တည်ဆောက်နိုင်ခြင်း။
• ရက် ၂၁ မှ ၃၀: ပင်ကိုယ်အသိဉာဏ်ကို ယုံကြည်ခဲ့မှုကြောင့် ကျေနပ်ဖွယ် ရလဒ်ကောင်းများ စတင်ခံစားရခြင်း။`
      };
    } else if (pileId === 2) { // Obsidian
      return {
        en: `🛡️ 30-Day Forecast: Pile 2 — Obsidian (Decisive Breakthrough & Boundary Mastery)

• Days 1–10: Clearing out energetic deadweight and ending draining obligations.
• Days 11–20: Establishing unbreakable boundaries; reclaiming your time and energy.
• Days 21–30: Stepping into authentic personal power and respected authority.`,
        my: `🛡️ ရှေ့ဆက်မည့် ရက် ၃၀ ကြိုတင်ဟောစာတမ်း: အုပ်စု ၂ — ညိုမှောင်သလင်း

• ရက် ၁ မှ ၁၀: စိတ်ပင်ပန်းစေသော အရာများကို ဖယ်ရှားပြီး မလိုအပ်သော တာဝန်များကို ရပ်တန့်ခြင်း။
• ရက် ၁၁ မှ ၂၀: ခိုင်မာသော စည်းမျဉ်းများ သတ်မှတ်နိုင်ပြီး ကိုယ်ပိုင်အချိန်နှင့် စွမ်းအင်ကို ပြန်လည်ရယူခြင်း။
• ရက် ၂၁ မှ ၃၀: အခြားသူများ၏ လေးစားမှုကို အပြည့်အဝ ရရှိပြီး မိမိကိုယ်ကို အားကိုးနိုင်သော ခွန်အားသစ် ရရှိခြင်း။`
      };
    } else if (pileId === 3) { // Sunstone
      return {
        en: `☀️ 30-Day Forecast: Pile 3 — Sunstone (Burst of Vitality & Joyous Milestone)

• Days 1–10: A notable surge in physical energy, motivation, and positive social invitations.
• Days 11–20: A celebratory breakthrough or financial/creative win.
• Days 21–30: Radiating radiant confidence; inspiring those in your circle.`,
        my: `☀️ ရှေ့ဆက်မည့် ရက် ၃၀ ကြိုတင်ဟောစာတမ်း: အုပ်စု ၃ — နေရောင်သလင်း

• ရက် ၁ မှ ၁၀: ကိုယ်ခန္ဓာနှင့် စိတ်ဓာတ်ခွန်အား တက်ကြွလာပြီး ပျော်ရွှင်ဖွယ် ဖိတ်ခေါ်မှုများ ရရှိခြင်း။
• ရက် ၁၁ မှ ၂၀: အောင်ပွဲတစ်ခု သို့မဟုတ် ငွေကြေး/ဖန်တီးမှုဆိုင်ရာ ထူးခြားသော အောင်မြင်မှု ရရှိခြင်း။
• ရက် ၂၁ မှ ၃၀: မိမိကိုယ်ကို အပြည့်အဝ ယုံကြည်မှုရှိလာပြီး ပတ်ဝန်းကျင်ကို စိတ်ဓာတ်ခွန်အား ပေးစွမ်းနိုင်ခြင်း။`
      };
    } else { // Jade
      return {
        en: `🌿 30-Day Forecast: Pile 4 — Jade (Steady Abundance & Organic Healing)

• Days 1–10: Emotional restoration and feeling deeply grounded.
• Days 11–20: A tangible green light in finances, home life, or health.
• Days 21–30: Enjoying peaceful harmony and flourishing new beginnings.`,
        my: `🌿 ရှေ့ဆက်မည့် ရက် ၃၀ ကြိုတင်ဟောစာတမ်း: အုပ်စု ၄ — ကျောက်စိမ်းသလင်း

• ရက် ၁ မှ ၁၀: စိတ်ခံစားချက်များ ပြန်လည်တည်ငြိမ်လာပြီး နွေးထွေးအေးချမ်းမှု ခံစားရခြင်း။
• ရက် ၁၁ မှ ၂၀: ငွေကြေး၊ မိသားစု သို့မဟုတ် ကျန်းမာရေးတွင် သိသာသော သတင်းကောင်း ရရှိခြင်း။
• ရက် ၂၁ မှ ၃၀: အေးချမ်းသာယာသော ဘဝသစ်နှင့် အသီးအပွင့်များ စတင်ခံစားရခြင်း။`
      };
    }
  }

  // 4. GENERAL GUIDANCE CATEGORY (Default)
  if (pileId === 1) { // Amethyst
    return {
      en: `🔮 General Guidance: Pile 1 — Amethyst (Intuition & Deep Clarity)

1. Core Spiritual Message:
Pile 1 indicates that your inner wisdom is calling for silent reflection. Stop looking outside for approval; the compass is already pointing in the right direction within you.

2. Practical Suggestions:
• Meditate, journal, and unplug from unnecessary digital noise.
• Trust your first instinct in conversations and decision points.

3. Energy Timeline:
A major fog will lift completely within 2 to 3 weeks.`,
      my: `🔮 အထွေထွေ လမ်းညွှန်ချက်: အုပ်စု ၁ — အမဲသစ်သလင်း (ပင်ကိုယ်အသိနှင့် ကြည်လင်မှု)

၁။ အတွင်းစိတ် အဓိက လမ်းညွှန်ချက်:
အုပ်စု ၁ သည် သင့်အတွင်းစိတ် ပင်ကိုယ်အသိဉာဏ်ကို ဦးစားပေးရန် အချိန်တန်ပြီဖြစ်ကြောင်း ဖော်ပြနေပါသည်။ အဖြေများသည် သင့်စိတ်၏ တိတ်ဆိတ်အေးချမ်းမှုထဲတွင် ရှိနှင့်ပြီး ဖြစ်ပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များ:
• တိတ်ဆိတ်စွာ အနားယူပါ၊ ဒစ်ဂျစ်တယ် ဆူညံသံများကို လျှော့ချပါ။
• ဆုံးဖြတ်ချက်များတွင် သင့်ပထမဆုံး ပင်ကိုယ်ခံစားချက်ကို ယုံကြည်ပါ။

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၂ ပတ်မှ ၃ ပတ်အတွင်း ရှုပ်ထွေးမှုများ ကင်းစင်သွားပါလိမ့်မည်။`
    };
  } else if (pileId === 2) { // Obsidian
    return {
      en: `🛡️ General Guidance: Pile 2 — Obsidian (Protection & Grounded Truth)

1. Core Spiritual Message:
Pile 2 represents powerful energetic clearing. You are casting off old doubts and people-pleasing tendencies to stand solidly in your truth.

2. Practical Suggestions:
• Say "no" to draining commitments without guilt.
• Demand clarity in ambiguous situations.

3. Energy Timeline:
A wave of unshakable self-respect anchors within 3 to 4 weeks.`,
      my: `🛡️ အထွေထွေ လမ်းညွှန်ချက်: အုပ်စု ၂ — ညိုမှောင်သလင်း (ကာကွယ်မှုနှင့် အမှန်တရား)

၁။ အတွင်းစိတ် အဓိက လမ်းညွှန်ချက်:
အုပ်စု ၂ သည် မလိုအပ်သော သံသယများနှင့် သူတစ်ပါးစိတ်တိုင်းကျ လိုက်လျောနေမှုများကို စွန့်လွှတ်ရမည့် အချိန်ဖြစ်ကြောင်း ဖော်ပြနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များ:
• စိတ်ပင်ပန်းစေသော ကိစ္စရပ်များကို အားမနာတမ်း ငြင်းပယ်ပါ။
• မသေချာသော အခြေအနေများတွင် ရှင်းလင်းပြတ်သားမှုကို တောင်းဆိုပါ။

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၃ ပတ်မှ ၄ ပတ်အတွင်း ကြီးမားသော လွတ်လပ်မှုနှင့် ခွန်အား ရရှိပါလိမ့်မည်။`
    };
  } else if (pileId === 3) { // Sunstone
    return {
      en: `☀️ General Guidance: Pile 3 — Sunstone (Vitality, Joy & Solar Radiance)

1. Core Spiritual Message:
Pile 3 activates your solar plexus chakra. You are stepping into a radiant season of confidence, joyful expression, and renewed optimism.

2. Practical Suggestions:
• Pursue creative hobbies that bring genuine laughter.
• Celebrate your small and large wins every single day.

3. Energy Timeline:
Expect joyful serendipity and breakthroughs within 2 to 3 weeks.`,
      my: `☀️ အထွေထွေ လမ်းညွှန်ချက်: အုပ်စု ၃ — နေရောင်သလင်း (စွမ်းအင်၊ ပျော်ရွှင်မှုနှင့် တောက်ပမှု)

၁။ အတွင်းစိတ် အဓိက လမ်းညွှန်ချက်:
အုပ်စု ၃ သည် သင့်ဘဝထဲသို့ တက်ကြွလန်းဆန်းသော စွမ်းအင်၊ ယုံကြည်မှုနှင့် အကောင်းမြင်စိတ်များ အပြည့်အဝ ဝင်ရောက်လာမည့် အချိန်ဖြစ်ကြောင်း ဖော်ပြပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များ:
• သင့်အား အမှန်တကယ် ပျော်ရွှင်စေသော ဖန်တီးမှုများကို လုပ်ဆောင်ပါ။
• နေ့စဉ် အောင်မြင်မှု သေးသေးလေးများကိုပါ တန်ဖိုးထား ဂုဏ်ယူပါ။

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၂ ပတ်မှ ၃ ပတ်အတွင်း ဝမ်းသာကြည်နူးဖွယ် သတင်းကောင်းများ ရရှိပါလိမ့်မည်။`
    };
  } else { // Jade
    return {
      en: `🌿 General Guidance: Pile 4 — Jade (Renewal, Abundance & Organic Growth)

1. Core Spiritual Message:
Pile 4 invites holistic restoration. Like nature in springtime, new opportunities are gently budding beneath the surface.

2. Practical Suggestions:
• Spend time in nature and care for your physical well-being.
• Plant seeds of good intentions with patient consistency.

3. Energy Timeline:
Tangible abundance and peaceful clarity across the next 4 to 6 weeks.`,
      my: `🌿 အထွေထွေ လမ်းညွှန်ချက်: အုပ်စု ၄ — ကျောက်စိမ်းသလင်း (ပြန်လည်သစ်လွင်မှု၊ ကြွယ်ဝမှုနှင့် ရှင်သန်မှု)

၁။ အတွင်းစိတ် အဓိက လမ်းညွှန်ချက်:
အုပ်စု ၄ သည် သင့်ဘဝတစ်ခုလုံး ပြန်လည်လန်းဆန်းစိုပြေလာပြီး အခွင့်အလမ်းသစ်များ တိတ်တဆိတ် စတင်ပေါက်ဖွားလာပြီဖြစ်ကြောင်း ညွှန်ပြနေပါသည်။

၂။ လက်တွေ့ အကြံပြုချက်များ:
• သဘာဝတရားနှင့် ထိတွေ့ပြီး ကိုယ်စိတ်နှစ်ပါး ကျန်းမာရေးကို ဂရုစိုက်ပါ။
• စိတ်ရှည်သည်းခံစွာဖြင့် ကောင်းမွန်သော အလေ့အကျင့်များကို ဆက်လက်လုပ်ဆောင်ပါ။

၃။ ခန့်မှန်း အချိန်ကာလ:
လာမည့် ၄ ပတ်မှ ၆ ပတ်အတွင်း အေးချမ်းကြွယ်ဝသော အသီးအပွင့်များ ခံစားရပါလိမ့်မည်။`
    };
  }
}
