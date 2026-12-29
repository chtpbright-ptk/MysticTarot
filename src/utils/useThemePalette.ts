import { useState, useEffect, useCallback } from 'react';
import { 
  ThemePaletteId, 
  THEME_PALETTES, 
  DEFAULT_THEME_ID, 
  getSavedThemePalette, 
  applyThemePalette 
} from '../utils/themeEngine';

export function useThemePalette() {
  const [paletteId, setPaletteId] = useState<ThemePaletteId>(() => getSavedThemePalette());

  // Automatically update CSS variables and persist to localStorage whenever palette changes
  useEffect(() => {
    applyThemePalette(paletteId);
  }, [paletteId]);

  const selectPalette = useCallback((newPaletteId: ThemePaletteId) => {
    if (THEME_PALETTES.some(p => p.id === newPaletteId)) {
      setPaletteId(newPaletteId);
    }
  }, []);

  const currentPalette = THEME_PALETTES.find(p => p.id === paletteId) || THEME_PALETTES[0];

  return {
    paletteId,
    currentPalette,
    selectPalette
  };
}
