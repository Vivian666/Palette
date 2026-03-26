import React from 'react';
import { Sun, Moon, Plus, Layout, Search, Sliders } from 'lucide-react';
import { ViewMode, SortOption } from '../types/palette';

interface HeaderProps {
  darkMode: boolean;
  viewMode: ViewMode;
  searchQuery: string;
  sortBy: SortOption;
  onToggleDarkMode: () => void;
  onToggleViewMode: () => void;
  onAddPalette: () => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sortBy: SortOption) => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  viewMode,
  searchQuery,
  sortBy,
  onToggleDarkMode,
  onToggleViewMode,
  onAddPalette,
  onSearchChange,
  onSortChange,
}) => {
  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25 flex-shrink-0">
              <span className="text-white text-lg sm:text-xl">🎨</span>
            </div>
            <div className="leading-tight">
              <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
                Color Palette
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 -mt-0.5">Discover & Create</p>
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
            <div className="relative w-full">
              <Search
                size={18}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search palettes..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-xl focus:ring-2 focus:ring-violet-500 focus:bg-white dark:focus:bg-gray-700 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="px-2 sm:px-3 py-1.5 sm:py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg sm:rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-violet-500"
            >
              <option value="popular">Popular</option>
              <option value="newest">New</option>
              <option value="name">Name</option>
            </select>

            <button
              onClick={onToggleViewMode}
              className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg sm:rounded-xl transition-colors"
              title={`Switch to ${viewMode === 'grid' ? 'list' : 'grid'} view`}
            >
              <Layout size={18} className="text-gray-600 dark:text-gray-300" />
            </button>

            <button
              onClick={onToggleDarkMode}
              className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg sm:rounded-xl transition-colors"
              title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
            >
              {darkMode ? (
                <Sun size={18} className="text-yellow-500" />
              ) : (
                <Moon size={18} className="text-gray-600" />
              )}
            </button>

            <button
              onClick={onAddPalette}
              className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg sm:rounded-xl font-medium shadow-lg shadow-violet-500/25 hover:shadow-xl hover:scale-105 transition-all text-sm"
            >
              <Plus size={16} />
              <span className="hidden sm:inline text-xs sm:text-sm">New</span>
            </button>
          </div>
        </div>
        
        <div className="md:hidden pb-3">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-gray-100 dark:bg-gray-800 border-0 rounded-lg text-sm"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
