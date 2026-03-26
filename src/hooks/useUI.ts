import { useState, useCallback, useEffect } from 'react';
import { Palette, ToastMessage } from '../types/palette';

export const useUI = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewingPalette, setViewingPalette] = useState<Palette | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return {
    isDarkMode,
    setIsDarkMode,
    toggleDarkMode,
    showCreateModal,
    setShowCreateModal,
    viewingPalette,
    setViewingPalette,
    toasts,
    addToast,
    removeToast
  };
};
