import React, { useState } from 'react';
import { Heart, Copy, Eye, Check } from 'lucide-react';
import { Palette } from '../../types/palette';
import { copyToClipboard, getTextColor } from '../../utils/colorUtils';

interface PaletteCardProps {
  palette: Palette;
  onDragStart: (e: React.DragEvent, palette: Palette) => void;
  onDrop: (e: React.DragEvent, palette: Palette) => void;
  isDraggingOver: boolean;
  copyColor: (hex: string) => void;
  onLike: (id: string, isLiking: boolean) => void;
  onView: (palette: Palette) => void;
  index: number;
  isLiked: boolean;
}

export const PaletteCard: React.FC<PaletteCardProps> = ({ 
  palette, 
  onDragStart, 
  onDrop, 
  isDraggingOver, 
  copyColor, 
  onLike, 
  onView, 
  index,
  isLiked 
}) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (e: React.MouseEvent, color: string, idx: number) => {
    e.stopPropagation();
    copyColor(color);
    copyToClipboard(color);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleLikeLocal = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLike(palette.id, !isLiked);
  };

  return (
    <div 
      className={`group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl transition-all duration-500 ease-out-back ${isDraggingOver ? 'ring-4 ring-indigo-500/30 scale-105 z-10 shadow-2xl shadow-indigo-500/20' : 'hover:-translate-y-2 hover:shadow-2xl'} shadow-lg hover:shadow-indigo-500/20 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden flex flex-col animate-slide-up-fade backdrop-blur-sm`}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
      draggable="true"
      onDragStart={(e) => onDragStart(e, palette)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, palette)}
    >
      <div className="h-36 w-full flex relative cursor-pointer overflow-hidden">
         
         {isDraggingOver && (
            <div className="absolute inset-0 z-30 bg-gradient-to-br from-indigo-600/95 to-purple-600/95 backdrop-blur-md flex flex-col items-center justify-center text-white animate-pulse">
              <Eye size={40} className="mb-3 animate-spin" />
              <span className="font-bold tracking-wider text-sm">释放以混合</span>
            </div>
         )}
        
        {palette.colors.map((color, idx) => (
          <div 
            key={idx} 
            className="relative flex-1 h-full transition-all duration-300 group-hover:flex-[1.5] color-swatch"
            style={{ backgroundColor: color }}
            onClick={(e) => handleCopy(e, color, idx)}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
              {copiedIdx === idx ? (
                <div className="bg-black/50 backdrop-blur-sm rounded-full p-2">
                  <Check size={16} className="text-white" />
                </div>
              ) : (
                <div className="bg-black/50 backdrop-blur-sm rounded-full p-2 transform group-hover:scale-110 transition-transform">
                  <Copy size={16} className="text-white" />
                </div>
              )}
              <span className="text-[10px] text-white/90 mt-1 font-mono bg-black/30 px-1.5 py-0.5 rounded">
                {color.toUpperCase()}
              </span>
            </div>
            <div 
              className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider transition-all duration-200"
              style={{ 
                color: getTextColor(color),
                backgroundColor: `${getTextColor(color)}20`,
                backdropFilter: 'blur(4px)'
              }}
            >
              {copiedIdx === idx ? '已复制!' : '复制'}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-white text-sm truncate mb-1.5 text-left">
              {palette.name}
            </h3>
            <div className="flex flex-wrap gap-1">
              {palette.tags.slice(0, 3).map((tag, i) => (
                <span 
                  key={i} 
                  className="text-[10px] px-2 py-0.5 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-600 dark:text-indigo-400 rounded-full font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 dark:border-gray-700">
          <button 
            onClick={handleLikeLocal}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 ${isLiked ? 'bg-red-50 dark:bg-red-900/30 text-red-500' : 'bg-gray-50 dark:bg-gray-700/50 text-gray-500 hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-500'}`}
          >
            <Heart 
              size={16} 
              fill={isLiked ? 'currentColor' : 'none'} 
              className={`transition-transform duration-300 ${isLiked ? 'scale-110' : ''}`}
            />
            <span className="text-xs font-bold">{palette.likes}</span>
          </button>

          <button 
            onClick={() => onView(palette)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-700/50 text-gray-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-500 transition-all duration-200"
          >
            <Eye size={16} />
            <span className="text-xs font-bold hidden sm:inline">查看</span>
          </button>
        </div>
      </div>
    </div>
  );
};
