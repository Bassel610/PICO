# 🛠️ Development Guide

This guide covers the development workflow, coding standards, and best practices for the Pico e-commerce application.

## 🚀 Getting Started

### Prerequisites
- **Node.js**: 18.0.0 or higher
- **npm**: 9.0.0 or higher
- **Git**: Latest version
- **VS Code**: Recommended editor

### Initial Setup
```bash
# Clone the repository
git clone <repository-url>
cd pico-ecommerce

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

### Development Server
```bash
# Start dev server (default: http://localhost:5173)
npm run dev

# Start with specific port
npm run dev -- --port 3000

# Start with host binding
npm run dev -- --host
```

## 📁 Project Structure

```
src/
├── Component/           # Reusable UI components
│   ├── ProductCard.jsx
│   ├── ProductFilters.jsx
│   ├── CartDrawer.jsx
│   └── ErrorBoundary.jsx
├── Context/            # React Context providers
│   └── context.jsx
├── pages/              # Page-level components
│   ├── products-page.jsx
│   ├── cart-page.jsx
│   └── checkout-page.jsx
├── services/           # API and business logic
│   ├── api.js
│   ├── productService.js
│   ├── cartService.js
│   └── authService.js
├── Shared/             # Shared layout components
│   ├── nav-bar.jsx
│   └── Footer.jsx
├── styles/             # CSS and styling
│   ├── mobile.css
│   └── index.css
├── theme/              # Material-UI theme
│   ├── theme.js
│   └── palette.js
├── utils/              # Utility functions
│   ├── touchUtils.js
│   └── responsive.js
└── Views/              # View-specific components
    └── home-page/
```

## 🎯 Coding Standards

### JavaScript/React Guidelines

#### Component Structure
```jsx
// 1. Imports (external libraries first, then internal)
import { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useMainContext } from '../Context/context';

// 2. Component definition
const ProductCard = ({ product, onProductClick }) => {
  // 3. Hooks (useState, useEffect, custom hooks)
  const [loading, setLoading] = useState(false);
  const { addToCart } = useMainContext();

  // 4. Event handlers
  const handleAddToCart = () => {
    addToCart(product);
  };

  // 5. Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // 6. Render
  return (
    <Box>
      {/* Component JSX */}
    </Box>
  );
};

// 7. Export
export default ProductCard;
```

#### Naming Conventions
```javascript
// Components: PascalCase
const ProductCard = () => {};

// Functions: camelCase
const handleAddToCart = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// Files: kebab-case
// product-card.jsx, cart-service.js
```

#### Props and State
```jsx
// Props destructuring
const ProductCard = ({ product, loading = false, onProductClick }) => {
  // State with descriptive names
  const [isLoading, setIsLoading] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  
  // Derived state
  const isInCart = cartItems.some(item => item.id === product.id);
};
```

### CSS/Styling Guidelines

#### Material-UI Styling
```jsx
// Use sx prop for component-specific styles
<Box sx={{
  padding: { xs: 1, md: 2 },
  backgroundColor: 'primary.main',
  '&:hover': {
    backgroundColor: 'primary.dark'
  }
}} />

// Use styled components for reusable styles
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[2]
}));
```

#### CSS Variables
```css
/* Use CSS variables for consistent theming */
:root {
  --color-primary: #A61A35;
  --color-secondary: #FDE9E9;
  --spacing-unit: 8px;
}

.custom-component {
  color: var(--color-primary);
  padding: calc(var(--spacing-unit) * 2);
}
```

## 🔧 Development Tools

### Available Scripts
```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build

# Code Quality
npm run lint            # Run ESLint
npm run lint:fix        # Fix ESLint errors
npm run type-check      # TypeScript type checking

# Testing
npm run test            # Run tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Generate coverage report

# Utilities
npm run clean           # Clean build directory
npm run analyze         # Analyze bundle size
```

### VS Code Configuration

#### Recommended Extensions
```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense"
  ]
}
```

#### Settings
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  }
}
```

### ESLint Configuration
```javascript
// eslint.config.js
export default [
  {
    rules: {
      'react/prop-types': 'off',
      'no-console': 'warn',
      'no-unused-vars': 'error',
      'react-hooks/exhaustive-deps': 'warn'
    }
  }
];
```

## 🧪 Testing Strategy

### Unit Testing
```jsx
// ProductCard.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from './ProductCard';

const mockProduct = {
  id: '1',
  name: 'Test Product',
  price: 10.99
};

describe('ProductCard', () => {
  it('renders product information', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$10.99')).toBeInTheDocument();
  });

  it('calls onProductClick when clicked', () => {
    const mockOnClick = jest.fn();
    render(<ProductCard product={mockProduct} onProductClick={mockOnClick} />);
    
    fireEvent.click(screen.getByText('Test Product'));
    expect(mockOnClick).toHaveBeenCalledWith('1');
  });
});
```

