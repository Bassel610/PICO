import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from '@/styles/theme';
import { MainProvider } from '@/store/MainContext';
import ErrorBoundary from '@/components/feedback/ErrorBoundary';

/**
 * Provider chain shared by every route. Routing context comes from the
 * `RouterProvider` rendered as a child, so this file deliberately stays
 * router-agnostic.
 */
export default function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <MainProvider>{children}</MainProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
