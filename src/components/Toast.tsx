import React, { useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface ToastProps {
  message: string;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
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
