export interface Palette {
  id: string;
  colors: string[];
  name: string;
  likes: number;
  tags: string[];
}

export interface BreedingData {
  parent1: Palette;
  parent2: Palette;
  child: Palette;
  stage: 'mixing' | 'revealing';
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export type FilterType = 'All' | 'Trending' | 'Neon' | 'Pastel' | 'Dark Mode' | 'Nature';

export type FilterMap = Record<string, string>;
