import React, { useState } from 'react';
import { Palette, Plus, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onCreateClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  onToggleTheme,
  searchTerm,
  onSearchChange,
  onCreateClick
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 py-3 px-4 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-3">
          {/* Logo - Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Palette className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold text-white">Palette Fusion</h1>
          </div>

          {/* Logo - Mobile (only icon) */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Palette className="text-white" size={16} />
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:block flex-1 max-w-md mx-4">
            <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
          </div>

          {/* Mobile Search + Actions */}
          <div className="flex lg:hidden items-center gap-2 flex-1">
            <div className="flex-1">
              <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} />
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-white/20 backdrop-blur-sm text-white"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
            <button
              onClick={onCreateClick}
              className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/20 backdrop-blur-sm text-white font-semibold shadow-lg hover:bg-white/30 transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              <Plus size={18} />
              创建调色板
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 animate-fade-in">
            <div className="flex items-center justify-between">
              <ThemeToggle isDarkMode={isDarkMode} onToggle={onToggleTheme} />
              <button
                onClick={onCreateClick}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/20 backdrop-blur-sm text-white font-medium text-sm"
              >
                <Plus size={16} />
                创建
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
