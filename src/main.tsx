import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import { applyTheme } from './theme/applyTheme';
import { defaultTheme } from './theme/themes';
import { ToastProvider } from './components/ui';
import { UiGallery } from './pages/UiGallery';

// Apply the default theme before first paint (loads its font too).
applyTheme(defaultTheme);

// Phase 2 replaces this with React Router and the real pages.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <UiGallery />
    </ToastProvider>
  </StrictMode>,
);
