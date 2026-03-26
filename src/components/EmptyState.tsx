import { Search } from 'lucide-react';

interface EmptyStateProps {
  onClearSearch: () => void;
}

export const EmptyState = ({ onClearSearch }: EmptyStateProps) => {
  return (
    <div className="col-span-full py-20 text-center">
      <div className="inline-block p-6 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 mb-6 shadow-lg shadow-indigo-500/10">
        <Search size={40} className="text-indigo-500" />
      </div>
      <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300 mb-2">未找到调色板</h3>
      <p className="text-gray-500 dark:text-gray-400 mb-4">请调整您的搜索或筛选条件</p>
      <button
        onClick={onClearSearch}
        className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:scale-105 active:scale-95 transition-all duration-300"
      >
        清除搜索
      </button>
    </div>
  );
};
