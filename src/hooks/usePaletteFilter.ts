import { useState, useMemo } from 'react';
import { Palette } from '../types/palette';
import { FILTER_MAP } from '../constants/filters';
import { filterAndSearchPalettes } from '../utils/paletteFilters';

export const usePaletteFilter = (palettes: Palette[], searchQuery: string) => {
  const [activeFilter, setActiveFilter] = useState<string>('全部');

  const filteredPalettes = useMemo(() => {
    const filterKey = FILTER_MAP[activeFilter] || activeFilter;
    return filterAndSearchPalettes(palettes, filterKey, searchQuery);
  }, [palettes, activeFilter, searchQuery]);

  return {
    activeFilter,
    setActiveFilter,
    filteredPalettes
  };
};
