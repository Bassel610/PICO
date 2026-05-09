import { useMainContext } from '@/store/MainContext';

export function useProductActions(product) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, isInCart } = useMainContext();
  if (!product) return null;
  return {
    isWishlisted: isInWishlist(product.id),
    inCart: isInCart(product.id),
    addToCart: () => addToCart(product),
    toggleWishlist: () =>
      isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product),
  };
}
