import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/context/ToastContext';
import { WatchlistProvider } from '@/context/WatchlistContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AppRoutes } from '@/routes/AppRoutes';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes cache
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <ToastProvider>
            <WatchlistProvider>
              <FavoritesProvider>
                <div className="flex flex-col min-h-screen bg-dark-bg text-dark-text transition-colors duration-200">
                  <Navbar />
                  <main id="main-content" className="flex-1">
                    <AppRoutes />
                  </main>
                  <Footer />
                </div>
              </FavoritesProvider>
            </WatchlistProvider>
          </ToastProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
