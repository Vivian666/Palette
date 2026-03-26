import { useState, useEffect, useCallback } from 'react';
import { Palette } from '../types/palette';
import { INITIAL_PALETTES } from '../constants/initialPalettes';
import { STORAGE_KEY } from '../constants/filters';

export const usePalettes = () => {
  const [palettes, setPalettes] = useState<Palette[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_PALETTES;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(palettes));
  }, [palettes]);

  const addPalette = useCallback((newPalette: Palette) => {
    setPalettes(prev => [newPalette, ...prev]);
  }, []);

  const updatePaletteLikes = useCallback((id: string, isLiking: boolean) => {
    setPalettes(prev =>
      prev.map(p =>
        p.id === id ? { ...p, likes: isLiking ? p.likes + 1 : p.likes - 1 } : p
      )
    );
  }, []);

  return {
    palettes,
    setPalettes,
    addPalette,
    updatePaletteLikes
  };
};
