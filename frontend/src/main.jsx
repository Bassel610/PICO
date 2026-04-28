import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '@/app/App';
import { initMobileOptimizations } from '@/utils/touch.js';
import '@/styles/index.css';

try {
  initMobileOptimizations();
} catch (error) {
  if (import.meta.env.DEV) console.error('Mobile init error:', error);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
