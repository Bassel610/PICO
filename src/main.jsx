import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline } from '@mui/material'
import App from './App.jsx'
import './index.css'
import theme from './theme/theme.js'
import { initMobileOptimizations } from './utils/touchUtils.js'

// Initialize mobile optimizations
try {
  initMobileOptimizations();
} catch (error) {
  // Silent fail in production
  if (import.meta.env.DEV) {
    console.error("Error initializing mobile optimizations:", error);
  }
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
)
