import { useState, useCallback } from 'react';

export const useToast = () => {
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
  }, []);

  const hideToast = useCallback(() => {
    setToastMsg(null);
  }, []);

  return {
    toastMsg,
    showToast,
    hideToast
  };
};
