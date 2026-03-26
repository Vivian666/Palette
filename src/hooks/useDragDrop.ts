import { useState, useCallback } from 'react';
import { Palette } from '../types/palette';

export const useDragDrop = (onBreed: (parent1: Palette, parent2: Palette) => Palette) => {
  const [draggedPalette, setDraggedPalette] = useState<Palette | null>(null);
  const [breedingData, setBreedingData] = useState<{ parent1: Palette; parent2: Palette; child: Palette; stage: 'mixing' | 'revealing' } | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, palette: Palette) => {
    setDraggedPalette(palette);
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetPalette: Palette) => {
    e.preventDefault();
    if (!draggedPalette || draggedPalette.id === targetPalette.id) return;

    const child = onBreed(draggedPalette, targetPalette);
    
    setBreedingData({
      parent1: draggedPalette,
      parent2: targetPalette,
      child,
      stage: 'mixing'
    });

    setTimeout(() => {
      setBreedingData(prev => prev ? { ...prev, stage: 'revealing' } : null);
    }, 2000);

    setTimeout(() => {
      setBreedingData(null);
    }, 5000);

    setDraggedPalette(null);
  }, [draggedPalette, onBreed]);

  const handleDragEnd = useCallback(() => {
    setDraggedPalette(null);
  }, []);

  return {
    draggedPalette,
    breedingData,
    setBreedingData,
    handleDragStart,
    handleDrop,
    handleDragEnd
  };
};
