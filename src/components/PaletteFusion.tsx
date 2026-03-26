import React, { useCallback } from 'react';
import { Sparkles, Info } from 'lucide-react';
import './components.css';
import { usePaletteState } from '../hooks/usePaletteState';
import { useDragDrop } from '../hooks/useDragDrop';
import { useFilter } from '../hooks/useFilter';
import { useUI } from '../hooks/useUI';
import { Toast } from './ui/Toast';
import { BreedingOverlay } from './ui/BreedingOverlay';
import { CreateModal } from './ui/CreateModal';
import { ContextVisualizer } from './ui/ContextVisualizer';
import { PaletteGrid } from './ui/PaletteGrid';
import { FilterTags } from './ui/FilterTags';
import { Header } from './ui/Header';
import { Palette as PaletteType } from '../types/palette';

const PaletteFusion: React.FC = () => {
  const { palettes, likedPalettes, addPalette, handleLike, breedAndAddPalette } = usePaletteState();
  const { breedingData, setBreedingData, handleDragStart, handleDrop, handleDragEnd, draggedPalette } = useDragDrop(breedAndAddPalette);
  const { searchTerm, setSearchTerm, selectedTag, setSelectedTag, sortBy, setSortBy, filteredPalettes, availableTags } = useFilter(palettes);
  const { isDarkMode, toggleDarkMode, showCreateModal, setShowCreateModal, viewingPalette, setViewingPalette, toasts, addToast, removeToast } = useUI();

  const copyColor = useCallback((hex: string) => {
    addToast(`已复制 ${hex}`);
  }, [addToast]);

  const handleCreate = useCallback((newPalette: PaletteType) => {
    addPalette(newPalette);
    setShowCreateModal(false);
    addToast(`调色板 "${newPalette.name}" 已创建!`);
  }, [addPalette, addToast]);

  const handleView = useCallback((palette: PaletteType) => {
    setViewingPalette(palette);
  }, [setViewingPalette]);

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500">
        {/* Hero Section with unified gradient background */}
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl animate-float-reverse"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-indigo-400/10 via-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative">
            {/* Header - now with transparent background */}
            <Header 
              isDarkMode={isDarkMode} 
              onToggleTheme={toggleDarkMode} 
              searchTerm={searchTerm} 
              onSearchChange={setSearchTerm} 
              onCreateClick={() => setShowCreateModal(true)} 
            />

            <div className="text-center py-10 lg:py-14 px-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 cursor-default">
                <Info className="text-yellow-300" size={16} />
                <span className="text-white/80 text-sm">拖拽调色板进行色彩融合</span>
                <Sparkles className="text-yellow-300" size={14} />
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
                探索无限
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-indigo-200">
                  色彩可能
                </span>
              </h2>
              <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto mb-6 lg:mb-8">
                发现 100+ 精选调色板，拖拽混合创造你的专属配色方案
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <span className="text-white font-bold">{palettes.length}</span>
                  <span className="text-white/60 ml-1">调色板</span>
                </div>
                <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <span className="text-white font-bold">{palettes.reduce((acc, p) => acc + p.likes, 0).toLocaleString()}</span>
                  <span className="text-white/60 ml-1">喜欢</span>
                </div>
                <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                  <span className="text-white font-bold">{new Set(palettes.flatMap(p => p.tags)).size}</span>
                  <span className="text-white/60 ml-1">标签</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <FilterTags 
          availableTags={availableTags} 
          selectedTag={selectedTag} 
          onTagSelect={setSelectedTag} 
          sortBy={sortBy} 
          onSortChange={setSortBy} 
        />

        {/* Palette Grid Section */}
        <div className="relative z-10 pb-16 px-4 pt-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  精选调色板
                </h3>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                共 <span className="font-bold text-indigo-600 dark:text-indigo-400">{filteredPalettes.length}</span> 个结果
              </p>
            </div>

            <PaletteGrid 
              palettes={filteredPalettes} 
              likedPalettes={likedPalettes} 
              onDragStart={handleDragStart} 
              onDrop={handleDrop} 
              draggedPalette={draggedPalette} 
              copyColor={copyColor} 
              onLike={handleLike} 
              onView={handleView} 
            />

            {filteredPalettes.length === 0 && (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center">
                  <Sparkles className="text-indigo-500 dark:text-indigo-400" size={32} />
                </div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  未找到匹配的调色板
                </h4>
                <p className="text-slate-500 dark:text-slate-400">
                  尝试其他搜索词或清除筛选条件
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 py-8 px-4 border-t border-slate-200 dark:border-slate-700">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Palette Fusion © 2024 | 用色彩创造无限可能
            </p>
          </div>
        </footer>
      </div>

      {/* Modals and Overlays */}
      {showCreateModal && (
        <CreateModal 
          onClose={() => setShowCreateModal(false)} 
          onCreate={handleCreate} 
        />
      )}

      {viewingPalette && (
        <ContextVisualizer 
          palette={viewingPalette} 
          onClose={() => setViewingPalette(null)} 
          onExport={() => addToast('已复制到剪贴板!')} 
        />
      )}

      {breedingData && (
        <BreedingOverlay data={breedingData} />
      )}

      {/* Toasts */}
      {toasts.map((toast) => (
        <Toast 
          key={toast.id} 
          message={toast.message} 
          onClose={() => removeToast(toast.id)} 
        />
      ))}
    </div>
  );
};

export default PaletteFusion;
