export interface TarotCardData {
  id: string;
  name: {
    en: string;
    my: string;
  };
  imagePlaceholder: string;
  meaning: {
    en: string;
    my: string;
  };
}

export const MAJOR_ARCANA: TarotCardData[] = [
  { 
    id: "0", 
    name: { en: "The Fool", my: "အရူး (The Fool)" }, 
    imagePlaceholder: "🃏",
    meaning: {
      en: "New beginnings, optimism, trust in life, unlimited potential, and spontaneous adventure.",
      my: "အစပြုခြင်းသစ်များ၊ အကောင်းမြင်စိတ်၊ စွန့်စားမှု၊ အကန့်အသတ်မရှိသော အလားအလာများနှင့် အပြစ်ကင်းစင်မှု။"
    }
  },
  { 
    id: "1", 
    name: { en: "The Magician", my: "မျက်လှည့်ဆရာ (The Magician)" }, 
    imagePlaceholder: "🪄",
    meaning: {
      en: "Manifestation, willpower, desire, creation, resourcefulness, and tapping into spiritual power.",
      my: "ဆန္ဒများပြည့်ဝခြင်း၊ စိတ်စွမ်းအား၊ ဖန်တီးနိုင်စွမ်း၊ အရင်းအမြစ်ပြည့်စုံမှုနှင့် လက်တွေ့အကောင်အထည်ဖော်မှု။"
    }
  },
  { 
    id: "2", 
    name: { en: "The High Priestess", my: "ယဇ်ပုရောဟိတ်မ (The High Priestess)" }, 
    imagePlaceholder: "📜",
    meaning: {
      en: "Intuition, sacred knowledge, divine feminine, secrets, and listening to the subconscious mind.",
      my: "ပင်ကိုယ်သိစိတ်၊ လျှို့ဝှက်ချက်များ၊ ထူးခြားသောအသိပညာ၊ အတွင်းစိတ်လမ်းညွှန်မှုနှင့် တိတ်ဆိတ်စွာစောင့်ကြည့်ခြင်း။"
    }
  },
  { 
    id: "3", 
    name: { en: "The Empress", my: "ဧကရီ (The Empress)" }, 
    imagePlaceholder: "🌸",
    meaning: {
      en: "Abundance, creativity, nature, fertility, nurturing, and experiencing physical pleasures.",
      my: "ပေါကြွယ်ဝမှု၊ ဖန်တီးမှု၊ သဘာဝတရား၊ သားသမီးရတနာနှင့် နွေးထွေးစွာစောင့်ရှောက်မှု။"
    }
  },
  { 
    id: "4", 
    name: { en: "The Emperor", my: "ဧကရာဇ် (The Emperor)" }, 
    imagePlaceholder: "👑",
    meaning: {
      en: "Authority, structure, solid foundation, protector, logical control, and father figure.",
      my: "လုပ်ပိုင်ခွင့်အာဏာ၊ စနစ်တကျရှိမှု၊ ခိုင်မာသောအခြေခံ၊ ကာကွယ်စောင့်ရှောက်သူနှင့် ယုတ္တိရှိရှိထိန်းချုပ်မှု။"
    }
  },
  { 
    id: "5", 
    name: { en: "The Hierophant", my: "ဘုန်းတော်ကြီး (The Hierophant)" }, 
    imagePlaceholder: "🗝️",
    meaning: {
      en: "Tradition, social rules, spiritual wisdom, seeking spiritual guides, and institutions.",
      my: "ရိုးရာဓလေ့ထုံးတမ်း၊ လူမှုစည်းကမ်းများ၊ ဝိညာဉ်ရေးရာအသိပညာ၊ သင်ကြားပြသမှုနှင့် လမ်းညွှန်မှု။"
    }
  },
  { 
    id: "6", 
    name: { en: "The Lovers", my: "ချစ်သူများ (The Lovers)" }, 
    imagePlaceholder: "💖",
    meaning: {
      en: "Harmonious relationships, love, shared values, important choices, and inner alignment.",
      my: "သဟဇာတဖြစ်သောဆက်ဆံရေးများ၊ ချစ်ခြင်းမေတ္တာ၊ တန်ဖိုးထားမှုများမျှဝေခြင်းနှင့် အရေးကြီးသောရွေးချယ်မှုများ။"
    }
  },
  { 
    id: "7", 
    name: { en: "The Chariot", my: "စစ်ရထား (The Chariot)" }, 
    imagePlaceholder: "🏇",
    meaning: {
      en: "Willpower, determination, victory over obstacles, focused action, and self-assertion.",
      my: "စိတ်ဓာတ်စွမ်းအား၊ စိတ်ပိုင်းဖြတ်မှု၊ အတားအဆီးများကိုကျော်လွှားပြီးရရှိသောအောင်ပွဲနှင့် တက်ကြွလှုပ်ရှားမှု။"
    }
  },
  { 
    id: "8", 
    name: { en: "Strength", my: "ခွန်အား (Strength)" }, 
    imagePlaceholder: "🦁",
    meaning: {
      en: "Inner fortitude, courage, patience, compassion, quiet influence, and taming animal instincts.",
      my: "အတွင်းစိတ်ခွန်အား၊ သတ္တိ၊ သည်းခံခြင်း၊ ကရုဏာတရားနှင့် ကိုယ့်ကိုယ်ကိုယ်ထိန်းချုပ်နိုင်စွမ်း။"
    }
  },
  { 
    id: "9", 
    name: { en: "The Hermit", my: "ရသေ့ (The Hermit)" }, 
    imagePlaceholder: "🏮",
    meaning: {
      en: "Inner guidance, soul-searching, isolation, meditation, self-reflection, and inner truth.",
      my: "အတွင်းစိတ်ရှာဖွေခြင်း၊ ဆိတ်ငြိမ်မှု၊ တရားထိုင်ခြင်း၊ ကိုယ့်ကိုယ်ကိုယ်ပြန်လည်ဆန်းစစ်ခြင်းနှင့် ဉာဏ်အလင်းရရှိခြင်း။"
    }
  },
  { 
    id: "10", 
    name: { en: "Wheel of Fortune", my: "ကံကြမ္မာဘီး (Wheel of Fortune)" }, 
    imagePlaceholder: "🎡",
    meaning: {
      en: "Good luck, destiny, change, life cycles, critical turning points, and universal forces.",
      my: "ကံကောင်းခြင်း၊ ကံကြမ္မာပြောင်းလဲခြင်း၊ ဘဝသံသရာ၊ လှည့်ကွက်များနှင့် စကြဝဠာ၏စွမ်းအားများ။"
    }
  },
  { 
    id: "11", 
    name: { en: "Justice", my: "တရားမျှတခြင်း (Justice)" }, 
    imagePlaceholder: "⚖️",
    meaning: {
      en: "Fairness, truth, law, balance, cause and effect (karma), and clear consequences.",
      my: "တရားမျှတမှု၊ အမှန်တရား၊ ဥပဒေ၊ ဟန်ချက်ညီမှု၊ ကံ-ကံ၏အကျိုးနှင့် မျှတသောဆုံးဖြတ်ချက်များ။"
    }
  },
  { 
    id: "12", 
    name: { en: "The Hanged Man", my: "ကြိုးဆွဲချခံရသူ (The Hanged Man)" }, 
    imagePlaceholder: "🙃",
    meaning: {
      en: "New perspectives, sacrifice, letting go, patience, waiting, and temporary suspension.",
      my: "အမြင်သစ်များရရှိခြင်း၊ စွန့်လွှတ်အနစ်နာခံခြင်း၊ သည်းခံစောင့်ဆိုင်းခြင်းနှင့် ဘဝကို ခေတ္တရပ်နားဆန်းစစ်ခြင်း။"
    }
  },
  { 
    id: "13", 
    name: { en: "Death", my: "သေမင်း (Death)" }, 
    imagePlaceholder: "💀",
    meaning: {
      en: "Endings, profound transformation, transition, letting go of the old to welcome the new.",
      my: "အဆုံးသတ်များ၊ ကြီးမားသောဘဝအပြောင်းအလဲ၊ အသွင်ကူးပြောင်းခြင်းနှင့် အဟောင်းကိုစွန့်၍ အသစ်ကိုကြိုဆိုခြင်း။"
    }
  },
  { 
    id: "14", 
    name: { en: "Temperance", my: "ချင့်ချိန်ခြင်း (Temperance)" }, 
    imagePlaceholder: "🍶",
    meaning: {
      en: "Balance, moderation, patience, blending forces, alchemy, and peaceful path.",
      my: "မျှတခြင်း၊ ချင့်ချိန်ခြင်း၊ သည်းခံခြင်း၊ စိတ်ရှည်မှုနှင့် ကွဲပြားသောစွမ်းအားများကို သဟဇာတဖြစ်စေခြင်း။"
    }
  },
  { 
    id: "15", 
    name: { en: "The Devil", my: "မကောင်းဆိုးဝါး (The Devil)" }, 
    imagePlaceholder: "😈",
    meaning: {
      en: "Addiction, material ties, shadow self, feeling restricted, and illusion of bondage.",
      my: "စွဲလမ်းမှု၊ ရုပ်ဝတ္ထုအနှောင်အဖွဲ့၊ ပိတ်မိနေသလိုခံစားရခြင်းနှင့် ကိုယ်ပိုင်အရိပ်မည်းများကို ရင်ဆိုင်ရခြင်း။"
    }
  },
  { 
    id: "16", 
    name: { en: "The Tower", my: "ရဲတိုက် (The Tower)" }, 
    imagePlaceholder: "🌩️",
    meaning: {
      en: "Sudden collapse, chaos, revelation, breaking down old structures, and ultimate awakening.",
      my: "ရုတ်တရက်ပျက်စီးခြင်း၊ ကမောက်ကမဖြစ်မှု၊ အမှန်တရားပေါ်ပေါက်ခြင်းနှင့် အခြေခံအုတ်မြစ်ဟောင်းများပြိုလဲခြင်း။"
    }
  },
  { 
    id: "17", 
    name: { en: "The Star", my: "ကြယ် (The Star)" }, 
    imagePlaceholder: "⭐",
    meaning: {
      en: "Hope, faith, healing, spiritual guidance, tranquility, and divine protection.",
      my: "မျှော်လင့်ချက်၊ ယုံကြည်ချက်၊ စိတ်ဝိညာဉ်ပြန်လည်ကျန်းမာလာခြင်း၊ ငြိမ်းချမ်းမှုနှင့် ထာဝရအလင်းရောင်။"
    }
  },
  { 
    id: "18", 
    name: { en: "The Moon", my: "လ (The Moon)" }, 
    imagePlaceholder: "🌕",
    meaning: {
      en: "Illusion, fear, anxiety, vivid dreams, listening to subconscious mind, and hidden truths.",
      my: "လှည့်စားမှုများ၊ ကြောက်ရွံ့စိုးရိမ်မှု၊ အိမ်မက်ဆန်းများ၊ မရေရာမှုနှင့် ဖုံးကွယ်ထားသောအရာများ။"
    }
  },
  { 
    id: "19", 
    name: { en: "The Sun", my: "နေ (The Sun)" }, 
    imagePlaceholder: "☀️",
    meaning: {
      en: "Joy, success, celebration, warmth, vitality, clear truth, and ultimate abundance.",
      my: "ပျော်ရွှင်မှု၊ အောင်မြင်မှု၊ ပျော်ပွဲရွှင်ပွဲ၊ တက်ကြွမှု၊ ရှင်းလင်းပြတ်သားသောအမှန်တရားနှင့် ကံကောင်းခြင်း။"
    }
  },
  { 
    id: "20", 
    name: { en: "Judgement", my: "တရားစီရင်ခြင်း (Judgement)" }, 
    imagePlaceholder: "📯",
    meaning: {
      en: "Calling, rebirth, absolution, evaluating past deeds, and major life decisions.",
      my: "ဝိညာဉ်ရေးရာနှိုးဆော်သံ၊ ဘဝအသစ်ပြန်လည်စတင်ခြင်း၊ ခွင့်လွှတ်ခြင်းနှင့် ကြီးမားသောဆုံးဖြတ်ချက်များ။"
    }
  },
  { 
    id: "21", 
    name: { en: "The World", my: "ကမ္ဘာ (The World)" }, 
    imagePlaceholder: "🌎",
    meaning: {
      en: "Completion, integration, travel, success, fulfillment, and harmony with the universe.",
      my: "ပြီးပြည့်စုံခြင်း၊ အောင်မြင်မှု၊ ခရီးသွားလာခြင်း၊ ပြည့်စုံအေးချမ်းခြင်းနှင့် စကြဝဠာနှင့်တစ်သားတည်းဖြစ်ခြင်း။"
    }
  }
];

