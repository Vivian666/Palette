export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

export const componentToHex = (c: number): string => {
  const hex = Math.round(c).toString(16);
  return hex.length === 1 ? "0" + hex : hex;
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
};

export const mixColors = (color1: string, color2: string, weight: number = 0.5): string => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return color1;

  const r = rgb1.r * (1 - weight) + rgb2.r * weight;
  const g = rgb1.g * (1 - weight) + rgb2.g * weight;
  const b = rgb1.b * (1 - weight) + rgb2.b * weight;

  return rgbToHex(r, g, b);
};

export const getLuminance = (hex: string): number => {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const a = [rgb.r, rgb.g, rgb.b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};

export const getTextColor = (hex: string): string => {
  return getLuminance(hex) > 0.5 ? '#000000' : '#FFFFFF';
};

export const getSaturation = (hex: string): number => {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let s;
  if (max === min) {
    s = 0;
  } else {
    const d = max - min;
    s = max > 0.5 ? d / (2 - max - min) : d / (max + min);
  }
  return s;
};

export const getRandomColor = (): string => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

export const copyToClipboard = (text: string): void => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  textArea.style.top = "0";
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Unable to copy to clipboard', err);
  }
  
  document.body.removeChild(textArea);
};

export const breedPalettes = (palette1: string[], palette2: string[]): string[] => {
  return palette1.map((color, index) => mixColors(color, palette2[index], Math.random()));
};

export const generatePaletteName = (): string => {
  const prefixes = ['Ocean', 'Sunset', 'Forest', 'Sky', 'Mountain', 'Garden', 'Crimson', 'Amber', 'Emerald', 'Sapphire', 'Velvet', 'Dusk', 'Dawn', 'Coral', 'Mint', 'Lavender', 'Peach', 'Slate', 'Rose', 'Teal'];
  const suffixes = ['Wave', 'Glow', 'Breeze', 'Shade', 'Tone', 'Blend', 'Mix', 'Harmony', 'Dream', 'Vibe', 'Burst', 'Hue', 'Mist', 'Dew', 'Spark', 'Flare', 'Whisper', 'Echo', 'Pulse', 'Ripple'];
  
  return `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
};
