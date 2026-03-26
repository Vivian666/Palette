import React from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="relative w-full max-w-sm">
      <Search 
        className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/50" 
        size={18} 
      />
      <input
        type="text"
        placeholder="搜索名称、标签或色值..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full bg-white/15 backdrop-blur-md border border-white/25 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 focus:bg-white/20 transition-all duration-200 text-sm"
      />
    </div>
  );
};
