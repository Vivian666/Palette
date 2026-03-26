export interface Palette {
  id: string;
  colors: string[];
  name: string;
  likes: number;
  tags: string[];
}

export interface ToastState {
  message: string;
  visible: boolean;
}

export interface BreedingData {
  parent1: Palette;
  parent2: Palette;
  child: Palette;
  stage: BreedingStage;
}

export type BreedingStage = 'mixing' | 'revealing';

export type SortOption = 'popular' | 'newest' | 'name';

export type ViewMode = 'grid' | 'list';

export interface FilterState {
  searchQuery: string;
  sortBy: SortOption;
  selectedTags: string[];
}
