import { useState, useMemo } from 'react';
import { Palette } from '../types/palette';
import { ALL_TAGS } from '../constants/initialPalettes';

export const useFilter = (palettes: Palette[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [sortBy, setSortBy] = useState<'most-liked' | 'newest' | 'all'>('all');

  const filteredPalettes = useMemo(() => {
    let result = [...palettes];

    if (searchTerm) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(
        p => p.name.toLowerCase().includes(term) || 
             p.tags.some(t => t.toLowerCase().includes(term)) ||
             p.colors.some(c => c.toLowerCase() === term || c.toLowerCase().includes(term.replace('#', '')))
      );
    }

    if (selectedTag !== 'all') {
      result = result.filter(p => p.tags.includes(selectedTag));
    }

    if (sortBy === 'most-liked') {
      result.sort((a, b) => b.likes - a.likes);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
    }

    return result;
  }, [palettes, searchTerm, selectedTag, sortBy]);

  return {
    searchTerm,
    setSearchTerm,
    selectedTag,
    setSelectedTag,
    sortBy,
    setSortBy,
    filteredPalettes,
    availableTags: ALL_TAGS
  };
};
