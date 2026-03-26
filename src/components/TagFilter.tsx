import React from 'react';
import { X, ChevronRight } from 'lucide-react';

interface TagFilterProps {
  allTags: string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearFilters: () => void;
}

export const TagFilter: React.FC<TagFilterProps> = ({
  allTags,
  selectedTags,
  onToggleTag,
  onClearFilters,
}) => {
  if (allTags.length === 0) return null;

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-4 mb-3 sm:mb-6">
      <div className="flex items-center justify-between mb-2 sm:mb-3">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1 sm:gap-2">
          <ChevronRight size={14} className="text-violet-500" />
          <span className="hidden sm:inline">Filter by Tags</span>
          <span className="sm:hidden">Tags</span>
        </h3>
        {selectedTags.length > 0 && (
          <button
            onClick={onClearFilters}
            className="text-[10px] sm:text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 flex items-center gap-0.5 sm:gap-1"
          >
            <X size={10} />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1 sm:gap-2 max-h-16 sm:max-h-24 overflow-y-auto">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => onToggleTag(tag)}
            className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium transition-all ${
              selectedTags.includes(tag)
                ? 'bg-violet-500 text-white shadow-md shadow-violet-500/25'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};
