export interface Palette {
 id: string;
 name: string;
 colors: string[];
 likes: number;
 tags: string[];
}
export interface BreedingData {
 parent1: Palette;
 parent2: Palette;
 child: Palette;
 stage: 'mixing' | 'revealing';
}
export interface ToastMessage {
 id: string;
 message: string;
}
export type FilterType = 'all' | 'most-liked' | 'newest';

