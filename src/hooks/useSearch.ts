import { useState, useRef, useCallback } from 'react';

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearchKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && resultsRef.current) {
      const headerOffset = 140;
      const elementPosition = resultsRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    resultsRef,
    handleSearchKeyDown,
    clearSearch
  };
};