export const MINOR_ARCANA: TarotCardData[] = [
  // WANDS (Passion, Inspiration, Willpower)
  {
    id: "w1",
    name: { en: "Ace of Wands", my: "တုတ်အေ့စ် (Ace of Wands)" },
    imagePlaceholder: "🪄",
    meaning: {
      en: "Inspiration, creative spark, new passion, raw potential, courage to start anew.",
      my: "စိတ်ကူးစိတ်သန်းသစ်၊ ဖန်တီးမှုလှုံ့ဆော်မှု၊ စိတ်အားထက်သန်မှုအသစ်နှင့် လုပ်ဆောင်ရန်အရှိန်ရလာခြင်း။"
    }
  },
  {
    id: "w2",
    name: { en: "Two of Wands", my: "တုတ်နှစ်ချောင်း (Two of Wands)" },
    imagePlaceholder: "🪄🪄",
    meaning: {
      en: "Planning, future discovery, making choices, stepping out of comfort zones.",
      my: "အနာဂတ်အတွက်စီစဉ်ခြင်း၊ စူးစမ်းရှာဖွေခြင်း၊ ရွေးချယ်မှုများပြုလုပ်ခြင်းနှင့် နယ်ပယ်သစ်ချဲ့ထွင်ခြင်း။"
    }
  },
  {
    id: "w3",
    name: { en: "Three of Wands", my: "တုတ်သုံးချောင်း (Three of Wands)" },
    imagePlaceholder: "🪄🪄🪄",
    meaning: {
      en: "Expansion, foresight, overseas opportunities, ships coming in, early success.",
      my: "လုပ်ငန်းချဲ့ထွင်ခြင်း၊ ကောင်းမွန်သောအလားအလာများ၊ နိုင်ငံခြားအခွင့်အလမ်းများနှင့် စောင့်ဆိုင်းခြင်း၏အောင်မြင်မှု။"
    }
  },
  {
    id: "w4",
    name: { en: "Four of Wands", my: "တုတ်လေးချောင်း (Four of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄",
    meaning: {
      en: "Celebration, happy home, harmony, homecoming, solid foundations, safety.",
      my: "ပျော်ပွဲရွှင်ပွဲ၊ ပျော်ရွှင်စရာမိသားစု၊ သဟဇာတဖြစ်မှု၊ အခြေချနေထိုင်မှုနှင့် အောင်မြင်မှုကို ဂုဏ်ပြုခြင်း။"
    }
  },
  {
    id: "w5",
    name: { en: "Five of Wands", my: "တုတ်ငါးချောင်း (Five of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄🪄",
    meaning: {
      en: "Competition, minor conflicts, rivalry, brainstorming differences, creative tension.",
      my: "ယှဉ်ပြိုင်မှု၊ သဘောထားကွဲလွဲမှုများ၊ သဘောကွဲလွဲခြင်းနှင့် တိုးတက်မှုအတွက် အားပြိုင်ရခြင်း။"
    }
  },
  {
    id: "w6",
    name: { en: "Six of Wands", my: "တုတ်ခြောက်ချောင်း (Six of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄🪄🪄",
    meaning: {
      en: "Victory, public recognition, applause, pride, confidence, successful outcomes.",
      my: "အောင်ပွဲ၊ လူထု၏အသိအမှတ်ပြုခြင်းခံရခြင်း၊ ဂုဏ်ယူဝံ့ကြွားမှုနှင့် အောင်မြင်စွာပြီးဆုံးခြင်း။"
    }
  },
  {
    id: "w7",
    name: { en: "Seven of Wands", my: "တုတ်ခုနစ်ချောင်း (Seven of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄🪄🪄🪄",
    meaning: {
      en: "Defensiveness, courage in adversity, protecting your values, standing strong.",
      my: "ခုခံကာကွယ်ခြင်း၊ စိန်ခေါ်မှုများကို ရဲရဲဝံ့ဝံ့ရင်ဆိုင်ခြင်း၊ ကိုယ်ပိုင်ရပ်တည်ချက်ကို ထိန်းသိမ်းခြင်း။"
    }
  },
  {
    id: "w8",
    name: { en: "Eight of Wands", my: "တုတ်ရှစ်ချောင်း (Eight of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄🪄🪄🪄🪄",
    meaning: {
      en: "Rapid progress, quick communication, travel, sudden momentum, alignment.",
      my: "လျင်မြန်စွာတိုးတက်ခြင်း၊ သတင်းစကားများရရှိခြင်း၊ ခရီးသွားလာရခြင်းနှင့် အရှိန်အဟုန်ရခြင်း။"
    }
  },
  {
    id: "w9",
    name: { en: "Nine of Wands", my: "တုတ်ကိုးချောင်း (Nine of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄🪄🪄🪄🪄🪄",
    meaning: {
      en: "Resilience, stamina, near completion, guarding against fatigue, final push.",
      my: "ဇွဲလုံ့လရှိမှု၊ နောက်ဆုံးစိန်ခေါ်မှုကို ရင်ဆိုင်ရန်အသင့်ရှိခြင်း၊ ပန်းတိုင်နီးကပ်လာခြင်း။"
    }
  },
  {
    id: "w10",
    name: { en: "Ten of Wands", my: "တုတ်တစ်ဆယ် (Ten of Wands)" },
    imagePlaceholder: "🪄🪄🪄🪄🪄🪄🪄🪄🪄🪄",
    meaning: {
      en: "Heavy burdens, over-commitment, hard work, stress, need to delegate tasks.",
      my: "ဝန်ထုပ်ဝန်ပိုးများခြင်း၊ ပင်ပန်းနွမ်းနယ်ခြင်း၊ တာဝန်ကြီးလေးခြင်းနှင့် အလုပ်များလွန်းခြင်း။"
    }
  },

  // CUPS (Emotions, Love, Intuition)
  {
    id: "c1",
    name: { en: "Ace of Cups", my: "ခွက်အေ့စ် (Ace of Cups)" },
    imagePlaceholder: "🏆",
    meaning: {
      en: "Overflowing love, emotional rebirth, spiritual connection, pure joy, compassion.",
      my: "မေတ္တာတရားလျှံထွက်ခြင်း၊ ခံစားချက်အသစ်များနိုးထခြင်း၊ ဝမ်းမြောက်ခြင်းနှင့် ပေါင်းသင်းဆက်ဆံရေးသစ်။"
    }
  },
  {
    id: "c2",
    name: { en: "Two of Cups", my: "ခွက်နှစ်ခွက် (Two of Cups)" },
    imagePlaceholder: "🏆🏆",
    meaning: {
      en: "Mutual attraction, partnership, deep connection, friendship, compromise.",
      my: "အပြန်အလှန်ဆွဲဆောင်မှု၊ ရင်းနှီးသောပူးပေါင်းမှု၊ ချစ်ကြည်ရင်းနှီးမှုနှင့် သဟဇာတဖြစ်ခြင်း။"
    }
  },
  {
    id: "c3",
    name: { en: "Three of Cups", my: "ခွက်သုံးခွက် (Three of Cups)" },
    imagePlaceholder: "🏆🏆🏆",
    meaning: {
      en: "Celebration, close friendship, support system, social gathering, community, joy.",
      my: "စုပေါင်းအောင်ပွဲခံခြင်း၊ သူငယ်ချင်းကောင်းများ၊ ပျော်ရွှင်ဖွံ့ဖြိုးခြင်းနှင့် ဝိုင်းဝန်းကူညီမှု။"
    }
  },
  {
    id: "c4",
    name: { en: "Four of Cups", my: "ခွက်လေးခွက် (Four of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆",
    meaning: {
      en: "Apathy, discontent, missed opportunities, contemplation, withdrawal, stagnation.",
      my: "စိတ်ပျက်ငြီးငွေ့ခြင်း၊ အခွင့်အရေးကို သတိမပြုမိခြင်း၊ အတွင်းစိတ်ဆန္ဒမရှိခြင်း။"
    }
  },
  {
    id: "c5",
    name: { en: "Five of Cups", my: "ခွက်ငါးခွက် (Five of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆🏆",
    meaning: {
      en: "Regret, sorrow, mourning spilt milk, focus on losses, hidden blessings remain.",
      my: "နောင်တရခြင်း၊ ဝမ်းနည်းကြေကွဲခြင်း၊ ဆုံးရှုံးမှုကိုသာအာရုံစိုက်ပြီး ကျန်ရှိသောအခွင့်အလမ်းကို မမြင်ခြင်း။"
    }
  },
  {
    id: "c6",
    name: { en: "Six of Cups", my: "ခွက်ခြောက်ခွက် (Six of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆🏆🏆",
    meaning: {
      en: "Nostalgia, sweet childhood memories, reunion, innocence, sharing gifts, past connections.",
      my: "အတိတ်ကိုလွမ်းဆွတ်ခြင်း၊ ကလေးဘဝအမှတ်တရများ၊ ပြန်လည်ဆုံတွေ့ခြင်းနှင့် စိတ်ရင်းမှန်မေတ္တာ။"
    }
  },
  {
    id: "c7",
    name: { en: "Seven of Cups", my: "ခွက်ခုနစ်ခွက် (Seven of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆🏆🏆🏆",
    meaning: {
      en: "Many choices, illusions, daydreaming, wishful thinking, temptation, lack of focus.",
      my: "ရွေးချယ်စရာများပြားခြင်း၊ ထင်ယောင်ထင်မှားဖြစ်ခြင်း၊ စိတ်ကူးယဉ်မှုနှင့် ဆုံးဖြတ်ရခက်ခြင်း။"
    }
  },
  {
    id: "c8",
    name: { en: "Eight of Cups", my: "ခွက်ရှစ်ခွက် (Eight of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆🏆🏆🏆🏆",
    meaning: {
      en: "Walking away, seeking deeper truth, leaving the past behind, emotional transition.",
      my: "စွန့်ခွာထွက်ခွာခြင်း၊ ပိုမိုမြင့်မားသောအမှန်တရားကိုရှာဖွေခြင်း၊ အဟောင်းကိုထားရစ်ခြင်း။"
    }
  },
  {
    id: "c9",
    name: { en: "Nine of Cups", my: "ခွက်ကိုးခွက် (Nine of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆🏆🏆🏆🏆🏆",
    meaning: {
      en: "Contentment, satisfaction, wish fulfillment, sensory pleasure, personal happiness.",
      my: "ဆန္ဒများပြည့်ဝခြင်း၊ စိတ်ကျေနပ်မှုရရှိခြင်း၊ ဘဝ၏အကောင်းဆုံးပျော်ရွှင်မှုနှင့် ပြည့်စုံခြင်း။"
    }
  },
  {
    id: "c10",
    name: { en: "Ten of Cups", my: "ခွက်တစ်ဆယ် (Ten of Cups)" },
    imagePlaceholder: "🏆🏆🏆🏆🏆🏆🏆🏆🏆🏆",
    meaning: {
      en: "Divine love, perfect alignment, emotional harmony, ultimate family happiness.",
      my: "စစ်မှန်သောပျော်ရွှင်မှု၊ ပြီးပြည့်စုံသောမိသားစုမေတ္တာ၊ သဟဇာတဖြစ်ခြင်းနှင့် အေးချမ်းမှု။"
    }
  },

  // SWORDS (Intellect, Thoughts, Conflict)
  {
    id: "s1",
    name: { en: "Ace of Swords", my: "ဓားအေ့စ် (Ace of Swords)" },
    imagePlaceholder: "🗡️",
    meaning: {
      en: "Mental clarity, breakthrough, raw truth, justice, focus, sharp intellect.",
      my: "ဉာဏ်ပညာပွင့်လင်းခြင်း၊ အမှန်တရားကိုသိမြင်ခြင်း၊ ဆုံးဖြတ်ချက်ပြတ်သားခြင်းနှင့် အောင်မြင်မှုသစ်။"
    }
  },
  {
    id: "s2",
    name: { en: "Two of Swords", my: "ဓားနှစ်စင်း (Two of Swords)" },
    imagePlaceholder: "⚔️",
    meaning: {
      en: "Stalemate, blocked emotions, difficult choices, truce, avoiding decision.",
      my: "ဦးနှောက်နှင့်နှလုံးသား အားပြိုင်ခြင်း၊ ဆုံးဖြတ်ရခက်ခဲခြင်း၊ မရေမရာမှုများကို ရင်ဆိုင်ရခြင်း။"
    }
  },
  {
    id: "s3",
    name: { en: "Three of Swords", my: "ဓားသုံးစင်း (Three of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️",
    meaning: {
      en: "Heartbreak, emotional pain, grief, separation, betrayal, mental conflict.",
      my: "နှလုံးသားကွဲကြေခြင်း၊ ဝမ်းနည်းကြေကွဲမှု၊ ခွဲခွာရခြင်းနှင့် စိတ်ပိုင်းဆိုင်ရာနာကျင်မှု။"
    }
  },
  {
    id: "s4",
    name: { en: "Four of Swords", my: "ဓားလေးစင်း (Four of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Rest, recovery, quiet meditation, stress release, sanctuary, passive phase.",
      my: "အနားယူခြင်း၊ စိတ်ဓာတ်ပြန်လည်စုစည်းခြင်း၊ တရားထိုင်ခြင်းနှင့် ပင်ပန်းနွမ်းနယ်မှုကိုကုသခြင်း။"
    }
  },
  {
    id: "s5",
    name: { en: "Five of Swords", my: "ဓားငါးစင်း (Five of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Empty victory, conflict, betrayal, win at all costs, loss of friendship.",
      my: "ဂုဏ်သိက္ခာမဲ့သောအောင်ပွဲ၊ အငြင်းပွားမှု၊ အချင်းချင်းရန်စောင်ခြင်းနှင့် ရန်လိုမှု။"
    }
  },
  {
    id: "s6",
    name: { en: "Six of Swords", my: "ဓားခြောက်စင်း (Six of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Transition, leaving trouble behind, moving to calmer waters, recovery.",
      my: "ခက်ခဲသောကာလမှ လွတ်မြောက်ခြင်း၊ အခြေအနေကောင်းမွန်ရာသို့ ပြောင်းရွှေ့ခြင်းနှင့် ပြန်လည်နာလန်ထူခြင်း။"
    }
  },
  {
    id: "s7",
    name: { en: "Seven of Swords", my: "ဓားခုနစ်စင်း (Seven of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Deception, stealth, strategy, independence, keeping secrets, escape.",
      my: "လျှို့ဝှက်လုပ်ဆောင်ခြင်း၊ မရိုးသားမှု၊ ကိုယ်ပိုင်ဗျူဟာ၊ တစ်ကိုယ်တော်လုပ်ဆောင်ခြင်း။"
    }
  },
  {
    id: "s8",
    name: { en: "Eight of Swords", my: "ဓားရှစ်စင်း (Eight of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Feeling trapped, self-imposed restriction, powerlessness, mental jail, blindness.",
      my: "ပိတ်မိနေသလိုခံစားရခြင်း၊ ကိုယ်ပိုင်အတွေးများက မိမိကို ပြန်လည်ချုပ်နှောင်ထားခြင်း။"
    }
  },
  {
    id: "s9",
    name: { en: "Nine of Swords", my: "ဓားကိုးစင်း (Nine of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️🗡️🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Anxiety, nightmares, insomnia, despair, overthinking, imaginary fears.",
      my: "စိုးရိမ်ပူပန်လွန်ကဲခြင်း၊ အိပ်မပျော်ခြင်း၊ အိမ်မက်ဆိုးများမက်ခြင်းနှင့် စိတ်ဖိစီးမှု။"
    }
  },
  {
    id: "s10",
    name: { en: "Ten of Swords", my: "ဓားတစ်ဆယ် (Ten of Swords)" },
    imagePlaceholder: "🗡️🗡️🗡️🗡️🗡️🗡️🗡️🗡️🗡️🗡️",
    meaning: {
      en: "Backstabbed, rock bottom, endings, dawn of a new day, release of suffering.",
      my: "ကျောသပ်ဓားပြခရခြင်း၊ ဘဝ၏အနိမ့်ဆုံးသို့ရောက်ခြင်း၊ အဆုံးသတ်သစ်တစ်ခုနှင့် ဝေဒနာများကုန်ဆုံးခြင်း။"
    }
  },

  // PENTACLES (Physical World, Wealth, Stability)
  {
    id: "p1",
    name: { en: "Ace of Pentacles", my: "ဒင်္ဂါးအေ့စ် (Ace of Pentacles)" },
    imagePlaceholder: "🪙",
    meaning: {
      en: "Financial abundance, new business, prosperity, physical health, manifestation.",
      my: "ငွေကြေးချမ်းသာမှု၊ အလုပ်အကိုင်သစ်၊ ကြီးပွားတိုးတက်ခြင်းနှင့် ရုပ်ဝတ္ထုပိုင်းဆိုင်ရာ အခြေခံကောင်း။"
    }
  },
  {
    id: "p2",
    name: { en: "Two of Pentacles", my: "ဒင်္ဂါးနှစ်ပြား (Two of Pentacles)" },
    imagePlaceholder: "🪙🪙",
    meaning: {
      en: "Balance, multi-tasking, financial juggling, adaptability, playfulness.",
      my: "မျှတအောင်ထိန်းညှိခြင်း၊ အလုပ်များပြိုင်လုပ်ရခြင်း၊ ငွေကြေးစီမံမှုနှင့် လိုက်လျောညီထွေရှိခြင်း။"
    }
  },
  {
    id: "p3",
    name: { en: "Three of Pentacles", my: "ဒင်္ဂါးသုံးပြား (Three of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙",
    meaning: {
      en: "Collaboration, teamwork, mastery, skilled craftsmanship, recognition, building.",
      my: "ပူးပေါင်းဆောင်ရွက်ခြင်း၊ အဖွဲ့လိုက်လုပ်ဆောင်မှု၊ ကျွမ်းကျင်မှုနှင့် အရည်အချင်းအသိအမှတ်ပြုခံရခြင်း။"
    }
  },
  {
    id: "p4",
    name: { en: "Four of Pentacles", my: "ဒင်္ဂါးလေးပြား (Four of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙",
    meaning: {
      en: "Possessiveness, control, saving money, stability, fear of loss, blockages.",
      my: "အစွဲအလမ်းကြီးခြင်း၊ ကပ်စေးနည်းခြင်း၊ ငွေစုဆောင်းခြင်းနှင့် မပြောင်းလဲချင်သောစိတ်ဓာတ်။"
    }
  },
  {
    id: "p5",
    name: { en: "Five of Pentacles", my: "ဒင်္ဂါးငါးပြား (Five of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙🪙",
    meaning: {
      en: "Financial hardship, isolation, illness, feeling left in the cold, help is nearby.",
      my: "ငွေကြေးကျပ်တည်းခြင်း၊ အထီးကျန်ခြင်း၊ ကျန်းမာရေးချို့တဲ့ခြင်းနှင့် ခက်ခဲသောကာလ။"
    }
  },
  {
    id: "p6",
    name: { en: "Six of Pentacles", my: "ဒင်္ဂါးခြောက်ပြား (Six of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙🪙🪙",
    meaning: {
      en: "Generosity, charity, sharing wealth, giving and receiving support, fairness.",
      my: "ပေးကမ်းစွန့်ကြဲခြင်း၊ အလှူအတန်းပြုခြင်း၊ အကူအညီမျှဝေခြင်းနှင့် တရားမျှတမှု။"
    }
  },
  {
    id: "p7",
    name: { en: "Seven of Pentacles", my: "ဒင်္ဂါးခုနစ်ပြား (Seven of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙🪙🪙🪙",
    meaning: {
      en: "Patience, long-term reward, evaluation, investment, waiting for the harvest.",
      my: "သည်းခံစောင့်ဆိုင်းခြင်း၊ ရေရှည်ရင်းနှီးမြှုပ်နှံမှု၊ ရလဒ်များကိုဆန်းစစ်ခြင်းနှင့် ရိတ်သိမ်းရန်အချိန်။"
    }
  },
  {
    id: "p8",
    name: { en: "Eight of Pentacles", my: "ဒင်္ဂါးရှစ်ပြား (Eight of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙🪙🪙🪙🪙",
    meaning: {
      en: "Apprenticeship, developing skill, dedication to work, craft refinement, detail focus.",
      my: "ကျွမ်းကျင်မှုသင်ယူခြင်း၊ အလုပ်ကိုကြိုးစားအားထုတ်ခြင်း၊ အရည်အချင်းမြှင့်တင်ခြင်း။"
    }
  },
  {
    id: "p9",
    name: { en: "Nine of Pentacles", my: "ဒင်္ဂါးကိုးပြား (Nine of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙🪙🪙🪙🪙🪙",
    meaning: {
      en: "Independence, self-reliance, luxury, fruits of labor, financial freedom, beauty.",
      my: "လွတ်လပ်စွာရပ်တည်နိုင်ခြင်း၊ ကိုယ့်ခြေကိုယ်ပေါ်ရပ်ခြင်း၊ ငွေကြေးဖူလုံခြင်းနှင့် ဂုဏ်သရေရှိခြင်း။"
    }
  },
  {
    id: "p10",
    name: { en: "Ten of Pentacles", my: "ဒင်္ဂါးတစ်ဆယ် (Ten of Pentacles)" },
    imagePlaceholder: "🪙🪙🪙🪙🪙🪙🪙🪙🪙🪙",
    meaning: {
      en: "Legacy, retirement, family wealth, long-term stability, rich traditions.",
      my: "အမွေအနှစ်၊ အေးချမ်းစွာအနားယူခြင်း၊ မျိုးရိုးလိုက်ချမ်းသာမှုနှင့် ရေရှည်ခိုင်မာမှု။"
    }
  },
  {
    id: "w11",
    name: { en: "Page of Wands", my: "တုတ်နန်းတွင်းလူငယ် (Page of Wands)" },
    imagePlaceholder: "🪄🧑",
    meaning: {
      en: "Exploration, excitement, freedom, a new idea, enthusiastic messenger.",
      my: "စူးစမ်းရှာဖွေခြင်း၊ စိတ်လှုပ်ရှားမှု၊ လွတ်လပ်ခြင်း၊ စိတ်ကူးသစ်နှင့် သတင်းစကား။"
    }
  },
  {
    id: "w12",
    name: { en: "Knight of Wands", my: "တုတ်သူရဲကောင်း (Knight of Wands)" },
    imagePlaceholder: "🪄🏇",
    meaning: {
      en: "Action, adventure, fearlessness, impulsiveness, energetic pursuit.",
      my: "တက်ကြွစွာလုပ်ဆောင်ခြင်း၊ စွန့်စားခြင်း၊ ရဲရင့်ခြင်း၊ အရှိန်အဟုန်ပြင်းစွာရှေ့ဆက်ခြင်း။"
    }
  },
  {
    id: "w13",
    name: { en: "Queen of Wands", my: "တုတ်ဘုရင်မ (Queen of Wands)" },
    imagePlaceholder: "🪄👸",
    meaning: {
      en: "Courage, confidence, independence, social butterfly, determination.",
      my: "သတ္တိရှိခြင်း၊ ကိုယ့်ကိုယ်ကိုယ်ယုံကြည်မှုအပြည့်ရှိခြင်း၊ လွတ်လပ်မှုနှင့် ခိုင်မာသောစိတ်ဓာတ်။"
    }
  },
  {
    id: "w14",
    name: { en: "King of Wands", my: "တုတ်ဘုရင် (King of Wands)" },
    imagePlaceholder: "🪄🤴",
    meaning: {
      en: "Natural-born leader, vision, entrepreneur, honor, taking control.",
      my: "မွေးရာပါခေါင်းဆောင်၊ အမြင်ကျယ်ခြင်း၊ စီးပွားရေးလုပ်ငန်းရှင်၊ ဂုဏ်သိက္ခာနှင့် ထိန်းချုပ်မှု။"
    }
  },
  {
    id: "c11",
    name: { en: "Page of Cups", my: "ခွက်နန်းတွင်းလူငယ် (Page of Cups)" },
    imagePlaceholder: "🏆🧑",
    meaning: {
      en: "Happy surprise, dreamer, sensitivity, inner child, intuitive messages.",
      my: "ဝမ်းသာစရာအံ့ဩဖွယ်ရာ၊ စိတ်ကူးယဉ်တတ်သူ၊ ခံစားလွယ်မှု၊ အတွင်းစိတ်ခံစားချက်နှင့် သတင်းကောင်း။"
    }
  },
  {
    id: "c12",
    name: { en: "Knight of Cups", my: "ခွက်သူရဲကောင်း (Knight of Cups)" },
    imagePlaceholder: "🏆🏇",
    meaning: {
      en: "Following the heart, idealist, romantic, charm, taking action on love.",
      my: "နှလုံးသား၏ဆန္ဒနောက်သို့လိုက်ခြင်း၊ စိတ်ကူးယဉ်ဆန်ခြင်း၊ ဆွဲဆောင်မှုရှိခြင်းနှင့် အချစ်အတွက်ရှေ့ဆက်ခြင်း။"
    }
  },
  {
    id: "c13",
    name: { en: "Queen of Cups", my: "ခွက်ဘုရင်မ (Queen of Cups)" },
    imagePlaceholder: "🏆👸",
    meaning: {
      en: "Compassion, calm, emotional security, comforting presence, healer.",
      my: "ကရုဏာတရားကြီးမားခြင်း၊ တည်ငြိမ်မှု၊ စိတ်ပိုင်းဆိုင်ရာလုံခြုံမှု၊ နွေးထွေးမှုနှင့် နှစ်သိမ့်ပေးသူ။"
    }
  },
  {
    id: "c14",
    name: { en: "King of Cups", my: "ခွက်ဘုရင် (King of Cups)" },
    imagePlaceholder: "🏆🤴",
    meaning: {
      en: "Emotional balance, compassion, diplomacy, mature feelings, wise counselor.",
      my: "ခံစားချက်များကိုဟန်ချက်ညီစွာထိန်းချုပ်နိုင်ခြင်း၊ သံတမန်ရေးရာကျွမ်းကျင်မှု၊ ရင့်ကျက်မှုနှင့် အကြံပေးပုဂ္ဂိုလ်။"
    }
  },
  {
    id: "s11",
    name: { en: "Page of Swords", my: "ဓားနန်းတွင်းလူငယ် (Page of Swords)" },
    imagePlaceholder: "🗡️🧑",
    meaning: {
      en: "Curiosity, restlessness, mental energy, new ways of thinking, truth-seeking.",
      my: "စူးစမ်းလိုစိတ်၊ တက်ကြွလှုပ်ရှားမှု၊ ဉာဏ်ရည်ထက်မြက်မှု၊ အတွေးအခေါ်သစ်နှင့် အမှန်တရားကိုရှာဖွေခြင်း။"
    }
  },
  {
    id: "s12",
    name: { en: "Knight of Swords", my: "ဓားသူရဲကောင်း (Knight of Swords)" },
    imagePlaceholder: "🗡️🏇",
    meaning: {
      en: "Action-oriented, driven, ambition, impulsive thinking, fast communication.",
      my: "လျင်မြန်စွာလုပ်ဆောင်ခြင်း၊ ရည်မှန်းချက်ကြီးမားခြင်း၊ ထက်မြက်သော်လည်း တစ်ခါတစ်ရံ စိတ်မြန်ခြင်း။"
    }
  },
  {
    id: "s13",
    name: { en: "Queen of Swords", my: "ဓားဘုရင်မ (Queen of Swords)" },
    imagePlaceholder: "🗡️👸",
    meaning: {
      en: "Independent, unbiased judgment, clear boundaries, direct communication.",
      my: "လွတ်လပ်ခြင်း၊ ဘက်မလိုက်သောဆုံးဖြတ်ချက်၊ ရှင်းလင်းပြတ်သားသောစကားနှင့် ခိုင်မာသောစည်းမျဉ်းများ။"
    }
  },
  {
    id: "s14",
    name: { en: "King of Swords", my: "ဓားဘုရင် (King of Swords)" },
    imagePlaceholder: "🗡️🤴",
    meaning: {
      en: "Intellectual power, authority, truth, strict justice, mental clarity.",
      my: "ဉာဏ်ပညာအာဏာ၊ အမှန်တရား၊ တင်းကျပ်သောတရားမျှတမှု၊ စိတ်ပိုင်းဆိုင်ရာပြတ်သားမှု။"
    }
  },
  {
    id: "p11",
    name: { en: "Page of Pentacles", my: "ဒင်္ဂါးနန်းတွင်းလူငယ် (Page of Pentacles)" },
    imagePlaceholder: "🪙🧑",
    meaning: {
      en: "Manifestation, financial opportunity, skill development, steady progress.",
      my: "အကောင်အထည်ဖော်ခြင်း၊ ငွေကြေးအခွင့်အလမ်း၊ အရည်အချင်းမြှင့်တင်ခြင်း၊ မှန်မှန်တိုးတက်ခြင်း။"
    }
  },
  {
    id: "p12",
    name: { en: "Knight of Pentacles", my: "ဒင်္ဂါးသူရဲကောင်း (Knight of Pentacles)" },
    imagePlaceholder: "🪙🏇",
    meaning: {
      en: "Hard work, productivity, routine, conservativeness, reliability.",
      my: "ကြိုးစားအားထုတ်မှု၊ ထုတ်လုပ်နိုင်စွမ်း၊ ပုံမှန်လုပ်ရိုးလုပ်စဉ်၊ ယုံကြည်စိတ်ချရမှုနှင့် လက်တွေ့ကျခြင်း။"
    }
  },
  {
    id: "p13",
    name: { en: "Queen of Pentacles", my: "ဒင်္ဂါးဘုရင်မ (Queen of Pentacles)" },
    imagePlaceholder: "🪙👸",
    meaning: {
      en: "Nurturing, practical, providing, working parent, financial security.",
      my: "ပြုစုပျိုးထောင်ခြင်း၊ လက်တွေ့ကျခြင်း၊ ထောက်ပံ့ပေးခြင်း၊ မိသားစုနှင့်လုပ်ငန်းကို ဟန်ချက်ညီစေခြင်း။"
    }
  },
  {
    id: "p14",
    name: { en: "King of Pentacles", my: "ဒင်္ဂါးဘုရင် (King of Pentacles)" },
    imagePlaceholder: "🪙🤴",
    meaning: {
      en: "Wealth, business, leadership, security, discipline, abundance.",
      my: "ကြွယ်ဝချမ်းသာမှု၊ စီးပွားရေးလုပ်ငန်း၊ ခေါင်းဆောင်မှု၊ လုံခြုံမှု၊ စည်းကမ်းရှိမှုနှင့် ကြီးပွားတိုးတက်ခြင်း။"
    }
  }
];
export const FULL_DECK: TarotCardData[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];
