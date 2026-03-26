import { getRandomColor } from '../utils/colorUtils';

export const Footer = () => {
  return (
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
  );
};
