import { RouterProvider } from 'react-router-dom';
import AppProviders from './AppProviders';
import { router } from './routes';

/**
 * Top-level app. All wiring is delegated:
 *   AppProviders → theme, error boundary, router context, store.
 *   routes       → which page component runs at which URL.
 *
 * App.jsx itself stays a 1-line composition so adding a new provider or a
 * new route never grows this file.
 */
export default function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
}
