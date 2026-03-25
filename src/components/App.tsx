import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Heart, Copy, RefreshCw, X, Eye, Plus, Sun, Moon, ArrowRight, Sparkles, Zap, Palette, Share2, Download, Check, Sliders, Layout, ChevronRight, Search, Dna } from 'lucide-react';
import './components.css';

// --- Utility Functions ---

const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const componentToHex = (c: number): string => {
  let hex = Math.round(c).toString(16);
  return hex.length === 1 ? "0" + hex : hex;
};

const rgbToHex = (r: number, g: number, b: number): string => {
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
};

const mixColors = (color1: string, color2: string, weight: number = 0.5): string => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return color1;

  const r = rgb1.r * (1 - weight) + rgb2.r * weight;
  const g = rgb1.g * (1 - weight) + rgb2.g * weight;
  const b = rgb1.b * (1 - weight) + rgb2.b * weight;

  return rgbToHex(r, g, b);
};

const getLuminance = (hex: string): number => {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const a = [rgb.r, rgb.g, rgb.b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};

const getTextColor = (hex: string): string => {
  return getLuminance(hex) > 0.5 ? '#000000' : '#FFFFFF';
};

const getSaturation = (hex: string): number => {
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

const getRandomColor = (): string => {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

// Robust copy function for iframes
const copyToClipboard = (text: string): void => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    
    // Ensure it's not visible but part of the DOM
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

// --- Initial Data ---

const INITIAL_PALETTES = [
  { id: '1', colors: ['#2C3E50', '#E74C3C', '#ECF0F1', '#3498DB'], name: 'Metric Prime', likes: 1240, tags: ['flat', 'ui'] },
  { id: '2', colors: ['#F7DC6F', '#F1948A', '#A569BD', '#5DADE2'], name: 'Pastel Dreams', likes: 890, tags: ['pastel', 'soft'] },
  { id: '3', colors: ['#0F172A', '#1E293B', '#38BDF8', '#0EA5E9'], name: 'Deep Ocean', likes: 650, tags: ['blue', 'dark'] },
  { id: '4', colors: ['#145A32', '#27AE60', '#82E0AA', '#F4D03F'], name: 'Forest Walk', likes: 420, tags: ['green', 'nature'] },
  { id: '5', colors: ['#641E16', '#922B21', '#D98880', '#FADBD8'], name: 'Rosewood', likes: 310, tags: ['red', 'warm'] },
  { id: '6', colors: ['#F39C12', '#D35400', '#BA4A00', '#1A5276'], name: 'Desert Night', likes: 550, tags: ['orange', 'contrast'] },
  { id: '7', colors: ['#00F5D4', '#00BBF9', '#F15BB5', '#FEE440'], name: 'Cyber Neon', likes: 2130, tags: ['neon', 'vibrant'] },
  { id: '8', colors: ['#4A235A', '#884EA0', '#D2B4DE', '#EBDEF0'], name: 'Royal Velvet', likes: 780, tags: ['purple', 'luxury'] },
  { id: '9', colors: ['#2C3E50', '#E67E22', '#F1C40F', '#ECF0F1'], name: 'Solar Flare', likes: 410, tags: ['warm', 'space'] },
  { id: '10', colors: ['#1A5276', '#2980B9', '#A9CCE3', '#D4E6F1'], name: 'Glacial Ice', likes: 520, tags: ['cold', 'blue'] },
  { id: '11', colors: ['#196F3D', '#52BE80', '#A9DFBF', '#F9E79F'], name: 'Spring Bud', likes: 330, tags: ['nature', 'green'] },
  { id: '12', colors: ['#6C3483', '#AF7AC5', '#E8DAEF', '#F4ECF7'], name: 'Lavender Mist', likes: 670, tags: ['purple', 'pastel'] },
  { id: '13', colors: ['#922B21', '#C0392B', '#E6B0AA', '#F2D7D5'], name: 'Cherry Blossom', likes: 450, tags: ['red', 'pink'] },
  { id: '14', colors: ['#D35400', '#E59866', '#F6DDCC', '#FDF2E9'], name: 'Terracotta', likes: 380, tags: ['earth', 'orange'] },
  { id: '15', colors: ['#212F3C', '#566573', '#ABB2B9', '#D5D8DC'], name: 'Urban Grey', likes: 290, tags: ['monochrome', 'ui'] },
  { id: '16', colors: ['#17202A', '#CB4335', '#F1948A', '#FADBD8'], name: 'Night Rose', likes: 560, tags: ['dark', 'romantic'] },
  { id: '17', colors: ['#117864', '#1ABC9C', '#76D7C4', '#D1F2EB'], name: 'Mint Chip', likes: 720, tags: ['fresh', 'green'] },
  { id: '18', colors: ['#7D3C98', '#BB8FCE', '#D2B4DE', '#F5EEF8'], name: 'Amethyst', likes: 490, tags: ['purple', 'jewel'] },
  { id: '19', colors: ['#7B241C', '#C0392B', '#D98880', '#E6B0AA'], name: 'Brick Red', likes: 340, tags: ['warm', 'rustic'] },
  { id: '20', colors: ['#1F618D', '#5499C7', '#A9CCE3', '#EAF2F8'], name: 'Steel Blue', likes: 460, tags: ['corporate', 'blue'] },
  { id: '21', colors: ['#0E6251', '#148F77', '#73C6B6', '#D0ECE7'], name: 'Sea Glass', likes: 580, tags: ['teal', 'calm'] },
  { id: '22', colors: ['#512E5F', '#884EA0', '#D7BDE2', '#EBDEF0'], name: 'Grape Soda', likes: 610, tags: ['purple', 'pop'] },
  { id: '23', colors: ['#7E5109', '#AF601A', '#F39C12', '#F9E79F'], name: 'Honey Bee', likes: 430, tags: ['yellow', 'nature'] },
  { id: '24', colors: ['#6E2C00', '#A04000', '#E59866', '#F6DDCC'], name: 'Coffee Roast', likes: 540, tags: ['brown', 'warm'] },
  { id: '25', colors: ['#424949', '#7F8C8D', '#B3B6B7', '#E5E7E9'], name: 'Slate', likes: 310, tags: ['minimal', 'grey'] },
  { id: '26', colors: ['#0B5345', '#117A65', '#48C9B0', '#A3E4D7'], name: 'Emerald City', likes: 690, tags: ['green', 'vibrant'] },
  { id: '27', colors: ['#4A235A', '#6C3483', '#AF7AC5', '#E8DAEF'], name: 'Witchcraft', likes: 820, tags: ['dark', 'purple'] },
  { id: '28', colors: ['#9A7D0A', '#D4AC0D', '#F1C40F', '#FCF3CF'], name: 'Gold Rush', likes: 470, tags: ['yellow', 'luxury'] },
  { id: '29', colors: ['#1B4F72', '#2E86C1', '#85C1E9', '#D6EAF8'], name: 'Blueberry', likes: 530, tags: ['blue', 'food'] },
  { id: '30', colors: ['#641E16', '#A93226', '#E74C3C', '#F5B7B1'], name: 'Red Velvet', likes: 640, tags: ['red', 'dessert'] },
  { id: '31', colors: ['#000000', '#1C2833', '#45B39D', '#58D68D'], name: 'Matrix Code', likes: 1100, tags: ['neon', 'dark'] },
  { id: '32', colors: ['#2E4053', '#F4D03F', '#F8C471', '#FDEBD0'], name: 'Night Taxi', likes: 390, tags: ['contrast', 'yellow'] },
  { id: '33', colors: ['#34495E', '#8E44AD', '#9B59B6', '#D7BDE2'], name: 'Twilight', likes: 710, tags: ['purple', 'blue'] },
  { id: '34', colors: ['#145A32', '#229954', '#58D68D', '#ABEBC6'], name: 'Jungle', likes: 480, tags: ['green', 'nature'] },
  { id: '35', colors: ['#78281F', '#B03A2E', '#EC7063', '#F5B7B1'], name: 'Coral Reef', likes: 500, tags: ['red', 'orange'] },
  { id: '36', colors: ['#FF007F', '#FF00FF', '#7F00FF', '#0000FF'], name: 'Vaporwave', likes: 1500, tags: ['neon', 'retro'] },
  { id: '37', colors: ['#FF5733', '#C70039', '#900C3F', '#581845'], name: 'Sunset Blvd', likes: 920, tags: ['warm', 'dark'] },
  { id: '38', colors: ['#008080', '#20B2AA', '#40E0D0', '#7FFFD4'], name: 'Teal Appeal', likes: 660, tags: ['teal', 'fresh'] },
  { id: '39', colors: ['#3B185F', '#A12568', '#FEC260', '#F1FAEE'], name: 'Night Lights', likes: 780, tags: ['contrast', 'vibrant'] },
  { id: '40', colors: ['#283618', '#606C38', '#FEFAE0', '#DDA15E'], name: 'Camping Trip', likes: 840, tags: ['earth', 'nature'] },
  { id: '41', colors: ['#22223B', '#4A4E69', '#9A8C98', '#F2E9E4'], name: 'Old Paper', likes: 590, tags: ['vintage', 'muted'] },
  { id: '42', colors: ['#264653', '#2A9D8F', '#E9C46A', '#F4A261'], name: 'Coastal', likes: 950, tags: ['summer', 'warm'] },
  { id: '43', colors: ['#E63946', '#F1FAEE', '#A8DADC', '#457B9D'], name: 'Patriotic', likes: 420, tags: ['blue', 'red'] },
  { id: '44', colors: ['#003049', '#D62828', '#F77F00', '#FCBF49'], name: 'Primary Pop', likes: 630, tags: ['bold', 'retro'] },
  { id: '45', colors: ['#CCD5AE', '#E9EDC9', '#FEFAE0', '#FAEDCD'], name: 'Matcha Latte', likes: 880, tags: ['pastel', 'green'] },
  { id: '46', colors: ['#03071E', '#370617', '#6A040F', '#9D0208'], name: 'Blood Moon', likes: 740, tags: ['dark', 'red'] },
  { id: '47', colors: ['#8ECAE6', '#219EBC', '#023047', '#FFB703'], name: 'Beach Day', likes: 670, tags: ['summer', 'blue'] },
  { id: '48', colors: ['#F94144', '#F3722C', '#F8961E', '#F9844A'], name: 'Spice Market', likes: 550, tags: ['warm', 'orange'] },
  { id: '49', colors: ['#5F0F40', '#9A031E', '#FB8B24', '#E36414'], name: 'Autumn Leaves', likes: 620, tags: ['fall', 'warm'] },
  { id: '50', colors: ['#9B5DE5', '#F15BB5', '#FEE440', '#00BBF9'], name: 'Candy Shop', likes: 1150, tags: ['bright', 'fun'] },
  { id: '51', colors: ['#2B2D42', '#8D99AE', '#EDF2F4', '#EF233C'], name: 'Modern UI', likes: 790, tags: ['clean', 'ui'] },
  { id: '52', colors: ['#006D77', '#83C5BE', '#EDF6F9', '#FFDDD2'], name: 'Spa Day', likes: 680, tags: ['calm', 'pastel'] },
  { id: '53', colors: ['#355070', '#6D597A', '#B56576', '#E56B6F'], name: 'Mauve Mood', likes: 470, tags: ['muted', 'purple'] },
  { id: '54', colors: ['#1A535C', '#4ECDC4', '#F7FFF7', '#FF6B6B'], name: 'Watermelon', likes: 910, tags: ['fresh', 'contrast'] },
  { id: '55', colors: ['#540D6E', '#EE4266', '#FFD23F', '#3BCEAC'], name: 'Arcade Game', likes: 860, tags: ['neon', 'fun'] },
  { id: '56', colors: ['#7400B8', '#6930C3', '#5E60CE', '#5390D9'], name: 'Deep Space', likes: 730, tags: ['blue', 'purple'] },
  { id: '57', colors: ['#000000', '#14213D', '#FCA311', '#E5E5E5'], name: 'Black & Gold', likes: 1050, tags: ['luxury', 'dark'] },
  { id: '58', colors: ['#606C38', '#283618', '#FEFAE0', '#DDA15E'], name: 'Olive Garden', likes: 540, tags: ['earth', 'green'] },
  { id: '59', colors: ['#ABC2FE', '#FFFFFF', '#F9CC5E', '#000000'], name: 'Undr Horizon', likes: 999, tags: ['blue', 'contrast', 'yellow'] },
  { id: '60', colors: ['#FAF3E1', '#F5E7C6', '#FF6D1F', '#222222'], name: 'Citrus Contrast', likes: 410, tags: ['orange', 'warm', 'contrast'] },
  { id: '61', colors: ['#CCE5CF', '#3DB6B1', '#1581BF', '#F6B1CE'], name: 'Pastel Pop', likes: 520, tags: ['pastel', 'teal', 'pink'] },
  { id: '62', colors: ['#ABE0F0', '#FFEE91', '#F5C857', '#E2852E'], name: 'Sunny Day', likes: 630, tags: ['blue', 'yellow', 'bright'] },
  { id: '63', colors: ['#A3D78A', '#C1E59F', '#FF937E', '#FF5555'], name: 'Watermelon Sugar', likes: 740, tags: ['green', 'red', 'fresh'] },
  { id: '64', colors: ['#67B2D8', '#BF124D', '#76153C', '#5A0E24'], name: 'Berry Blue', likes: 350, tags: ['blue', 'red', 'dark'] },
  { id: '65', colors: ['#F3E8DF', '#E8D1C5', '#57595B', '#452829'], name: 'Minimal Chic', likes: 860, tags: ['minimal', 'brown', 'neutral'] },
  { id: '66', colors: ['#AEDEFC', '#EDFFF0', '#FDEDED', '#F875AA'], name: 'Cotton Candy', likes: 970, tags: ['pastel', 'pink', 'blue'] },
  { id: '67', colors: ['#007E6E', '#73AF6F', '#E7DEAF', '#D7C097'], name: 'Nature Walk', likes: 480, tags: ['green', 'earth', 'teal'] },
  { id: '68', colors: ['#CE7E5A', '#DDC57A', '#F9E7B2', '#D34E4E'], name: 'Spice Route', likes: 590, tags: ['warm', 'orange', 'red'] },
  { id: '69', colors: ['#778873', '#A1BC98', '#D2DCB6', '#F1F3E0'], name: 'Sage Garden', likes: 700, tags: ['green', 'calm', 'earth'] },
  { id: '70', colors: ['#EBD5AB', '#8BAE66', '#628141', '#E67E22'], name: 'Forest Fox', likes: 610, tags: ['green', 'orange', 'nature'] },
  { id: '71', colors: ['#8CA9FF', '#AAC4F5', '#FFF8DE', '#FFF2C6'], name: 'Dreamy Sky', likes: 820, tags: ['blue', 'pastel', 'soft'] },
  { id: '72', colors: ['#060771', '#FFE08F', '#FF6C0C', '#BF1A1A'], name: 'Sunset Sea', likes: 930, tags: ['blue', 'orange', 'contrast'] },
  { id: '73', colors: ['#43334C', '#E83C91', '#FF8FB7', '#F8F4EC'], name: 'Berry Smoothie', likes: 440, tags: ['purple', 'pink', 'dark'] },
  { id: '74', colors: ['#FF5656', '#FFA239', '#FEEE91', '#8CE4FF'], name: 'Summer Fun', likes: 650, tags: ['bright', 'red', 'blue'] },
  { id: '75', colors: ['#850E35', '#EE6983', '#FFC4C4', '#FCF5EE'], name: 'Rose Petal', likes: 760, tags: ['red', 'pink', 'romantic'] },
  { id: '76', colors: ['#FFD3D5', '#E49BA6', '#92487A', '#540863'], name: 'Purple Rain', likes: 870, tags: ['purple', 'pink', 'gradient'] },
  { id: '77', colors: ['#FFDEB9', '#FE6244', '#DC0E0E', '#62109F'], name: 'Retro Sunset', likes: 380, tags: ['red', 'purple', 'retro'] },
  { id: '78', colors: ['#C9B59C', '#D9CFC7', '#EFE9E3', '#F9F8F6'], name: 'Latte Art', likes: 590, tags: ['brown', 'neutral', 'minimal'] },
  { id: '79', colors: ['#D6F4ED', '#87BAC3', '#53629E', '#473472'], name: 'Mystic River', likes: 600, tags: ['teal', 'purple', 'cool'] },
  { id: '80', colors: ['#F5F1DC', '#FF8040', '#0046FF', '#001BB7'], name: 'Electric Sport', likes: 910, tags: ['blue', 'orange', 'vibrant'] },
  { id: '81', colors: ['#FFF8D4', '#A3B087', '#435663', '#313647'], name: 'Vintage Book', likes: 420, tags: ['green', 'dark', 'vintage'] },
  { id: '82', colors: ['#000000', '#4A70A9', '#8FABD4', '#EFECE3'], name: 'Denim & White', likes: 830, tags: ['blue', 'dark', 'classic'] },
  { id: '83', colors: ['#31694E', '#658C58', '#BBC863', '#F0E491'], name: 'Olive Branch', likes: 540, tags: ['green', 'yellow', 'earth'] },
  { id: '84', colors: ['#F7F1DE', '#C4A484', '#B87C4C', '#A8BBA3'], name: 'Earthy Tone', likes: 650, tags: ['brown', 'earth', 'neutral'] },
  { id: '85', colors: ['#C1785A', '#305669', '#8ABEB9', '#B7E5CD'], name: 'Rust & Teal', likes: 760, tags: ['teal', 'orange', 'contrast'] },
  { id: '86', colors: ['#F4F4F4', '#1D546C', '#1A3D64', '#0C2B4E'], name: 'Arctic Navy', likes: 870, tags: ['blue', 'dark', 'cold'] },
  { id: '87', colors: ['#703B3B', '#A18D6D', '#E1D0B3', '#9BB4C0'], name: 'Cozy Cabin', likes: 380, tags: ['brown', 'warm', 'grey'] },
  { id: '88', colors: ['#A72703', '#FCB53B', '#FFE797', '#84994F'], name: 'Harvest', likes: 690, tags: ['orange', 'yellow', 'warm'] },
  { id: '89', colors: ['#174143', '#427A76', '#F9B487', '#F5E5E1'], name: 'Teal Peach', likes: 700, tags: ['teal', 'orange', 'contrast'] },
  { id: '90', colors: ['#5B532C', '#63A361', '#FFC50F', '#FDE7B3'], name: 'Lemon Tree', likes: 810, tags: ['green', 'yellow', 'bright'] },
  { id: '91', colors: ['#93BFC7', '#ABE7B2', '#CBF3BB', '#ECF4E8'], name: 'Fresh Mint', likes: 520, tags: ['green', 'blue', 'fresh'] },
  { id: '92', colors: ['#FFF2EF', '#FFDBB6', '#F7A5A5', '#1A2A4F'], name: 'Navy Coral', likes: 930, tags: ['pink', 'blue', 'contrast'] },
  { id: '93', colors: ['#B7A3E3', '#C2E2FA', '#FFF1CB', '#FF8F8F'], name: 'Pastel Party', likes: 440, tags: ['pastel', 'purple', 'pink'] },
  { id: '94', colors: ['#EEEEEE', '#CBD99B', '#F87B1B', '#11224E'], name: 'Retro Sport', likes: 650, tags: ['orange', 'blue', 'retro'] },
  { id: '95', colors: ['#4E61D3', '#CFADC1', '#E9D484', '#F4F754'], name: 'Funky Town', likes: 760, tags: ['blue', 'yellow', 'fun'] },
  { id: '96', colors: ['#C66E52', '#E9B63B', '#ECD5BC', '#758A93'], name: 'Autumn Vibe', likes: 870, tags: ['orange', 'grey', 'warm'] },
  { id: '97', colors: ['#FFE6D4', '#FFC69D', '#E06B80', '#CD2C58'], name: 'Peachy Pink', likes: 980, tags: ['pink', 'orange', 'warm'] },
  { id: '98', colors: ['#E5E9C5', '#9ECFD4', '#70B2B2', '#016B61'], name: 'Ocean Breeze', likes: 490, tags: ['teal', 'green', 'calm'] },
  { id: '99', colors: ['#957C62', '#E2B59A', '#FFE1AF', '#B77466'], name: 'Soft Clay', likes: 600, tags: ['brown', 'warm', 'earth'] },
  { id: '100', colors: ['#EEEEEE', '#CBCBCB', '#B7B89F', '#777C6D'], name: 'Urban Nature', likes: 710, tags: ['grey', 'green', 'neutral'] },
  { id: '101', colors: ['#FFC400', '#FF3F7F', '#8C00FF', '#450693'], name: 'Cyber Punk', likes: 1220, tags: ['neon', 'purple', 'pink'] },
  { id: '102', colors: ['#B3BFFF', '#DD7BDF', '#FFBBE1', '#FFF58A'], name: 'Unicorn', likes: 1330, tags: ['pastel', 'pink', 'purple'] },
  { id: '103', colors: ['#FBF3D1', '#DEDED1', '#C5C7BC', '#B6AE9F'], name: 'Neutral Sage', likes: 540, tags: ['green', 'neutral', 'minimal'] },
  { id: '104', colors: ['#043915', '#4C763B', '#B0CE88', '#FFFD8F'], name: 'Deep Forest', likes: 650, tags: ['green', 'dark', 'nature'] },
  { id: '105', colors: ['#3B9797', '#16476A', '#132440', '#BF092F'], name: 'Nautical', likes: 760, tags: ['blue', 'red', 'dark'] },
  { id: '106', colors: ['#561530', '#811844', '#9E1C60', '#F5AD18'], name: 'Sunset Berry', likes: 870, tags: ['purple', 'orange', 'rich'] },
  { id: '107', colors: ['#211832', '#412B6B', '#5C3E94', '#F25912'], name: 'Cosmic Dust', likes: 980, tags: ['purple', 'orange', 'space'] },
  { id: '108', colors: ['#FFCF71', '#FF9D00', '#B6771D', '#7B542F'], name: 'Golden Hour', likes: 1090, tags: ['yellow', 'orange', 'warm'] },
  { id: '109', colors: ['#FFBDBD', '#FFA4A4', '#BADFDB', '#FCF9EA'], name: 'Sweet Treat', likes: 600, tags: ['pink', 'pastel', 'soft'] }
];

// --- Components ---

const Toast = ({ message, onClose }: { message: string; onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900/90 dark:bg-white/90 backdrop-blur-md text-white dark:text-gray-900 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 z-[60] animate-bounce-in border border-white/10 dark:border-gray-200/20">
      <Sparkles size={16} className="text-yellow-400 dark:text-yellow-600 animate-pulse" />
      <span className="font-medium text-sm">{message}</span>
    </div>
  );
};

// New Animation Component for Breeding
const BreedingOverlay = ({ data }: { data: { parent1: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; parent2: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; child: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; stage: 'mixing' | 'revealing' } }) => {
    const { parent1, parent2, child, stage } = data;

    return (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center overflow-hidden h-screen">
            {stage === 'mixing' && (
                <div className="relative flex flex-col items-center justify-center w-full h-full">
                    <div className="absolute top-1/4 text-white/60 font-mono text-lg tracking-widest animate-pulse mb-8">融合基因中...</div>
                    
                    <div className="relative flex items-center justify-center h-64 w-64">
                        {/* Spinning Container */}
                        <div className="absolute inset-0 animate-spin-slow-custom flex items-center justify-center">
                             {/* Parent 1 Orb */}
                             <div className="absolute -top-12 animate-float w-32 h-32 rounded-full blur-md opacity-80 mix-blend-screen" 
                                  style={{ background: `linear-gradient(45deg, ${parent1.colors[0]}, ${parent1.colors[2]})` }}></div>
                             {/* Parent 2 Orb */}
                             <div className="absolute -bottom-12 animate-float-reverse w-32 h-32 rounded-full blur-md opacity-80 mix-blend-screen" 
                                  style={{ background: `linear-gradient(45deg, ${parent2.colors[0]}, ${parent2.colors[2]})` }}></div>
                        </div>
                        
                        {/* DNA Helix Icon in Center */}
                        <div className="z-10 animate-pulse-fast text-white">
                            <Dna size={80} strokeWidth={1.5} />
                        </div>
                    </div>
                </div>
            )}

            {stage === 'revealing' && (
                <div className="flex flex-col items-center justify-center w-full h-full relative animate-explode-reveal">
                    {/* Burst Background */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-[800px] h-[800px] rounded-full bg-white/10 blur-[100px] animate-ping-slow"></div>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-black text-white mb-12 tracking-tighter animate-slide-down drop-shadow-2xl text-center px-4">
                        新物种 <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">已发现</span>
                    </h2>
                    
                    <div className="transform scale-125 animate-card-pop p-2 rounded-3xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl">
                        <div className="w-80 h-96 rounded-2xl overflow-hidden flex flex-col bg-gray-900">
                            {/* Color Preview */}
                            <div className="h-2/3 flex w-full">
                                {child.colors.map((c, i) => (
                                    <div key={i} className="h-full flex-1" style={{ backgroundColor: c }}></div>
                                ))}
                            </div>
                            {/* Info */}
                            <div className="h-1/3 p-6 bg-white dark:bg-gray-800 flex flex-col justify-center items-center text-center">
                                <div className="text-xs font-bold text-indigo-500 tracking-wider uppercase mb-2">杂交调色板</div>
                                <div className="text-2xl font-bold text-gray-900 dark:text-white">{child.name}</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const CreateModal = ({ onClose, onCreate }: { onClose: () => void; onCreate: (palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => void }) => {
    const [colors, setColors] = useState<string[]>(['#000000', '#444444', '#888888', '#CCCCCC']);
    const [name, setName] = useState<string>('');

    const handleColorChange = (index: number, value: string) => {
        const newColors = [...colors];
        newColors[index] = value;
        setColors(newColors);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(!name) return;
        onCreate({
            id: Date.now().toString(),
            name,
            colors,
            likes: 0,
            tags: ['custom']
        });
    };

    return (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in-scale h-screen">
            <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 w-full max-w-md shadow-2xl border border-gray-200 dark:border-gray-700 transform transition-all max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold dark:text-white flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Palette className="text-white" size={20} />
                        </div>
                        创建调色板
                    </h2>
                    <button onClick={onClose} className="p-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:rotate-90 duration-300">
                        <X className="text-gray-500" size={20} />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-8">
                        <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wider">调色板名称</label>
                        <input 
                            type="text" 
                            required
                            placeholder="例如：日落氛围"
                            className="w-full px-5 py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700/50 dark:text-white focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-lg font-medium bg-white"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="mb-8">
                        <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-4 uppercase tracking-wider">颜色</label>
                        <div className="grid grid-cols-4 gap-4">
                            {colors.map((color, i) => (
                                <div key={i} className="flex flex-col gap-3 group">
                                    <div className="aspect-square w-full rounded-2xl shadow-lg overflow-hidden relative border-4 border-white dark:border-gray-600 group-hover:border-indigo-400 transition-all duration-300 ring-4 ring-transparent group-hover:ring-indigo-200 dark:group-hover:ring-indigo-900/50 cursor-pointer transform group-hover:scale-105 group-hover:-translate-y-1">
                                        <input 
                                            type="color" 
                                            value={color}
                                            onChange={(e) => handleColorChange(i, e.target.value)}
                                            className="absolute inset-0 w-[200%] h-[200%] -top-[50%] -left-[50%] cursor-pointer p-0 border-0"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none"></div>
                                    </div>
                                    <input 
                                        type="text" 
                                        value={color}
                                        onChange={(e) => handleColorChange(i, e.target.value)}
                                        className="text-xs w-full text-center uppercase border-2 rounded-xl py-2 dark:bg-gray-700/50 dark:border-gray-600 dark:text-gray-300 font-mono tracking-wider font-semibold focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                                        maxLength={7}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5">
                        <Plus size={20} /> 创建调色板
                    </button>
                </form>
            </div>
        </div>
    );
};

const ContextVisualizer = ({ palette, onClose, onExport }: { palette: { colors: string[]; name: string }; onClose: () => void; onExport: () => void }) => {
  if (!palette) return null;

  const sortedByLuminance = [...palette.colors].sort((a, b) => getLuminance(a) - getLuminance(b));
  const avgLuminance = palette.colors.reduce((acc, c) => acc + getLuminance(c), 0) / 4;
  const isDarkTheme = avgLuminance < 0.5;
  
  const textPrimary = getTextColor(sortedByLuminance[0]);

  const exportCSS = () => {
    const css = `:root {
  --color-primary: ${palette.colors[0]};
  --color-secondary: ${palette.colors[1]};
  --color-accent: ${palette.colors[2]};
  --color-highlight: ${palette.colors[3]};
}`;
    copyToClipboard(css);
    onExport();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 md:p-6 animate-fade-in overflow-hidden h-screen">
      <div className="w-full max-w-4xl bg-gray-50 dark:bg-gray-900 rounded-3xl shadow-2xl relative flex flex-col max-h-[90vh] border border-gray-200 dark:border-gray-700 animate-slide-up-modal">
        
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 shrink-0 rounded-t-3xl">
           <div className="flex items-center gap-4">
             <div className="flex -space-x-2 group cursor-default">
                {palette.colors.map((c, i) => (
                    <div 
                        key={i} 
                        className="w-6 h-6 rounded-full border border-white transform transition-transform duration-300 group-hover:translate-x-1" 
                        style={{backgroundColor: c}} 
                    />
                ))}
             </div>
             <div className="h-4 w-[1px] bg-gray-300 dark:bg-gray-600"></div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white leading-tight">颜色信息</h3>
                </div>
           </div>
           
           <div className="flex items-center gap-3">
             <button onClick={exportCSS} className="hidden md:flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors dark:text-gray-200 active:scale-95 group">
               <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" /> 
               复制 CSS
             </button>
             <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors active:scale-90">
                   <X size={24} className="text-gray-500" />
               </button>
           </div>
        </div>

        {/* 颜色信息内容 */}
        <div className="flex-1 overflow-y-auto p-8 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
            
            {/* 调色板名称 */}
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{palette.name}</h2>
                <p className="text-gray-500 dark:text-gray-400">包含 {palette.colors.length} 种颜色</p>
            </div>

            {/* 颜色卡片网格 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {palette.colors.map((color, index) => {
                    const rgb = hexToRgb(color);
                    const luminance = getLuminance(color);
                    const textColor = getTextColor(color);
                    
                    return (
                        <div 
                            key={index}
                            className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            style={{ backgroundColor: color }}
                        >
                            {/* 颜色预览区域 */}
                            <div className="h-32 flex items-center justify-center">
                                <div 
                                    className="w-20 h-20 rounded-xl shadow-lg flex items-center justify-center text-2xl font-bold"
                                    style={{ 
                                        backgroundColor: `${textColor}20`,
                                        color: textColor 
                                    }}
                                >
                                    {index + 1}
                                </div>
                            </div>
                            
                            {/* 颜色信息区域 */}
                            <div className="p-5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm">
                                <div className="space-y-3">
                                    {/* HEX 值 */}
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">HEX</div>
                                        <div className="font-mono text-lg font-bold text-gray-900 dark:text-white">{color.toUpperCase()}</div>
                                    </div>
                                    
                                    {/* RGB 值 */}
                                    {rgb && (
                                        <div>
                                            <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">RGB</div>
                                            <div className="font-mono text-sm text-gray-700 dark:text-gray-300">
                                                rgb({rgb.r}, {rgb.g}, {rgb.b})
                                            </div>
                                        </div>
                                    )}
                                    
                                    {/* 亮度值 */}
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">亮度</div>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                                                    style={{ width: `${luminance * 100}%` }}
                                                ></div>
                                            </div>
                                            <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                {Math.round(luminance * 100)}%
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* 复制按钮 */}
                                    <button
                                        onClick={() => {
                                            copyToClipboard(color);
                                            onExport();
                                        }}
                                        className="w-full py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium text-sm transition-all flex items-center justify-center gap-2"
                                    >
                                        <Copy size={14} />
                                        复制颜色
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* 颜色排序提示 */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Sliders size={18} />
                    颜色排序（按亮度）
                </h3>
                <div className="flex items-center gap-2">
                    {sortedByLuminance.map((color, index) => (
                        <div
                            key={index}
                            className="flex-1 h-12 rounded-lg shadow-md hover:scale-110 transition-transform cursor-pointer"
                            style={{ backgroundColor: color }}
                            title={`${color.toUpperCase()} - 亮度：${Math.round(getLuminance(color) * 100)}%`}
                        ></div>
                    ))}
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                    从左到右：最暗 → 最亮
                </p>
            </div>

            {/* CSS 变量导出 */}
            <div className="bg-gray-900 dark:bg-black rounded-b-2xl p-6 overflow-x-auto mb-[-2rem]">
                <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Download size={18} />
                    CSS 变量
                </h3>
                <pre className="text-sm text-gray-300 font-mono">
{`:root {
  --color-1: ${palette.colors[0]};
  --color-2: ${palette.colors[1]};
  --color-3: ${palette.colors[2]};
  --color-4: ${palette.colors[3]};
}`}
                </pre>
                <button
                    onClick={exportCSS}
                    className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                >
                    <Copy size={14} />
                    复制全部
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

const PaletteCard = ({ palette, onDragStart, onDrop, isDraggingOver, copyColor, onLike, onView, index }: { palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; onDragStart: (e: React.DragEvent, palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => void; onDrop: (e: React.DragEvent, palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => void; isDraggingOver: boolean; copyColor: (hex: string) => void; onLike: (id: string, isLiking: boolean) => void; onView: (palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => void; index: number }) => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [hasLiked, setHasLiked] = useState<boolean>(false);

  const handleCopy = (e: React.MouseEvent, color: string, idx: number) => {
      e.stopPropagation();
      copyColor(color);
      copyToClipboard(color); // Use the robust copy function
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleLikeLocal = (e: React.MouseEvent) => {
      e.stopPropagation();
      const newHasLiked = !hasLiked; // Toggle like status
      setIsLiked(newHasLiked);
      setHasLiked(newHasLiked);
      onLike(palette.id, newHasLiked); // Pass the new like status
  };

  return (
    <div 
      className={`group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl transition-all duration-500 ease-out-back ${isDraggingOver ? 'ring-4 ring-indigo-500/30 scale-105 z-10 shadow-2xl shadow-indigo-500/20' : 'hover:-translate-y-2 hover:shadow-2xl'} shadow-lg hover:shadow-indigo-500/20 border border-gray-200/50 dark:border-gray-700/50 overflow-hidden flex flex-col animate-slide-up-fade backdrop-blur-sm`}
      style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
      draggable="true"
      onDragStart={(e) => onDragStart(e, palette)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, palette)}
    >
      {/* Visual Header */}
      <div className="h-36 w-full flex relative cursor-pointer overflow-hidden">
         
         {/* Drop Zone Overlay */}
         {isDraggingOver && (
            <div className="absolute inset-0 z-30 bg-gradient-to-br from-indigo-600/95 to-purple-600/95 backdrop-blur-md flex flex-col items-center justify-center text-white animate-pulse">
              <RefreshCw size={40} className="mb-3 animate-spin" />
              <span className="font-bold tracking-wider text-sm">释放以混合</span>
            </div>
         )}
        
        {palette.colors.map((color, idx) => (
          <div 
            key={idx} 
            className="flex-1 h-full relative group/color transition-all duration-500 ease-out hover:flex-[2.5] first:rounded-tl-2xl last:rounded-tr-2xl overflow-hidden"
            style={{ backgroundColor: color }}
            onClick={(e) => handleCopy(e, color, idx)}
          >
             {/* Shine Effect */}
             <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white/10 opacity-0 group-hover/color:opacity-100 transition-opacity duration-500"></div>
             
             {/* Interaction Overlay */}
             <div className={`absolute inset-0 flex flex-col items-center justify-end pb-5 transition-all duration-300 ${copiedIdx === idx ? 'opacity-100 bg-black/30 backdrop-blur-sm' : 'opacity-0 group-hover/color:opacity-100'}`}>
                {copiedIdx === idx ? (
                    <div className="flex flex-col items-center animate-pop-in">
                        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mb-2 shadow-lg shadow-green-500/30">
                            <Check size={20} className="text-white" />
                        </div>
                        <span className="text-[10px] font-bold text-white uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full">已复制</span>
                    </div>
                ) : (
                    <>
                        <span className="text-xs font-bold tracking-wider bg-black/30 backdrop-blur-md text-white px-3 py-1.5 rounded-lg transform translate-y-2 group-hover/color:translate-y-0 transition-transform shadow-lg">
                            {color}
                        </span>
                        <span className="mt-2 text-[9px] text-white/95 font-semibold opacity-0 group-hover/color:opacity-100 transition-opacity delay-100">点击复制</span>
                    </>
                )}
             </div>
          </div>
        ))}

        {/* Action Buttons Floating */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-20">
             <button 
                onClick={(e) => {
                    e.stopPropagation();
                    onView(palette);
                }}
                className="p-2.5 bg-white/95 dark:bg-black/70 backdrop-blur-md rounded-2xl text-gray-700 dark:text-white shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 border border-white/20 dark:border-white/10"
                title="可视化"
            >
                <Eye size={18} />
            </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-3">
            <div className="flex-1 min-w-0">
                <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-300 truncate text-left">
                    {palette.name}
                </h3>
                {palette.tags && palette.tags.length > 0 && (
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                        {palette.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-[8px] px-1.5 py-0.5 rounded-md bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-600 dark:text-gray-300 uppercase tracking-wide border border-gray-200/50 dark:border-gray-600/50 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-default font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
            
            <button 
                onClick={handleLikeLocal}
                className={`flex items-center justify-center min-w-[42px] h-[42px] rounded-2xl transition-all active:scale-90 hover:shadow-lg hover:-translate-y-0.5 flex-shrink-0 ${hasLiked ? 'bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/30 dark:to-pink-900/20 text-pink-500 shadow-pink-200/50 dark:shadow-pink-900/30 border border-pink-200 dark:border-pink-800' : 'bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 text-gray-400 hover:text-pink-400 hover:from-pink-50 hover:to-pink-100 dark:hover:from-pink-900/20 dark:hover:to-pink-900/10 border border-gray-200/50 dark:border-gray-600/50'}`}
            >
                <Heart size={20} className={`transition-transform duration-300 ${hasLiked ? 'fill-current scale-110' : ''} ${isLiked ? 'animate-heart-bounce' : ''}`} />
            </button>
        </div>
        
        {/* Footer Info */}
        <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
             <div className="flex -space-x-1.5 hover:space-x-0.5 transition-all duration-300 group-hover:-space-x-1">
                {palette.colors.map((c, i) => (
                    <div 
                         key={i} 
                         className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 shadow-sm transform transition-transform hover:scale-125 hover:z-10 hover:-translate-y-1 cursor-pointer ring-2 ring-transparent hover:ring-indigo-200 dark:hover:ring-indigo-800" 
                         style={{ backgroundColor: c }}
                         title={c}
                     ></div>
                ))}
             </div>
             <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded-lg">
                 <Heart size={12} className="text-pink-400 fill-pink-400" />
                 {palette.likes} 次喜欢
             </span>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [palettes, setPalettes] = useState(() => {
    const saved = localStorage.getItem('fuseiris_palettes');
    return saved ? JSON.parse(saved) : INITIAL_PALETTES;
  });
  
  const [activeFilter, setActiveFilter] = useState<string>('全部');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [draggedPalette, setDraggedPalette] = useState<{ id: string; name: string; colors: string[]; likes: number; tags: string[] } | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [viewingPalette, setViewingPalette] = useState<{ id: string; name: string; colors: string[]; likes: number; tags: string[] } | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [logoColor, setLogoColor] = useState<string | null>(null);
  const [breedingData, setBreedingData] = useState<{ parent1: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; parent2: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; child: { id: string; name: string; colors: string[]; likes: number; tags: string[] }; stage: 'mixing' | 'revealing' } | null>(null);
  
  const resultsRef = useRef<HTMLDivElement>(null);

  const filterMap: Record<string, string> = {
      '全部': 'All',
      '热门': 'Trending',
      '霓虹': 'Neon',
      '柔和': 'Pastel',
      '深色模式': 'Dark Mode',
      '自然': 'Nature'
  };

  // Persistence
  useEffect(() => {
    localStorage.setItem('fuseiris_palettes', JSON.stringify(palettes));
  }, [palettes]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle scroll on Enter key
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && resultsRef.current) {
       const headerOffset = 140; // Header height + cushion
       const elementPosition = resultsRef.current.getBoundingClientRect().top;
       const offsetPosition = elementPosition + window.scrollY - headerOffset;
       
       window.scrollTo({
         top: offsetPosition,
         behavior: "smooth"
       });
    }
  };

  // Filtering Logic
  const filteredPalettes = useMemo(() => {
    let result = palettes;

    // 1. Filter by Category/Tab
    const filterKey = filterMap[activeFilter] || activeFilter;
    if (filterKey !== 'All') {
        result = result.filter((p: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => {
            if (filterKey === 'Trending') return p.likes > 800;
            if (filterKey === 'New') return parseInt(p.id) > 1000;
            if (filterKey === 'Dark Mode') {
                 const darkCount = p.colors.filter(c => getLuminance(c) < 0.5).length;
                 return darkCount >= 2;
            }
            if (filterKey === 'Neon') {
                const saturatedCount = p.colors.filter(c => getSaturation(c) > 0.7).length;
                return saturatedCount >= 2;
            }
            if (filterKey === 'Pastel') {
                 const pastelCount = p.colors.filter(c => getSaturation(c) < 0.6 && getLuminance(c) > 0.6).length;
                 return pastelCount >= 2;
            }
            if (filterKey === 'Nature') {
                return p.tags && p.tags.some(tag => ['nature', 'earth', 'green', 'forest', 'plant'].includes(tag.toLowerCase()));
            }
            // Fallback to tags check
            return p.tags && p.tags.includes(filterKey.toLowerCase());
        });
    }

    // 2. Filter by Search Query (combined with current filter)
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        result = result.filter((p: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => {
            // Search in name, tags, and colors
            const matchName = p.name.toLowerCase().includes(query);
            const matchTags = p.tags && p.tags.some(tag => tag.toLowerCase().includes(query));
            const matchColors = p.colors.some(color => color.toLowerCase().includes(query));
            
            // If a filter is active, also check if the item matches the filter
            if (filterKey !== 'All') {
                let matchesFilter = false;
                if (filterKey === 'Trending') matchesFilter = p.likes > 800;
                else if (filterKey === 'New') matchesFilter = parseInt(p.id) > 1000;
                else if (filterKey === 'Dark Mode') {
                    const darkCount = p.colors.filter(c => getLuminance(c) < 0.5).length;
                    matchesFilter = darkCount >= 2;
                }
                else if (filterKey === 'Neon') {
                    const saturatedCount = p.colors.filter(c => getSaturation(c) > 0.7).length;
                    matchesFilter = saturatedCount >= 2;
                }
                else if (filterKey === 'Pastel') {
                    const pastelCount = p.colors.filter(c => getSaturation(c) < 0.6 && getLuminance(c) > 0.6).length;
                    matchesFilter = pastelCount >= 2;
                }
                else if (filterKey === 'Nature') {
                    matchesFilter = p.tags && p.tags.some(tag => ['nature', 'earth', 'green', 'forest', 'plant'].includes(tag.toLowerCase()));
                }
                else {
                    matchesFilter = p.tags && p.tags.includes(filterKey.toLowerCase());
                }
                
                // Must match both search query AND current filter
                return matchesFilter && (matchName || matchTags || matchColors);
            }
            
            return matchName || matchTags || matchColors;
        });
    }
    
    return result;
  }, [palettes, activeFilter, searchQuery, filterMap]);

  const handleDragStart = (e: React.DragEvent, palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => {
    setDraggedPalette(palette);
    e.dataTransfer.effectAllowed = "copy"; 
  };

  const handleDragEnter = (e: React.DragEvent, targetPalette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => {
    e.preventDefault();
    if (draggedPalette && draggedPalette.id !== targetPalette.id) {
        setDropTargetId(targetPalette.id);
    }
  };

  const handleDrop = (e: React.DragEvent, targetPalette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => {
    e.preventDefault();
    setDropTargetId(null);
    if (!draggedPalette || draggedPalette.id === targetPalette.id) return;

    // Genetic Algorithm with Uniqueness Check
    const generateChildGenome = () => {
        return draggedPalette.colors.map((c1, i) => {
           const c2 = targetPalette.colors[i];
           // Increased Entropy: 0.1 to 0.9 range allows for children that lean heavily towards one parent
           // This ensures that mixing A + B multiple times yields different results (siblings)
           const weight = 0.1 + (Math.random() * 0.8); 
           return mixColors(c1, c2, weight);
        });
    };

    let childColors = generateChildGenome();
    let attempts = 0;
    
    // Collision Detection: Ensure we don't duplicate an existing palette exactly
    // Reroll up to 10 times if we accidentally generate a clone
    while (palettes.some((p: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => p.colors.join('') === childColors.join('')) && attempts < 10) {

        childColors = generateChildGenome();
        attempts++;
    }

    const newId = Date.now().toString();
    
    // ---------------------------------------------------------
    // NEW: Unique Name Generation Logic
    // ---------------------------------------------------------
    const p1Words = draggedPalette.name.split(' ');
    const p2Words = targetPalette.name.split(' ');
    let baseName = `${p1Words[0]} ${p2Words[p2Words.length - 1] || '融合'}`;
    
    let finalName = baseName;
    let nameAttempts = 0;
    const modifiers = ['II', 'III', 'Remix', 'Neo', 'Flux', 'Vibe', 'Nova', 'Echo', 'X', 'Prime', 'Max', 'Pro'];
    
    // Check if name exists, if so, cycle through modifiers until unique
    while (palettes.some((p: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => p.name === finalName)) {

        const modifier = modifiers[nameAttempts % modifiers.length];
        // If we run out of modifiers, start appending numbers (e.g. Neo 2)
        const extra = Math.floor(nameAttempts / modifiers.length) > 0 ? ` ${Math.floor(nameAttempts / modifiers.length) + 1}` : '';
        finalName = `${baseName} ${modifier}${extra}`;
        nameAttempts++;
    }

    const newPalette = {
      id: newId,
      colors: childColors,
      name: finalName,
      likes: 0,
      tags: ['mixed', 'custom']
    };

    // Start Breeding Animation
    setBreedingData({
        parent1: draggedPalette,
        parent2: targetPalette,
        child: newPalette,
        stage: 'mixing'
    });
    setDraggedPalette(null);

    // Sequence
    setTimeout(() => {
        setBreedingData(prev => prev ? ({ ...prev, stage: 'revealing' }) : null);
    }, 2500); // Mixing Phase Duration

    setTimeout(() => {
        setPalettes([newPalette, ...palettes]);
        setBreedingData(null);
        setToastMsg(`🧬 成功培育出 "${newPalette.name}"！`);
    }, 5500); // Total Duration
  };

  const handleLike = (id: string, isLiking: boolean) => {
    setPalettes(palettes.map((p: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => 
      p.id === id ? { ...p, likes: isLiking ? p.likes + 1 : p.likes - 1 } : p
    ));
  };

  const handleCopy = (hex: string) => {
    copyToClipboard(hex);
    // Note: Local toast logic inside card handles the immediate feedback
  };
  
  const handleCreate = (newPalette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }) => {
      setPalettes([newPalette, ...palettes]);
      setIsCreating(false);
      setToastMsg(`调色板 "${newPalette.name}" 已创建！`);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900' : 'bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100'} font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden`}>
      
      {/* Modern Navbar */}
      <div className="sticky top-0 z-40 bg-white/80 dark:bg-[#0f1115]/80 backdrop-blur-xl border-b border-gray-200/30 dark:border-gray-800/30 transition-all shadow-lg shadow-gray-200/20 dark:shadow-black/10">
         <div className="w-full px-4 sm:px-6 lg:px-12 py-3 sm:py-4">
            {/* Desktop Layout */}
            <div className="hidden lg:flex items-center gap-3">
               {/* Desktop: Filter Buttons */}
               <div className="flex items-center gap-2 flex-shrink-0">
                  {['全部', '热门', '霓虹', '柔和', '深色模式', '自然'].map((filter) => (
                     <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 active:scale-95 ${activeFilter === filter
                           ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/40 scale-105 ring-2 ring-indigo-500 ring-offset-2 ring-offset-white dark:ring-offset-[#0f1115]' 
                           : 'bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50 text-gray-600 dark:text-gray-300 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/10'}`}
                     >
                        {filter}
                     </button>
                  ))}
               </div>

               {/* Spacer */}
               <div className="flex-1"></div>

               {/* Search Bar */}
               <div className="relative flex-1 max-w-md min-w-[180px]">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                     <Search className="h-4 w-4" />
                  </div>
                  <input
                     type="text"
                     placeholder="搜索调色板、颜色代码或标签..."
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     onKeyDown={handleSearchKeyDown}
                     className="w-full pl-10 pr-4 h-10 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                  />
               </div>

               {/* Action Buttons */}
               <div className="flex items-center gap-2 flex-shrink-0">
                  <button 
                     onClick={() => setDarkMode(!darkMode)}
                     className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-all hover:shadow-md"
                     title="切换主题"
                  >
                     {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  <button 
                     onClick={() => setIsCreating(true)}
                     className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95"
                  >
                     <Plus size={16} /> 
                     <span>创建</span>
                  </button>
               </div>
            </div>

            {/* Mobile Layout */}
            <div className="lg:hidden space-y-3">
               {/* Row 1: Filter + Theme Toggle */}
               <div className="flex items-center gap-2">
                  <div className="flex-1">
                     <select
                        value={activeFilter}
                        onChange={(e) => setActiveFilter(e.target.value)}
                        className="w-full h-10 px-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                        style={{
                           backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236B7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                           backgroundRepeat: 'no-repeat',
                           backgroundPosition: 'right 0.5rem center',
                           backgroundSize: '1rem',
                           paddingRight: '2.25rem'
                        }}
                     >
                        <option value="全部">全部</option>
                        <option value="热门">热门</option>
                        <option value="霓虹">霓虹</option>
                        <option value="柔和">柔和</option>
                        <option value="深色模式">深色模式</option>
                        <option value="自然">自然</option>
                     </select>
                  </div>
                  <button 
                     onClick={() => setDarkMode(!darkMode)}
                     className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 transition-all hover:shadow-md flex-shrink-0"
                     title="切换主题"
                  >
                     {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
               </div>

               {/* Row 2: Search + Create Button */}
               <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                     <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <Search className="h-4 w-4" />
                     </div>
                     <input
                        type="text"
                        placeholder="搜索调色板、颜色代码或标签..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearchKeyDown}
                        className="w-full pl-10 pr-4 h-10 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                     />
                  </div>
                  <button 
                     onClick={() => setIsCreating(true)}
                     className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-md hover:shadow-lg hover:shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95 flex-shrink-0"
                     title="创建调色板"
                  >
                     <Plus size={16} />
                  </button>
               </div>
            </div>
         </div>
      </div>

      {/* Hero Section */}
      <div className="w-full px-6 sm:px-8 lg:px-12 py-12">
         <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            
            {/* Main Headline with Animated Logo */}
            <div className="flex flex-col items-center justify-center mb-8 cursor-pointer group" onClick={() => { setSearchQuery(''); }}>
                <div 
                    className="relative transform transition-transform group-hover:scale-105 active:scale-95 duration-200 mb-6"
                    onMouseEnter={() => setLogoColor(getRandomColor())}
                >
                   <div 
                        className="w-20 h-20 bg-black dark:bg-gray-200 rounded-2xl rotate-3 group-hover:rotate-12 transition-all duration-300 shadow-xl"
                        style={logoColor ? { backgroundColor: mixColors(logoColor, '#000000', 0.2) } : {}}
                   ></div>
                   <div 
                        className="w-20 h-20 bg-gray-800 dark:bg-white rounded-2xl absolute top-0 left-0 -rotate-3 group-hover:-rotate-6 transition-all duration-300 opacity-90 flex items-center justify-center border-2 border-white/20 dark:border-black/20"
                        style={logoColor ? { backgroundColor: logoColor } : {}}
                   >
                     <RefreshCw 
                        className="text-white dark:text-black w-10 h-10 transition-transform group-hover:rotate-180 duration-700" 
                        style={logoColor ? { color: getTextColor(logoColor) } : {}}
                     />
                   </div>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-black dark:text-white group-hover:opacity-90 transition-opacity mb-4">
                  融彩调色板
                </h1>
                <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto font-medium leading-relaxed">
                    拖放调色板进行基因混合，发现数百万种独特组合。
                </p>
            </div>
            
            {/* Functional Filter Pills */}
            {/* <div className="flex flex-wrap justify-center gap-3 mt-6">
                {['全部', '热门', '霓虹', '柔和', '深色模式', '自然'].map((filter, i) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        style={{ animationDelay: `${i * 50}ms` }}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 animate-slide-up-fade backwards ${activeFilter === filter
                           ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/40 scale-105 ring-2 ring-indigo-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-gray-900' 
                           : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/20 hover:scale-105 active:scale-95'}`}
                    >
                        {filter}
                    </button>
                ))}
            </div> */}
         </div>

         {/* Mobile Search - Visible only on small screens */}
         {/* <div className="md:hidden mb-8 px-1">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 shadow-sm transition-all"
                    placeholder="搜索颜色、标签等..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                />
            </div>
         </div> */}

         {/* Grid */}
         <div ref={resultsRef} className="w-full px-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 pb-20">
            {filteredPalettes.length > 0 ? (
                filteredPalettes.map((palette: { id: string; name: string; colors: string[]; likes: number; tags: string[] }, index: number) => (
                    <div 
                        key={palette.id}
                        onDragEnter={(e) => handleDragEnter(e, palette)}
                        onDragLeave={() => {}}
                        className="transform transition-all duration-300"
                    >
                        <PaletteCard 
                            index={index}
                            palette={palette}
                            onDragStart={handleDragStart}
                            onDrop={handleDrop}
                            isDraggingOver={dropTargetId === palette.id}
                            copyColor={handleCopy}
                            onLike={handleLike}
                            onView={setViewingPalette}
                        />
                    </div>
                ))
            ) : (
                <div className="col-span-full py-20 text-center">
                    <div className="inline-block p-6 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 mb-6 shadow-lg shadow-indigo-500/10">
                        <Search size={40} className="text-indigo-500" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">未找到调色板</h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-4">请调整您的搜索或筛选条件</p>
                    <button 
                        onClick={() => {setSearchQuery('');}}
                        className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
                    >
                        清除搜索
                    </button>
                </div>
            )}

            {/* "Add New" Card */}
            <button 
                onClick={() => setIsCreating(true)}
                className="group relative h-full min-h-[320px] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center text-gray-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-gradient-to-br hover:from-indigo-50/50 hover:to-purple-50/50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 transition-all duration-300 active:scale-95 animate-slide-up-fade shadow-sm hover:shadow-xl"
                style={{ animationDelay: `${filteredPalettes.length * 50}ms` }}
            >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-indigo-500/20 group-hover:shadow-xl group-hover:shadow-indigo-500/30">
                    <Plus size={32} className="text-indigo-600 dark:text-indigo-400 group-hover:rotate-90 transition-transform duration-300" />
                </div>
                <span className="font-bold text-lg text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">创建自定义调色板</span>
                <span className="text-sm mt-2 text-gray-500 dark:text-gray-400">定义您专属的 4 种颜色组合</span>
            </button>
         </div>

         {/* Footer */}
         <footer className="mt-16 mb-8 text-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-gray-200/50 dark:border-gray-800/50">
               <p className="text-lg md:text-2xl font-bold text-gray-400 dark:text-gray-600 transition-colors duration-300">
                  由 <span 
                     className="text-red-500 transition-colors duration-300 cursor-pointer inline-block hover:scale-125 transform active:scale-95"
                     onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = getRandomColor()}
                  >❤️</span> 制作
               </p>
               <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">发现无限配色灵感</p>
            </div>
         </footer>
      </div>

      {/* Modals & Overlays */}
      {viewingPalette && (
        <ContextVisualizer 
            palette={viewingPalette} 
            onClose={() => setViewingPalette(null)} 
            onExport={() => setToastMsg("CSS 已复制到剪贴板！")}
        />
      )}

      {breedingData && (
        <BreedingOverlay data={breedingData} />
      )}

      {isCreating && (
        <CreateModal onClose={() => setIsCreating(false)} onCreate={handleCreate} />
      )}

      {toastMsg && (
        <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
      )}

      {/* Animations CSS */}
      <style dangerouslySetInnerHTML={{
        __html: `
        /* Confetti Button Styles */
        .confetti-btn {
            position: relative;
            isolation: isolate;
        }
        .confetti-btn::before, .confetti-btn::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
            z-index: -1;
            opacity: 0;
        }
        .confetti-btn:hover::before {
            animation: confetti-burst-1 0.8s ease-out forwards;
        }
        .confetti-btn:hover::after {
            animation: confetti-burst-2 0.8s ease-out 0.1s forwards;
        }

        @keyframes confetti-burst-1 {
            0% { opacity: 1; box-shadow: 0 0 0 0 #6366f1; }
            100% {
                opacity: 0;
                box-shadow: 
                    -30px -40px 0 -2px #6366f1,
                    30px -40px 0 -2px #ec4899,
                    -30px 40px 0 -2px #eab308,
                    30px 40px 0 -2px #8b5cf6,
                    0px -50px 0 -2px #14b8a6,
                    0px 50px 0 -2px #ef4444;
            }
        }
        @keyframes confetti-burst-2 {
            0% { opacity: 1; box-shadow: 0 0 0 0 #fff; }
            100% {
                opacity: 0;
                box-shadow: 
                    -45px 0px 0 -2px #ec4899,
                    45px 0px 0 -2px #6366f1,
                    0px -60px 0 -2px #eab308,
                    0px 60px 0 -2px #14b8a6,
                    -30px -30px 0 -2px #ef4444,
                    30px 30px 0 -2px #8b5cf6;
            }
        }

        @keyframes bounce-in {
            0% { transform: translate(-50%, 100%); opacity: 0; }
            60% { transform: translate(-50%, -10%); opacity: 1; }
            100% { transform: translate(-50%, 0); }
        }
        .animate-bounce-in {
            animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in {
            animation: fade-in 0.3s ease-out forwards;
        }
         @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
        }
        @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
            animation: fade-in-scale 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes slide-up-fade {
             from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up-fade {
            animation: slide-up-fade 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes heart-bounce {
            0% { transform: scale(1); }
            50% { transform: scale(1.5); }
            100% { transform: scale(1); }
        }
        .animate-heart-bounce {
            animation: heart-bounce 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes pop-in {
            0% { transform: scale(0); opacity: 0; }
            80% { transform: scale(1.1); opacity: 1; }
            100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in {
            animation: pop-in 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes slide-up-modal {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up-modal {
            animation: slide-up-modal 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes gradient-text {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        .animate-gradient-text {
            animation: gradient-text 3s ease infinite;
        }
        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
        }
        .animate-float {
            animation: float 6s ease-in-out infinite;
        }
        @keyframes float-reverse {
            0% { transform: translateY(0px); }
            50% { transform: translateY(20px); }
            100% { transform: translateY(0px); }
        }
        .animate-float-reverse {
            animation: float-reverse 6s ease-in-out infinite;
        }
        @keyframes pulse-slow {
             0% { opacity: 0.3; transform: scale(1); }
             50% { opacity: 0.4; transform: scale(1.05); }
             100% { opacity: 0.3; transform: scale(1); }
        }
        .animate-pulse-slow {
            animation: pulse-slow 4s ease-in-out infinite;
        }
        @keyframes pulse-fast {
             0% { opacity: 0.8; transform: scale(1); }
             50% { opacity: 1; transform: scale(1.1); }
             100% { opacity: 0.8; transform: scale(1); }
        }
        .animate-pulse-fast {
            animation: pulse-fast 1s ease-in-out infinite;
        }
        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
        }
         @keyframes spin-slow-custom {
            from { transform: rotate(3deg); }
            to { transform: rotate(363deg); }
        }
        .animate-spin-slow-custom {
            animation: spin-slow-custom 12s linear infinite;
        }
        @keyframes explode-reveal {
            0% { opacity: 0; transform: scale(0.5); }
            50% { opacity: 1; transform: scale(1.05); }
            100% { opacity: 1; transform: scale(1); }
        }
        .animate-explode-reveal {
            animation: explode-reveal 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes card-pop {
            0% { opacity: 0; transform: scale(0.8) translateY(50px); }
            100% { opacity: 1; transform: scale(1.25) translateY(0); }
        }
        .animate-card-pop {
            animation: card-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards;
        }
        @keyframes slide-down {
            from { transform: translateY(-50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-down {
            animation: slide-down 0.5s ease-out forwards;
        }
        @keyframes ping-slow {
            75%, 100% { transform: scale(2); opacity: 0; }
        }
        .animate-ping-slow {
            animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}}></style>
    </div>
  );
}
