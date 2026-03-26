import { useState, useCallback } from 'react';
import { Palette } from '../types/palette';
import { INITIAL_PALETTES } from '../constants/initialPalettes';
import { breedPalettes, generatePaletteName } from '../utils/colorUtils';

export const usePaletteState = () => {
  const [palettes, setPalettes] = useState<Palette[]>(INITIAL_PALETTES);
  const [likedPalettes, setLikedPalettes] = useState<Set<string>>(new Set());

  const addPalette = useCallback((newPalette: Palette) => {
    setPalettes(prev => [newPalette, ...prev]);
  }, []);

  const handleLike = useCallback((id: string, isLiking: boolean) => {
    setLikedPalettes(prev => {
      const newSet = new Set(prev);
      if (isLiking) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });

    setPalettes(prev => prev.map(p => 
      p.id === id 
        ? { ...p, likes: isLiking ? p.likes + 1 : Math.max(0, p.likes - 1) }
        : p
    ));
  }, []);

  const breedAndAddPalette = useCallback((parent1: Palette, parent2: Palette) => {
    const newColors = breedPalettes(parent1.colors, parent2.colors);
    const newPalette: Palette = {
      id: Date.now().toString(),
      name: generatePaletteName(),
      colors: newColors,
      likes: 0,
      tags: [...new Set([...parent1.tags, ...parent2.tags])].slice(0, 3)
    };
    setPalettes(prev => [newPalette, ...prev]);
    return newPalette;
  }, []);

  return {
    palettes,
    setPalettes,
    likedPalettes,
    addPalette,
    handleLike,
    breedAndAddPalette
  };
};
