import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './styles/theme.css';
import { applyTheme } from './theme/applyTheme';
import { defaultTheme } from './theme/themes';
import { ToastProvider } from './components/ui';
import { router } from './router';

// Apply the default theme before first paint (loads its font too).
applyTheme(defaultTheme);

// Server data cache (used from phase 4). 1 minute before refetching.
const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </QueryClientProvider>
  </StrictMode>,
);
