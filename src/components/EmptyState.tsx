import React from 'react';
import { Palette } from 'lucide-react';

interface EmptyStateProps {
  searchQuery: string;
  selectedTags: string[];
  onClearFilters: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  searchQuery,
  selectedTags,
  onClearFilters,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
        <Palette size={32} className="text-gray-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
        No palettes found
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-4">
        {searchQuery || selectedTags.length > 0
          ? 'Try adjusting your search or filters'
          : 'Create your first palette to get started'}
      </p>
      {(searchQuery || selectedTags.length > 0) && (
        <button
          onClick={onClearFilters}
          className="px-4 py-2 bg-violet-500 text-white rounded-lg hover:bg-violet-600 transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};