### Integration Testing
```jsx
// ProductsPage.test.jsx
import { render, screen, waitFor } from '@testing-library/react';
import { MainProvider } from '../Context/context';
import ProductsPage from './ProductsPage';

const renderWithProvider = (component) => {
  return render(
    <MainProvider>
      {component}
    </MainProvider>
  );
};

describe('ProductsPage', () => {
  it('loads and displays products', async () => {
    renderWithProvider(<ProductsPage category="Fruits" />);
    
    await waitFor(() => {
      expect(screen.getByText('Fresh Fruits')).toBeInTheDocument();
    });
  });
});
```

## 🔄 State Management

### Context Pattern
```jsx
// Context structure
const MainContext = createContext({
  // State
  products: [],
  cart: [],
  user: null,
  loading: false,
  
  // Actions
  addToCart: () => {},
  removeFromCart: () => {},
  loadProducts: () => {}
});

// Provider implementation
export const MainProvider = ({ children }) => {
  const [state, dispatch] = useReducer(mainReducer, initialState);
  
  const value = {
    ...state,
    addToCart: (product) => dispatch({ type: 'ADD_TO_CART', payload: product })
  };
  
  return (
    <MainContext.Provider value={value}>
      {children}
    </MainContext.Provider>
  );
};
```

### Custom Hooks
```jsx
// useProducts.js
export const useProducts = (category) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const data = await getProductsByCategory(category);
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [category]);

  return { products, loading, error };
};
```

## 🎨 Theming and Design

### Theme Structure
```javascript
// theme.js
export const theme = createTheme({
  palette: {
    primary: {
      main: '#A61A35',
      light: '#D63A5A',
      dark: '#7A1428'
    },
    secondary: {
      main: '#FDE9E9',
      light: '#FEF5F5',
      dark: '#F5C2C2'
    }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700
    }
  },
  spacing: 8,
  shape: {
    borderRadius: 8
  }
});
```

### Responsive Design
```jsx
// Responsive breakpoints
const useResponsive = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  
  return { isMobile, isTablet, isDesktop };
};

// Usage in components
const ProductCard = () => {
  const { isMobile } = useResponsive();
  
  return (
    <Card sx={{
      width: isMobile ? '100%' : 300,
      padding: { xs: 1, md: 2 }
    }}>
      {/* Card content */}
    </Card>
  );
};
```

## 🚀 Performance Optimization

### Code Splitting
```jsx
// Lazy loading pages
const ProductsPage = lazy(() => import('./pages/products-page'));
const CartPage = lazy(() => import('./pages/cart-page'));

// Usage with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <ProductsPage />
</Suspense>
```

### Memoization
```jsx
// React.memo for components
const ProductCard = React.memo(({ product }) => {
  return <Card>{/* Component content */}</Card>;
});

// useMemo for expensive calculations
const filteredProducts = useMemo(() => {
  return products.filter(product => 
    product.category === selectedCategory
  );
}, [products, selectedCategory]);

// useCallback for event handlers
const handleAddToCart = useCallback((product) => {
  addToCart(product);
}, [addToCart]);
```

## 🐛 Debugging

### Development Tools
```javascript
// Debug logging
if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}

// React DevTools
// Install React Developer Tools browser extension

// Redux DevTools (if using Redux)
const store = createStore(
  reducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
```

### Error Handling
```jsx
// Error boundaries
class ErrorBoundary extends Component {
  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('Error caught by boundary:', error, errorInfo);
    }
    // Log to error reporting service in production
  }
}

// Try-catch in async functions
const loadData = async () => {
  try {
    const data = await fetchData();
    setData(data);
  } catch (error) {
    setError(error.message);
    if (import.meta.env.DEV) {
      console.error('Failed to load data:', error);
    }
  }
};
```

## 📝 Git Workflow

### Branch Naming
```bash
# Feature branches
feature/add-product-filters
feature/implement-checkout

# Bug fixes
bugfix/fix-cart-calculation
hotfix/critical-security-fix

# Releases
release/v1.2.0
```

### Commit Messages
```bash
# Format: type(scope): description
feat(products): add advanced filtering options
fix(cart): resolve quantity update issue
docs(readme): update installation instructions
style(components): improve button styling
refactor(api): optimize product fetching logic
test(cart): add unit tests for cart service
```

### Pull Request Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots
(if applicable)

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
```
