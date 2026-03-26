import React, { useState } from 'react';
import { Heart, Copy, RefreshCw, Eye, Check } from 'lucide-react';
import { Palette } from '../types/palette';
import { getTextColor, copyToClipboard } from '../utils/colorUtils';

interface PaletteCardProps {
  palette: Palette;
  isLiked: boolean;
  isDragging: boolean;
  onLike: (id: string) => void;
  onCopy: (color: string) => void;
  onRegenerate: (id: string) => void;
  onExport: (colors: string[]) => void;
  onDragStart: (e: React.DragEvent, palette: Palette) => void;
  onDragOver: (e: React.DragEvent, palette: Palette) => void;
  onDrag: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, palette: Palette) => void;
  onDragEnd: () => void;
}

export const PaletteCard: React.FC<PaletteCardProps> = ({
  palette,
  isLiked,
  isDragging,
  onLike,
  onCopy,
  onRegenerate,
  onExport,
  onDragStart,
  onDragOver,
  onDrag,
  onDrop,
  onDragEnd,
}) => {
  const [showCopied, setShowCopied] = useState<string | null>(null);

  const handleCopy = (color: string) => {
    copyToClipboard(color);
    onCopy(color);
    setShowCopied(color);
    setTimeout(() => setShowCopied(null), 1500);
  };

  return (
    <div
      className={`palette-card bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl ${
        isDragging ? 'opacity-50 scale-95' : ''
      }`}
      draggable
      onDragStart={(e) => onDragStart(e, palette)}
      onDragOver={(e) => onDragOver(e, palette)}
      onDrag={onDrag}
      onDrop={(e) => onDrop(e, palette)}
      onDragEnd={onDragEnd}
    >
      <div className="palette-colors grid grid-cols-4 h-28">
        {palette.colors.map((color, index) => (
          <div
            key={index}
            className="color-swatch relative group cursor-pointer"
            style={{ backgroundColor: color }}
            onClick={() => handleCopy(color)}
          >
            <div
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
              style={{ backgroundColor: `${color}dd` }}
            >
              {showCopied === color ? (
                <div className="bg-white/90 rounded-full p-2">
                  <Check size={16} className="text-green-600" />
                </div>
              ) : (
                <div className="bg-white/90 rounded-full p-2">
                  <Copy size={16} style={{ color: getTextColor(color) }} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-800 dark:text-white text-sm truncate flex-1">
            {palette.name}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
            <Heart
              size={14}
              className={`cursor-pointer transition-colors ${
                isLiked ? 'fill-red-500 text-red-500' : 'hover:text-red-500'
              }`}
              onClick={() => onLike(palette.id)}
            />
            <span className="text-xs">{palette.likes}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {palette.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-end">
          <div className="flex gap-1">
            <button
              onClick={() => onRegenerate(palette.id)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="Regenerate colors"
            >
              <RefreshCw size={14} className="text-gray-500 dark:text-gray-400" />
            </button>
            <button
              onClick={() => onExport(palette.colors)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              title="View palette"
            >
              <Eye size={14} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaletteCard;
