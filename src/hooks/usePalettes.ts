import { useState, useCallback } from 'react';
import { Palette, BreedingData, BreedingStage } from '../types/palette';
import { INITIAL_PALETTES } from '../data/initialPalettes';
import { mixColors, getRandomColor } from '../utils/colorUtils';

const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

const generateRandomName = (): string => {
  const adjectives = ['Cosmic', 'Dreamy', 'Electric', 'Mystic', 'Radiant', 'Serene', 'Vibrant', 'Whimsical'];
  const nouns = ['Aurora', 'Dawn', 'Dusk', 'Horizon', 'Mist', 'Nebula', 'Sunset', 'Twilight'];
  return `${adjectives[Math.floor(Math.random() * adjectives.length)]} ${nouns[Math.floor(Math.random() * nouns.length)]}`;
};

const breedPalettes = (parent1: Palette, parent2: Palette): Palette => {
  const childColors: string[] = [];
  const numColors = 4;

  for (let i = 0; i < numColors; i++) {
    const color1 = parent1.colors[i % parent1.colors.length];
    const color2 = parent2.colors[i % parent2.colors.length];
    const weight = Math.random() * 0.4 + 0.3;
    const mixedColor = mixColors(color1, color2, weight);

    if (Math.random() > 0.7) {
      childColors.push(getRandomColor());
    } else {
      childColors.push(mixedColor);
    }
  }

  const combinedTags = [...new Set([...parent1.tags, ...parent2.tags])].slice(0, 3);

  return {
    id: generateId(),
    colors: childColors,
    name: generateRandomName(),
    likes: 0,
    tags: combinedTags,
  };
};

export const usePalettes = () => {
  const [palettes, setPalettes] = useState<Palette[]>(INITIAL_PALETTES);
  const [likedPalettes, setLikedPalettes] = useState<Set<string>>(new Set());
  const [breedingData, setBreedingData] = useState<BreedingData | null>(null);

  const handleLike = useCallback((id: string) => {
    setPalettes((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, likes: likedPalettes.has(id) ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
    setLikedPalettes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, [likedPalettes]);

  const handleCopy = useCallback((color: string) => {
    return color;
  }, []);

  const handleRegenerate = useCallback((id: string) => {
    setPalettes((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const newColors = p.colors.map(() => getRandomColor());
        return { ...p, colors: newColors };
      })
    );
  }, []);

  const handleDelete = useCallback((id: string) => {
    setPalettes((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const handleAddPalette = useCallback(() => {
    const newPalette: Palette = {
      id: generateId(),
      colors: Array.from({ length: 4 }, () => getRandomColor()),
      name: generateRandomName(),
      likes: 0,
      tags: ['new', 'custom'],
    };
    setPalettes((prev) => [newPalette, ...prev]);
  }, []);

  const startBreeding = useCallback((parent1: Palette, parent2: Palette) => {
    const child = breedPalettes(parent1, parent2);
    setBreedingData({
      parent1,
      parent2,
      child,
      stage: 'mixing' as BreedingStage,
    });
  }, []);

  const advanceBreedingStage = useCallback(() => {
    setBreedingData((prev) => {
      if (!prev) return null;
      if (prev.stage === 'mixing') {
        return { ...prev, stage: 'revealing' };
      }
      return prev;
    });
  }, []);

  const completeBreeding = useCallback(() => {
    if (breedingData) {
      setPalettes((prev) => [breedingData.child, ...prev]);
      setBreedingData(null);
    }
  }, [breedingData]);

  const cancelBreeding = useCallback(() => {
    setBreedingData(null);
  }, []);

  return {
    palettes,
    likedPalettes,
    breedingData,
    handleLike,
    handleCopy,
    handleRegenerate,
    handleDelete,
    handleAddPalette,
    startBreeding,
    advanceBreedingStage,
    completeBreeding,
    cancelBreeding,
  };
};
