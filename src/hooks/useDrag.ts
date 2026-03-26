import { useState, useCallback, useRef } from 'react';
import { Palette } from '../types/palette';

interface DragState {
  isDragging: boolean;
  draggedPalette: Palette | null;
  dragStartY: number;
  currentY: number;
}

export const useDrag = (
  onStartBreeding: (parent1: Palette, parent2: Palette) => void,
  breedingActive: boolean
) => {
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    draggedPalette: null,
    dragStartY: 0,
    currentY: 0,
  });

  const dropTargetRef = useRef<Palette | null>(null);
  const dragNodeRef = useRef<HTMLDivElement | null>(null);

  const handleDragStart = useCallback(
    (e: React.DragEvent, palette: Palette) => {
      if (breedingActive) {
        e.preventDefault();
        return;
      }

      setDragState({
        isDragging: true,
        draggedPalette: palette,
        dragStartY: e.clientY,
        currentY: e.clientY,
      });

      if (e.dataTransfer) {
        e.dataTransfer.setData('text/plain', palette.id);
        e.dataTransfer.effectAllowed = 'move';
      }
    },
    [breedingActive]
  );

  const handleDragOver = useCallback((e: React.DragEvent, targetPalette: Palette) => {
    e.preventDefault();
    if (dragState.isDragging && dragState.draggedPalette?.id !== targetPalette.id) {
      dropTargetRef.current = targetPalette;
    }
  }, [dragState.isDragging, dragState.draggedPalette]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    if (dragState.isDragging) {
      setDragState((prev) => ({ ...prev, currentY: e.clientY }));
    }
  }, [dragState.isDragging]);

  const handleDrop = useCallback(
    (e: React.DragEvent, targetPalette: Palette) => {
      e.preventDefault();

      if (dragState.draggedPalette && dragState.draggedPalette.id !== targetPalette.id) {
        onStartBreeding(dragState.draggedPalette, targetPalette);
      }

      setDragState({
        isDragging: false,
        draggedPalette: null,
        dragStartY: 0,
        currentY: 0,
      });
      dropTargetRef.current = null;
    },
    [dragState.draggedPalette, onStartBreeding]
  );

  const handleDragEnd = useCallback(() => {
    setDragState({
      isDragging: false,
      draggedPalette: null,
      dragStartY: 0,
      currentY: 0,
    });
    dropTargetRef.current = null;
  }, []);

  return {
    dragState,
    dragNodeRef,
    handleDragStart,
    handleDragOver,
    handleDrag,
    handleDrop,
    handleDragEnd,
  };
};
