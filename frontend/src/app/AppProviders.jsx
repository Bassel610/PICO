import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import theme from '@/styles/theme';
import { MainProvider } from '@/store/MainContext';
import ErrorBoundary from '@/atoms/ErrorBoundary';

const AppProviders = ({ children }) => (
  <ErrorBoundary>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MainProvider>{children}</MainProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default AppProviders;
