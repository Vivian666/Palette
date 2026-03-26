import React, { useEffect } from 'react';
import {
  Toast,
  BreedingOverlay,
  PaletteCard,
  Header,
  TagFilter,
  ExportModal,
  EmptyState,
} from './components';
import { usePalettes, useFilter, useDrag, useUI } from './hooks';
import './styles/animations.css';
import './styles/components.css';

const PaletteApp: React.FC = () => {
  const {
    palettes,
    likedPalettes,
    breedingData,
    handleLike,
    handleRegenerate,
    handleAddPalette,
    startBreeding,
    advanceBreedingStage,
    completeBreeding,
  } = usePalettes();

  const {
    filterState,
    allTags,
    filteredAndSortedPalettes,
    setSearchQuery,
    setSortBy,
    toggleTag,
    clearFilters,
  } = useFilter(palettes);

  const {
    darkMode,
    viewMode,
    toast,
    showExportModal,
    selectedPaletteForExport,
    toggleDarkMode,
    toggleViewMode,
    showToast,
    hideToast,
    openExportModal,
    closeExportModal,
  } = useUI();

  const { dragState, handleDragStart, handleDragOver, handleDrag, handleDrop, handleDragEnd } =
    useDrag(startBreeding, !!breedingData);

  useEffect(() => {
    if (breedingData?.stage === 'mixing') {
      const timer = setTimeout(() => {
        advanceBreedingStage();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [breedingData, advanceBreedingStage]);

  const onCopy = (color: string) => {
    showToast(`Copied ${color} to clipboard!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header
        darkMode={darkMode}
        viewMode={viewMode}
        searchQuery={filterState.searchQuery}
        sortBy={filterState.sortBy}
        onToggleDarkMode={toggleDarkMode}
        onToggleViewMode={toggleViewMode}
        onAddPalette={handleAddPalette}
        onSearchChange={setSearchQuery}
        onSortChange={setSortBy}
      />

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg sm:rounded-xl border border-violet-200 dark:border-violet-800">
          <p className="text-xs sm:text-sm text-violet-700 dark:text-violet-300 text-center">
            Drag one palette onto another to create a new blended palette!
          </p>
        </div>

        <TagFilter
          allTags={allTags}
          selectedTags={filterState.selectedTags}
          onToggleTag={toggleTag}
          onClearFilters={clearFilters}
        />

        {filteredAndSortedPalettes.length === 0 ? (
          <EmptyState
            searchQuery={filterState.searchQuery}
            selectedTags={filterState.selectedTags}
            onClearFilters={clearFilters}
          />
        ) : (
          <div
            className={`grid gap-4 sm:gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1 max-w-2xl mx-auto'
            }`}
          >
            {filteredAndSortedPalettes.map((palette) => (
              <PaletteCard
                key={palette.id}
                palette={palette}
                isLiked={likedPalettes.has(palette.id)}
                isDragging={dragState.isDragging && dragState.draggedPalette?.id === palette.id}
                onLike={handleLike}
                onCopy={onCopy}
                onRegenerate={handleRegenerate}
                onExport={openExportModal}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrag={handleDrag}
                onDrop={handleDrop}
                onDragEnd={handleDragEnd}
              />
            ))}
          </div>
        )}
      </main>

      {toast.visible && <Toast message={toast.message} onClose={hideToast} />}

      {breedingData && <BreedingOverlay data={breedingData} onComplete={completeBreeding} />}

      <ExportModal
        isOpen={showExportModal}
        colors={selectedPaletteForExport}
        onClose={closeExportModal}
        onCopy={onCopy}
      />
    </div>
  );
};

export default PaletteApp;
