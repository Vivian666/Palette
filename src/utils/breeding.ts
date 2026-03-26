import { Palette } from '../types/palette';
import { mixColors } from './colorUtils';
import { NAME_MODIFIERS } from '../constants/filters';

export const generateChildGenome = (parent1: Palette, parent2: Palette): string[] => {
  return parent1.colors.map((c1, i) => {
    const c2 = parent2.colors[i];
    const weight = 0.1 + (Math.random() * 0.8);
    return mixColors(c1, c2, weight);
  });
};

export const ensureUniqueColors = (
  existingPalettes: Palette[],
  parent1: Palette,
  parent2: Palette,
  maxAttempts: number = 10
): string[] => {
  let childColors = generateChildGenome(parent1, parent2);
  let attempts = 0;

  while (existingPalettes.some(p => p.colors.join('') === childColors.join('')) && attempts < maxAttempts) {
    childColors = generateChildGenome(parent1, parent2);
    attempts++;
  }

  return childColors;
};

export const generateChildName = (parent1: Palette, parent2: Palette, existingPalettes: Palette[]): string => {
  const p1Words = parent1.name.split(' ');
  const p2Words = parent2.name.split(' ');
  const baseName = `${p1Words[0]} ${p2Words[p2Words.length - 1] || 'Fusion'}`;

  let finalName = baseName;
  let nameAttempts = 0;

  while (existingPalettes.some(p => p.name === finalName)) {
    const modifier = NAME_MODIFIERS[nameAttempts % NAME_MODIFIERS.length];
    const extra = Math.floor(nameAttempts / NAME_MODIFIERS.length) > 0
      ? ` ${Math.floor(nameAttempts / NAME_MODIFIERS.length) + 1}`
      : '';
    finalName = `${baseName} ${modifier}${extra}`;
    nameAttempts++;
  }

  return finalName;
};

export const createChildPalette = (
  parent1: Palette,
  parent2: Palette,
  existingPalettes: Palette[]
): Palette => {
  const childColors = ensureUniqueColors(existingPalettes, parent1, parent2);
  const childName = generateChildName(parent1, parent2, existingPalettes);

  return {
    id: Date.now().toString(),
    colors: childColors,
    name: childName,
    likes: 0,
    tags: ['mixed', 'custom']
  };
};
