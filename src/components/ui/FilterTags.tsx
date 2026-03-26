import React, { useState } from 'react';
import { Filter, ChevronDown, ChevronUp } from 'lucide-react';

interface FilterTagsProps {
  availableTags: string[];
  selectedTag: string;
  onTagSelect: (tag: string) => void;
  sortBy: 'most-liked' | 'newest' | 'all';
  onSortChange: (sort: 'most-liked' | 'newest' | 'all') => void;
}

export const FilterTags: React.FC<FilterTagsProps> = ({
  availableTags,
  selectedTag,
  onTagSelect,
  sortBy,
  onSortChange
}) => {
  const displayTags = availableTags.slice(0, 16);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  return (
    <div className="sticky top-[56px] lg:top-[64px] z-40 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Desktop Layout */}
        <div className="hidden lg:block space-y-3">
          {/* Tag Buttons */}
          <div className="flex flex-wrap gap-2 justify-center">
            {displayTags.map((tag) => (
              <button
                key={tag}
                onClick={() => onTagSelect(tag)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${selectedTag === tag 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30' 
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600'
                }`}
              >
                {tag === 'all' ? '全部' : tag}
              </button>
            ))}
          </div>
          
          {/* Sort Buttons */}
          <div className="flex justify-center gap-2">
            <button
              onClick={() => onSortChange('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${sortBy === 'all' 
                ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white font-semibold' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              默认排序
            </button>
            <button
              onClick={() => onSortChange('most-liked')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${sortBy === 'most-liked' 
                ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white font-semibold' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              最受欢迎
            </button>
            <button
              onClick={() => onSortChange('newest')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${sortBy === 'newest' 
                ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white font-semibold' 
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
              }`}
            >
              最新上传
            </button>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium"
              >
                <Filter size={16} />
                筛选
                {isMobileFilterOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {selectedTag !== 'all' && (
                <span className="px-2 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium">
                  {selectedTag}
                </span>
              )}
            </div>
            
            <div className="flex gap-1">
              <button
                onClick={() => onSortChange('all')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${sortBy === 'all' 
                  ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                默认
              </button>
              <button
                onClick={() => onSortChange('most-liked')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${sortBy === 'most-liked' 
                  ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                热门
              </button>
              <button
                onClick={() => onSortChange('newest')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${sortBy === 'newest' 
                  ? 'bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-white' 
                  : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                最新
              </button>
            </div>
          </div>

          {/* Mobile Filter Dropdown */}
          {isMobileFilterOpen && (
            <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700 animate-fade-in">
              <div className="flex flex-wrap gap-2">
                {displayTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      onTagSelect(tag);
                      setIsMobileFilterOpen(false);
                    }}
                    className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all ${selectedTag === tag 
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {tag === 'all' ? '全部' : tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
