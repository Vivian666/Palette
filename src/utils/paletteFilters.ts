import { Palette } from '../types/palette';
import { getLuminance, getSaturation } from './colorUtils';

export const checkMatchesTrending = (palette: Palette): boolean => {
  return palette.likes > 800;
};

export const checkMatchesNew = (palette: Palette): boolean => {
  return parseInt(palette.id) > 1000;
};

export const checkMatchesDarkMode = (palette: Palette): boolean => {
  const darkCount = palette.colors.filter(c => getLuminance(c) < 0.5).length;
  return darkCount >= 2;
};

export const checkMatchesNeon = (palette: Palette): boolean => {
  const saturatedCount = palette.colors.filter(c => getSaturation(c) > 0.7).length;
  return saturatedCount >= 2;
};

export const checkMatchesPastel = (palette: Palette): boolean => {
  const pastelCount = palette.colors.filter(c => getSaturation(c) < 0.6 && getLuminance(c) > 0.6).length;
  return pastelCount >= 2;
};

export const checkMatchesNature = (palette: Palette): boolean => {
  const natureTags = ['nature', 'earth', 'green', 'forest', 'plant'];
  return palette.tags && palette.tags.some(tag => natureTags.includes(tag.toLowerCase()));
};

export const checkMatchesTag = (palette: Palette, tag: string): boolean => {
  return palette.tags && palette.tags.includes(tag.toLowerCase());
};

export const filterPalettesByCategory = (palettes: Palette[], filterKey: string): Palette[] => {
  if (filterKey === 'All') {
    return palettes;
  }

  return palettes.filter(palette => {
    switch (filterKey) {
      case 'Trending':
        return checkMatchesTrending(palette);
      case 'New':
        return checkMatchesNew(palette);
      case 'Dark Mode':
        return checkMatchesDarkMode(palette);
      case 'Neon':
        return checkMatchesNeon(palette);
      case 'Pastel':
        return checkMatchesPastel(palette);
      case 'Nature':
        return checkMatchesNature(palette);
      default:
        return checkMatchesTag(palette, filterKey);
    }
  });
};

export const searchPalettes = (palettes: Palette[], query: string): Palette[] => {
  const lowerQuery = query.toLowerCase();
  return palettes.filter(palette => {
    const matchName = palette.name.toLowerCase().includes(lowerQuery);
    const matchTags = palette.tags && palette.tags.some(tag => tag.toLowerCase().includes(lowerQuery));
    const matchColors = palette.colors.some(color => color.toLowerCase().includes(lowerQuery));
    return matchName || matchTags || matchColors;
  });
};

export const filterAndSearchPalettes = (
  palettes: Palette[],
  filterKey: string,
  searchQuery: string
): Palette[] => {
  let result = palettes;

  if (filterKey !== 'All') {
    result = filterPalettesByCategory(result, filterKey);
  }

  if (searchQuery) {
    const searched = searchPalettes(palettes, searchQuery);
    if (filterKey !== 'All') {
      result = result.filter(p => searched.some(sp => sp.id === p.id));
    } else {
      result = searched;
    }
  }

  return result;
};
