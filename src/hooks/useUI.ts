import { useState, useEffect, useCallback } from 'react';
import { ViewMode, ToastState } from '../types/palette';

export const useUI = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false });
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedPaletteForExport, setSelectedPaletteForExport] = useState<string[] | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode((prev) => (prev === 'grid' ? 'list' : 'grid'));
  }, []);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const openExportModal = useCallback((colors: string[]) => {
    setSelectedPaletteForExport(colors);
    setShowExportModal(true);
  }, []);

  const closeExportModal = useCallback(() => {
    setShowExportModal(false);
    setSelectedPaletteForExport(null);
  }, []);

  return {
    darkMode,
    viewMode,
    toast,
    showExportModal,
    selectedPaletteForExport,
    toggleDarkMode,
    toggleViewMode,
    showToast,
    hideToast,
    openExportModal,
    closeExportModal,
  };
};
