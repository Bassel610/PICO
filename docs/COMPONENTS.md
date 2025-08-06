# 🧩 Component Documentation

This document provides detailed information about the React components used in the Pico e-commerce application.

## 📁 Component Structure

```
src/
├── Component/           # Reusable UI components
├── pages/              # Page-level components
├── Shared/             # Shared layout components
└── Views/              # View-specific components
```

## 🎯 Core Components

### ProductCard
**Location:** `src/Component/ProductCard.jsx`

A reusable card component for displaying product information.

**Props:**
```typescript
interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'list';
  onProductClick?: (productId: string) => void;
  loading?: boolean;
}
```

**Features:**
- Responsive design (grid/list view)
- Lazy image loading
- Add to cart functionality
- Wishlist toggle
- Product details dialog
- Touch optimizations

**Usage:**
```jsx
<ProductCard 
  product={product}
  variant="grid"
  onProductClick={handleProductClick}
/>
```

### ProductFilters
**Location:** `src/Component/ProductFilters.jsx`

Advanced filtering component with category, price, and rating filters.

**Props:**
```typescript
interface ProductFiltersProps {
  onClose?: () => void;
  onCategoryFilter?: (category: string) => void;
}
```

**Features:**
- Category filtering with counts
- Price range slider
- Rating filter
- Stock availability toggle
- Memoized performance optimization

### CartDrawer
**Location:** `src/Component/CartDrawer.jsx`

Slide-out cart component for quick cart management.

**Props:**
```typescript
interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onViewCart: () => void;
  onCheckout: () => void;
}
```

**Features:**
- Real-time cart updates
- Quantity management
- Shipping calculator
- Tax calculation
- Responsive design

### ProductDetailsDialog
**Location:** `src/Component/ProductDetailsDialog.jsx`

Modal dialog for detailed product information.

**Props:**
```typescript
interface ProductDetailsDialogProps {
  open: boolean;
  onClose: () => void;
  product: Product;
}
```

**Features:**
- Image gallery with thumbnails
- Quantity selector
- Add to cart with quantity
- Wishlist toggle
- Product specifications
- Mobile-optimized (fullscreen)

## 📄 Page Components

### ProductsPage
**Location:** `src/pages/products-page.jsx`

Main product listing page with search, filters, and pagination.

**Props:**
```typescript
interface ProductsPageProps {
  category?: string;
  onProductClick?: (productId: string) => void;
  onCategoryFilter?: (category: string) => void;
}
```

**Features:**
- Product grid/list view toggle
- Real-time search with debouncing
- Advanced filtering
- Pagination (12 items per page)
- Sort options
- Mobile filters drawer

### CartPage
**Location:** `src/pages/cart-page.jsx`

Complete shopping cart management page.

**Features:**
- Cart item management
- Quantity updates
- Remove items
- Shipping calculator
- Tax calculation
- Checkout navigation
- Empty cart state

### CheckoutPage
**Location:** `src/pages/checkout-page.jsx`

Multi-step checkout process.

**Features:**
- Shipping information form
- Payment method selection
- Order summary
- Form validation
- Order confirmation
- Error handling

## 🎨 UI Components

### SectionHeader
**Location:** `src/Component/SectionHeader.jsx`

Reusable section header with title and description.

**Props:**
```typescript
interface SectionHeaderProps {
  title: string;
  description?: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
}
```

### OptimizedImage
**Location:** `src/Component/OptimizedImage.jsx`

Performance-optimized image component.

**Features:**
- Lazy loading
- Fallback images
- Loading states
- Error handling
- Responsive sizing
- WebP support

### ErrorBoundary
**Location:** `src/Component/ErrorBoundary.jsx`

Error boundary for graceful error handling.

**Features:**
- Error catching and display
- Refresh functionality
- Development error details
- Production-safe error messages
- Navigation options

## 🔧 Utility Components

### LoginForm & RegisterForm
**Location:** `src/Component/LoginForm.jsx`, `src/Component/RegisterForm.jsx`

Authentication forms with validation.

**Features:**
- Form validation
- Error handling
- Loading states
- Social login options
- Responsive design

### CartSummary
**Location:** `src/Component/CartSummary.jsx`

Order summary component for checkout.

**Features:**
- Item breakdown
- Shipping calculation
- Tax calculation
- Discount application
- Total calculation

### OrderConfirmation
**Location:** `src/Component/OrderConfirmation.jsx`

Order confirmation display.

**Features:**
- Order details
- Tracking information
- Receipt download
- Print functionality
- Share options

## 🎯 Component Patterns

### Composition Pattern
Components are designed for composition:

```jsx
<ProductsPage>
  <ProductFilters />
  <ProductGrid>
    <ProductCard />
  </ProductGrid>
  <Pagination />
</ProductsPage>
```

### Render Props Pattern
For flexible component behavior:

```jsx
<DataProvider>
  {({ data, loading, error }) => (
    <ProductList 
      products={data}
      loading={loading}
      error={error}
    />
  )}
</DataProvider>
```

### Higher-Order Components
For cross-cutting concerns:

```jsx
const withAuth = (Component) => {
  return (props) => {
    const { user } = useAuth();
    return user ? <Component {...props} /> : <LoginForm />;
  };
};
```

## 📱 Responsive Design

### Breakpoints
```javascript
const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536
};
```

### Mobile-First Approach
All components are designed mobile-first:

```jsx
const styles = {
  container: {
    padding: { xs: 1, sm: 2, md: 3 },
    fontSize: { xs: '0.875rem', md: '1rem' }
  }
};
```

## ⚡ Performance Optimizations

### Memoization
Critical components use React.memo:

```jsx
const ProductCard = React.memo(({ product, ...props }) => {
  // Component implementation
});
```

### Lazy Loading
Non-critical components are lazy-loaded:

```jsx
const CheckoutPage = lazy(() => import('./pages/checkout-page'));
```

### Virtual Scrolling
For large product lists:

```jsx
<VirtualizedList
  items={products}
  itemHeight={300}
  renderItem={({ item }) => <ProductCard product={item} />}
/>
```

## 🧪 Testing Components

### Unit Tests
```jsx
describe('ProductCard', () => {
  it('renders product information', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
  });

  it('handles add to cart', () => {
    const mockAddToCart = jest.fn();
    render(<ProductCard product={mockProduct} onAddToCart={mockAddToCart} />);
    fireEvent.click(screen.getByText('Add to Cart'));
    expect(mockAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
```

### Integration Tests
```jsx
describe('ProductsPage', () => {
  it('filters products by category', async () => {
    render(<ProductsPage />);
    fireEvent.click(screen.getByText('Fruits'));
    await waitFor(() => {
      expect(screen.getByText('Fresh Fruits')).toBeInTheDocument();
    });
  });
});
```

## 🎨 Styling Guidelines

### Material-UI Theme
Components use the custom theme:

```jsx
const theme = createTheme({
  palette: {
    primary: { main: '#A61A35' },
    secondary: { main: '#FDE9E9' }
  }
});
```

### CSS-in-JS
Styling with emotion/styled:

```jsx
const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  boxShadow: theme.shadows[2],
  '&:hover': {
    boxShadow: theme.shadows[4]
  }
}));
```

### CSS Variables
For consistent theming:

```css
:root {
  --color-primary: #A61A35;
  --color-secondary: #FDE9E9;
  --color-text-primary: #333333;
}
```
