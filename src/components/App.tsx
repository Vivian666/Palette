import { useState } from 'react';
import { Palette as PaletteType } from '../types/palette';
import { usePalettes } from '../hooks/usePalettes';
import { useDarkMode } from '../hooks/useDarkMode';
import { useDragAndDrop } from '../hooks/useDragAndDrop';
import { useToast } from '../hooks/useToast';
import { useSearch } from '../hooks/useSearch';
import { usePaletteFilter } from '../hooks/usePaletteFilter';
import { Header } from './Header';
import { Hero } from './Hero';
import { PaletteCard } from './PaletteCard';
import { EmptyState } from './EmptyState';
import { CreateCard } from './CreateCard';
import { Footer } from './Footer';
import { Toast } from './ui/Toast';
import { BreedingOverlay } from './ui/BreedingOverlay';
import { CreateModal } from './ui/CreateModal';
import { ContextVisualizer } from './ui/ContextVisualizer';
import { getRandomColor, copyToClipboard } from '../utils/colorUtils';
import '../styles/animations.css';

export default function App() {
  const { palettes, addPalette, updatePaletteLikes } = usePalettes();
  const { darkMode, setDarkMode } = useDarkMode();
  const { toastMsg, showToast, hideToast } = useToast();
  const { searchQuery, setSearchQuery, resultsRef, handleSearchKeyDown, clearSearch } = useSearch();
  const { activeFilter, setActiveFilter, filteredPalettes } = usePaletteFilter(palettes, searchQuery);

  const [viewingPalette, setViewingPalette] = useState<PaletteType | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [logoColor, setLogoColor] = useState<string | null>(null);

  const {
    dropTargetId,
    breedingData,
    handleDragStart,
    handleDragEnter,
    handleDrop
  } = useDragAndDrop({
    palettes,
    onAddPalette: addPalette,
    onShowToast: showToast
  });

  const handleCreate = (newPalette: PaletteType) => {
    addPalette(newPalette);
    setIsCreating(false);
    showToast(`调色板 "${newPalette.name}" 已创建！`);
  };

  const handleCopy = (hex: string) => {
    copyToClipboard(hex);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900' : 'bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100'} font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden`}>

      <Header
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        setIsCreating={setIsCreating}
        onSearchKeyDown={handleSearchKeyDown}
      />

      <div className="w-full px-6 sm:px-8 lg:px-12 py-12">
        <Hero
          logoColor={logoColor}
          setLogoColor={setLogoColor}
          setSearchQuery={setSearchQuery}
        />

        <div ref={resultsRef} className="w-full px-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 pb-20">
          {filteredPalettes.length > 0 ? (
            filteredPalettes.map((palette, index) => (
              <div
                key={palette.id}
                onDragEnter={(e) => handleDragEnter(e, palette)}
                className="transform transition-all duration-300"
              >
                <PaletteCard
                  index={index}
                  palette={palette}
                  onDragStart={handleDragStart}
                  onDrop={handleDrop}
                  isDraggingOver={dropTargetId === palette.id}
                  onCopy={handleCopy}
                  onLike={updatePaletteLikes}
                  onView={setViewingPalette}
                />
              </div>
            ))
          ) : (
            <EmptyState onClearSearch={clearSearch} />
          )}

          <CreateCard
            onClick={() => setIsCreating(true)}
            index={filteredPalettes.length}
          />
        </div>

        <Footer />
      </div>

      {viewingPalette && (
        <ContextVisualizer
          palette={viewingPalette}
          onClose={() => setViewingPalette(null)}
          onExport={() => showToast("CSS 已复制到剪贴板！")}
        />
      )}

      {breedingData && (
        <BreedingOverlay data={breedingData} />
      )}

      {isCreating && (
        <CreateModal onClose={() => setIsCreating(false)} onCreate={handleCreate} />
      )}

      {toastMsg && (
        <Toast message={toastMsg} onClose={hideToast} />
      )}
    </div>
  );
}
