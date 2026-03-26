import { Plus } from 'lucide-react';

interface CreateCardProps {
  onClick: () => void;
  index: number;
}

export const CreateCard = ({ onClick, index }: CreateCardProps) => {
  return (
    <button
      onClick={onClick}
      className="group relative h-full min-h-[320px] border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center text-gray-400 hover:border-indigo-500 hover:text-indigo-500 hover:bg-gradient-to-br hover:from-indigo-50/50 hover:to-purple-50/50 dark:hover:from-indigo-900/20 dark:hover:to-purple-900/20 transition-all duration-300 active:scale-95 animate-slide-up-fade shadow-sm hover:shadow-xl"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-indigo-500/20 group-hover:shadow-xl group-hover:shadow-indigo-500/30">
        <Plus size={32} className="text-indigo-600 dark:text-indigo-400 group-hover:rotate-90 transition-transform duration-300" />
      </div>
      <span className="font-bold text-lg text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">创建自定义调色板</span>
      <span className="text-sm mt-2 text-gray-500 dark:text-gray-400">定义您专属的 4 种颜色组合</span>
    </button>
  );
};
