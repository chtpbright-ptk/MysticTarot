export type ThemePaletteId = 
  | 'celestial-gold'
  | 'midnight-violet'
  | 'forest-green'
  | 'ocean-sapphire'
  | 'crimson-rose';

export interface ThemePalette {
  id: ThemePaletteId;
  name: {
    en: string;
    my: string;
  };
  description: {
    en: string;
    my: string;
  };
  symbol: string;
  primary: string;
  primaryHover: string;
  primaryRgb: string;
  accent: string;
  swatches: [string, string, string];
  glow: string;
  border: string;
  subtleBg: string;
  isDarkThemeText?: boolean;
}

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: 'celestial-gold',
    name: {
      en: 'Celestial Gold',
      my: 'ရွှေရောင် စကြဝဠာ'
    },
    description: {
      en: 'Luminous amber, solar radiance & mystic warmth',
      my: 'ရွှေဝါရောင် အလင်းတန်းနှင့် နေမင်းစွမ်းအင်'
    },
    symbol: '☀️',
    primary: '#F59E0B',
    primaryHover: '#D97706',
    primaryRgb: '245, 158, 11',
    accent: '#FCD34D',
    swatches: ['#F59E0B', '#FCD34D', '#78350F'],
    glow: 'rgba(245, 158, 11, 0.35)',
    border: 'rgba(245, 158, 11, 0.28)',
    subtleBg: 'rgba(245, 158, 11, 0.1)',
    isDarkThemeText: true
  },
  {
    id: 'midnight-violet',
    name: {
      en: 'Midnight Violet',
      my: 'သန်းခေါင်ယံ ခရမ်းရောင်'
    },
    description: {
      en: 'Astral amethyst, occult royalty & cosmic mystery',
      my: 'နက်နဲသော ခရမ်းရောင်နှင့် စကြာဝဠာ လျှို့ဝှက်ချက်'
    },
    symbol: '🔮',
    primary: '#8B5CF6',
    primaryHover: '#7C3AED',
    primaryRgb: '139, 92, 246',
    accent: '#C4B5FD',
    swatches: ['#8B5CF6', '#C4B5FD', '#4C1D95'],
    glow: 'rgba(139, 92, 246, 0.35)',
    border: 'rgba(139, 92, 246, 0.28)',
    subtleBg: 'rgba(139, 92, 246, 0.1)',
    isDarkThemeText: false
  },
  {
    id: 'forest-green',
    name: {
      en: 'Forest Green',
      my: 'စိမ်းလန်းသော တောအုပ်'
    },
    description: {
      en: 'Earth wisdom, sacred emerald & grounding sanctuary',
      my: 'သဘာဝမြေဓာတ်၊ မြကျောက်စိမ်းနှင့် ငြိမ်းချမ်းမှု'
    },
    symbol: '🌿',
    primary: '#10B981',
    primaryHover: '#059669',
    primaryRgb: '16, 185, 129',
    accent: '#6EE7B7',
    swatches: ['#10B981', '#6EE7B7', '#064E3B'],
    glow: 'rgba(16, 185, 129, 0.35)',
    border: 'rgba(16, 185, 129, 0.28)',
    subtleBg: 'rgba(16, 185, 129, 0.1)',
    isDarkThemeText: true
  },
  {
    id: 'ocean-sapphire',
    name: {
      en: 'Ocean Sapphire',
      my: 'သမုဒ္ဒရာ နီလာရောင်'
    },
    description: {
      en: 'Starlit deep waters, psychic azure & celestial clarity',
      my: 'သမုဒ္ဒရာရေပြာ၊ နီလာကျောက်နှင့် ကြည်လင်သော ဉာဏ်ပညာ'
    },
    symbol: '🌊',
    primary: '#0EA5E9',
    primaryHover: '#0284C7',
    primaryRgb: '14, 165, 233',
    accent: '#7DD3FC',
    swatches: ['#0EA5E9', '#7DD3FC', '#0C4A6E'],
    glow: 'rgba(14, 165, 233, 0.35)',
    border: 'rgba(14, 165, 233, 0.28)',
    subtleBg: 'rgba(14, 165, 233, 0.1)',
    isDarkThemeText: true
  },
  {
    id: 'crimson-rose',
    name: {
      en: 'Crimson Rose',
      my: 'နှင်းဆီနီ ရောင်စဉ်'
    },
    description: {
      en: 'Passionate velvet, lunar ruby & fierce intuitive devotion',
      my: 'စွဲမက်ဖွယ် နှင်းဆီနီ၊ ပတ္တမြားနှင့် ထက်သန်သော စိတ်ခွန်အား'
    },
    symbol: '🌹',
    primary: '#F43F5E',
    primaryHover: '#E11D48',
    primaryRgb: '244, 63, 94',
    accent: '#FDA4AF',
    swatches: ['#F43F5E', '#FDA4AF', '#881337'],
    glow: 'rgba(244, 63, 94, 0.35)',
    border: 'rgba(244, 63, 94, 0.28)',
    subtleBg: 'rgba(244, 63, 94, 0.1)',
    isDarkThemeText: false
  }
];

export const DEFAULT_THEME_ID: ThemePaletteId = 'celestial-gold';

export function getSavedThemePalette(): ThemePaletteId {
  try {
    const saved = localStorage.getItem('mystic_theme_palette') as ThemePaletteId;
    if (saved && THEME_PALETTES.some(p => p.id === saved)) {
      return saved;
    }
  } catch (e) {}
  return DEFAULT_THEME_ID;
}

export function applyThemePalette(paletteId: ThemePaletteId): void {
  const palette = THEME_PALETTES.find(p => p.id === paletteId) || THEME_PALETTES[0];
  const root = document.documentElement;

  root.style.setProperty('--theme-primary', palette.primary);
  root.style.setProperty('--theme-primary-hover', palette.primaryHover);
  root.style.setProperty('--theme-primary-rgb', palette.primaryRgb);
  root.style.setProperty('--theme-accent', palette.accent);
  root.style.setProperty('--theme-glow', palette.glow);
  root.style.setProperty('--theme-border', palette.border);
  root.style.setProperty('--theme-subtle-bg', palette.subtleBg);
  root.setAttribute('data-theme-palette', palette.id);

  try {
    localStorage.setItem('mystic_theme_palette', palette.id);
  } catch (e) {
    console.warn('Failed to save theme palette to localStorage:', e);
  }
}
