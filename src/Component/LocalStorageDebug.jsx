import { useState, useEffect } from 'react';
import { Box, Paper, Typography, Button, Stack, Chip } from '@mui/material';
import { useMainContext } from '../Context/context';

/**
 * Debug component to test localStorage persistence
 * Add this to your app temporarily to test cart/wishlist persistence
 */
const LocalStorageDebug = () => {
  const { cart, wishlist, addToCart, clearCart } = useMainContext();
  const [storageData, setStorageData] = useState({});

  const refreshStorageData = () => {
    const data = {
      picoCart: localStorage.getItem('picoCart'),
      picoWishlist: localStorage.getItem('picoWishlist'),
      picoUser: localStorage.getItem('picoUser'),
      picoOrders: localStorage.getItem('picoOrders'),
    };
    setStorageData(data);
  };

  useEffect(() => {
    refreshStorageData();
  }, [cart, wishlist]);

  const testAddItem = () => {
    const testProduct = {
      id: Date.now(),
      name: 'Test Product',
      price: 9.99,
      image: 'https://via.placeholder.com/150',
      category: 'Test',
    };
    addToCart(testProduct, 1);
  };

  const clearAllStorage = () => {
    if (window.confirm('Clear all localStorage?')) {
      localStorage.clear();
      refreshStorageData();
      window.location.reload();
    }
  };

  const parseJSON = (str) => {
    try {
      return JSON.parse(str);
    } catch {
      return null;
    }
  };

  return (
    <Paper sx={{ p: 3, m: 2, backgroundColor: '#f5f5f5' }}>
      <Typography variant="h6" gutterBottom>
        🔍 LocalStorage Debug Panel
      </Typography>

      <Stack spacing={2}>
        {/* Current State */}
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            Current State:
          </Typography>
          <Stack direction="row" spacing={1}>
            <Chip label={`Cart: ${cart.length} items`} color="primary" />
            <Chip label={`Wishlist: ${wishlist.length} items`} color="secondary" />
          </Stack>
        </Box>

        {/* Actions */}
        <Stack direction="row" spacing={1}>
          <Button variant="contained" size="small" onClick={testAddItem}>
            Add Test Item
          </Button>
          <Button variant="outlined" size="small" onClick={clearCart}>
            Clear Cart
          </Button>
          <Button variant="outlined" size="small" onClick={refreshStorageData}>
            Refresh Data
          </Button>
          <Button variant="outlined" size="small" color="error" onClick={clearAllStorage}>
            Clear All Storage
          </Button>
        </Stack>

        {/* Storage Data */}
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            LocalStorage Data:
          </Typography>
          {Object.entries(storageData).map(([key, value]) => {
            const parsed = parseJSON(value);
            return (
              <Box key={key} sx={{ mb: 1, p: 1, backgroundColor: 'white', borderRadius: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  {key}:
                </Typography>
                {parsed ? (
                  <pre style={{ fontSize: '10px', margin: '4px 0', overflow: 'auto' }}>
                    {JSON.stringify(parsed, null, 2)}
                  </pre>
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    {value ? 'Invalid JSON' : 'Empty'}
                  </Typography>
                )}
              </Box>
            );
          })}
        </Box>

        {/* Instructions */}
        <Box sx={{ p: 2, backgroundColor: '#fff3cd', borderRadius: 1 }}>
          <Typography variant="caption" display="block" gutterBottom>
            <strong>Test Instructions:</strong>
          </Typography>
          <Typography variant="caption" display="block">
            1. Click "Add Test Item" → Check cart count increases
          </Typography>
          <Typography variant="caption" display="block">
            2. Refresh page (F5) → Cart should still have items
          </Typography>
          <Typography variant="caption" display="block">
            3. Click "Clear Cart" → Cart should be empty
          </Typography>
          <Typography variant="caption" display="block">
            4. Refresh page → Cart should still be empty
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
};

export default LocalStorageDebug;
