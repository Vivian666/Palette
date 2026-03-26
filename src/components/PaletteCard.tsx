import { useState } from 'react';
import { Heart, Eye, Check } from 'lucide-react';
import { Palette } from '../types/palette';
import { copyToClipboard } from '../utils/colorUtils';

interface PaletteCardProps {
  palette: Palette;
  index: number;
  onDragStart: (e: React.DragEvent, palette: Palette) => void;
  onDrop: (e: React.DragEvent, palette: Palette) => void;
  isDraggingOver: boolean;
  onCopy: (hex: string) => void;
  onLike: (id: string, isLiking: boolean) => void;
  onView: (palette: Palette) => void;
}

export const PaletteCard = ({
  palette,
  index,
  onDragStart,
  onDrop,
  isDraggingOver,
  onCopy,
  onLike,
  onView
}: PaletteCardProps) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [hasLiked, setHasLiked] = useState<boolean>(false);

  const handleCopy = (e: React.MouseEvent, color: string, idx: number) => {
    e.stopPropagation();
    onCopy(color);
    copyToClipboard(color);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleLikeLocal = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newHasLiked = !hasLiked;
    setIsLiked(newHasLiked);
    setHasLiked(newHasLiked);
    onLike(palette.id, newHasLiked);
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
            <svg className="mb-3 animate-spin" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            <span className="font-bold tracking-wider text-sm">释放以混合</span>
          </div>
        )}

        {palette.colors.map((color, idx) => (
          <div
            key={idx}
            className="flex-1 h-full relative group/color transition-all duration-500 ease-out hover:flex-[2.5] first:rounded-tl-2xl last:rounded-tr-2xl overflow-hidden"
            style={{ backgroundColor: color }}
            onClick={(e) => handleCopy(e, color, idx)}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white/10 opacity-0 group-hover/color:opacity-100 transition-opacity duration-500" />

            <div className={`absolute inset-0 flex flex-col items-center justify-end pb-5 transition-all duration-300 ${copiedIdx === idx ? 'opacity-100 bg-black/30 backdrop-blur-sm' : 'opacity-0 group-hover/color:opacity-100'}`}>
              {copiedIdx === idx ? (
                <div className="flex flex-col items-center animate-pop-in">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mb-2 shadow-lg shadow-green-500/30">
                    <Check size={20} className="text-white" />
                  </div>
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full">已复制</span>
                </div>
              ) : (
                <>
                  <span className="text-xs font-bold tracking-wider bg-black/30 backdrop-blur-md text-white px-3 py-1.5 rounded-lg transform translate-y-2 group-hover/color:translate-y-0 transition-transform shadow-lg">
                    {color}
                  </span>
                  <span className="mt-2 text-[9px] text-white/95 font-semibold opacity-0 group-hover/color:opacity-100 transition-opacity delay-100">点击复制</span>
                </>
              )}
            </div>
          </div>
        ))}

        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onView(palette);
            }}
            className="p-2.5 bg-white/95 dark:bg-black/70 backdrop-blur-md rounded-2xl text-gray-700 dark:text-white shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 border border-white/20 dark:border-white/10"
            title="可视化"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 truncate text-left">
              {palette.name}
            </h3>
            {palette.tags && palette.tags.length > 0 && (
              <div className="flex gap-1 mt-1.5 flex-wrap">
                {palette.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded-md bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-600 dark:text-gray-300 uppercase tracking-wide border border-gray-200/50 dark:border-gray-600/50 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-default font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleLikeLocal}
            className={`flex items-center justify-center min-w-[42px] h-[42px] rounded-2xl transition-all active:scale-90 hover:shadow-lg hover:-translate-y-0.5 flex-shrink-0 ${hasLiked ? 'bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/30 dark:to-pink-900/20 text-pink-500 shadow-pink-200/50 dark:shadow-pink-900/30 border border-pink-200 dark:border-pink-800' : 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 text-gray-400 hover:text-pink-400 hover:from-pink-50 hover:to-pink-100 dark:hover:from-pink-900/20 dark:hover:to-pink-900/10 border border-gray-200/50 dark:border-gray-600/50'}`}
          >
            <Heart size={20} className={`transition-transform duration-300 ${hasLiked ? 'fill-current scale-110' : ''} ${isLiked ? 'animate-heart-bounce' : ''}`} />
          </button>
        </div>

        <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
          <div className="flex -space-x-1.5 hover:space-x-0.5 transition-all duration-300 group-hover:-space-x-1">
            {palette.colors.map((c, i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 shadow-sm transform transition-transform hover:scale-125 hover:z-10 hover:-translate-y-1 cursor-pointer ring-2 ring-transparent hover:ring-indigo-200 dark:hover:ring-indigo-800"
                style={{ backgroundColor: c }}
                title={c}
              />
            ))}
          </div>
          <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-lg">
            <Heart size={12} className="text-pink-400 fill-pink-400" />
            {palette.likes} 次喜欢
          </span>
        </div>
      </div>
    </div>
  );
};
