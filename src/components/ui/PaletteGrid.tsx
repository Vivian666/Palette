import React from 'react';
import { Palette } from '../../types/palette';
import { PaletteCard } from './PaletteCard';

interface PaletteGridProps {
  palettes: Palette[];
  likedPalettes: Set<string>;
  onDragStart: (e: React.DragEvent, palette: Palette) => void;
  onDrop: (e: React.DragEvent, palette: Palette) => void;
  draggedPalette: Palette | null;
  copyColor: (hex: string) => void;
  onLike: (id: string, isLiking: boolean) => void;
  onView: (palette: Palette) => void;
}

export const PaletteGrid: React.FC<PaletteGridProps> = ({
  palettes,
  likedPalettes,
  onDragStart,
  onDrop,
  draggedPalette,
  copyColor,
  onLike,
  onView
}) => {
  return (
    <div className="palette-grid">
      {palettes.map((palette, index) => (
        <PaletteCard
          key={palette.id}
          palette={palette}
          index={index}
          isLiked={likedPalettes.has(palette.id)}
          onDragStart={onDragStart}
          onDrop={onDrop}
          isDraggingOver={draggedPalette?.id === palette.id && draggedPalette.id !== palette.id}
          copyColor={copyColor}
          onLike={onLike}
          onView={onView}
        />
      ))}
    </div>
  );
};
