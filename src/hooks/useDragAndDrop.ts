import { useState, useCallback } from 'react';
import { Palette, BreedingData } from '../types/palette';
import { createChildPalette } from '../utils/breeding';

interface UseDragAndDropProps {
  palettes: Palette[];
  onAddPalette: (palette: Palette) => void;
  onShowToast: (message: string) => void;
}

export const useDragAndDrop = ({ palettes, onAddPalette, onShowToast }: UseDragAndDropProps) => {
  const [draggedPalette, setDraggedPalette] = useState<Palette | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const [breedingData, setBreedingData] = useState<BreedingData | null>(null);

  const handleDragStart = useCallback((e: React.DragEvent, palette: Palette) => {
    setDraggedPalette(palette);
    e.dataTransfer.effectAllowed = "copy";
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent, targetPalette: Palette) => {
    e.preventDefault();
    if (draggedPalette && draggedPalette.id !== targetPalette.id) {
      setDropTargetId(targetPalette.id);
    }
  }, [draggedPalette]);

  const handleDrop = useCallback((e: React.DragEvent, targetPalette: Palette) => {
    e.preventDefault();
    setDropTargetId(null);

    if (!draggedPalette || draggedPalette.id === targetPalette.id) return;

    const newPalette = createChildPalette(draggedPalette, targetPalette, palettes);

    setBreedingData({
      parent1: draggedPalette,
      parent2: targetPalette,
      child: newPalette,
      stage: 'mixing'
    });
    setDraggedPalette(null);

    setTimeout(() => {
      setBreedingData(prev => prev ? ({ ...prev, stage: 'revealing' }) : null);
    }, 2500);

    setTimeout(() => {
      onAddPalette(newPalette);
      setBreedingData(null);
      onShowToast(`🧬 成功培育出 "${newPalette.name}"！`);
    }, 5500);
  }, [draggedPalette, palettes, onAddPalette, onShowToast]);

  return {
    draggedPalette,
    dropTargetId,
    breedingData,
    handleDragStart,
    handleDragEnter,
    handleDrop
  };
};
