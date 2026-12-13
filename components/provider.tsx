'use client';

import { RootProvider } from 'fumadocs-ui/provider/next';
import { useEffect, type ReactNode } from 'react';
import SearchDialog, { preloadSearchIndex } from '@/components/search';

export function Provider({ children }: { children: ReactNode }) {
  // Fetch the search index once the page is idle, so search is ready when opened.
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadSearchIndex, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(preloadSearchIndex, 1500);
    return () => clearTimeout(id);
  }, []);

  return (
    <RootProvider theme={{ defaultTheme: 'dark' }} search={{ SearchDialog }}>
      {children}
    </RootProvider>
  );
}
