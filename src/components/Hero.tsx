import { RefreshCw } from 'lucide-react';
import { getRandomColor, getTextColor, mixColors } from '../utils/colorUtils';

interface HeroProps {
  logoColor: string | null;
  setLogoColor: (color: string) => void;
  setSearchQuery: (query: string) => void;
}

export const Hero = ({ logoColor, setLogoColor, setSearchQuery }: HeroProps) => {
  return (
    <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
      <div
        className="flex flex-col items-center justify-center mb-8 cursor-pointer group"
        onClick={() => { setSearchQuery(''); }}
      >
        <div
          className="relative transform transition-transform group-hover:scale-105 active:scale-95 duration-200 mb-6"
          onMouseEnter={() => setLogoColor(getRandomColor())}
        >
          <div
            className="w-20 h-20 bg-black dark:bg-gray-200 rounded-2xl rotate-3 group-hover:rotate-12 transition-all duration-300 shadow-xl"
            style={logoColor ? { backgroundColor: mixColors(logoColor, '#000000', 0.2) } : {}}
          />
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
    </div>
  );
};
