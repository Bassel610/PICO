import { useState, useEffect } from "react";
import { MainProvider } from "./Context/context";
import { Home_page } from "./pages/home-page";
import ProductsPage from "./pages/products-page";
import ProductDetailPage from "./pages/product-detail-page";
import CartPage from "./pages/cart-page";
import CheckoutPage from "./pages/checkout-page";
import ProfilePage from "./pages/profile-page";
import Navbar from "./Shared/nav-bar";
import Footer from "./Shared/Footer";
import ErrorBoundary from "./Component/ErrorBoundary";
import "./styles/mobile.css";
import WishlistPage from "./pages/wishlist-pag";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";

function App() {
  const [isMain, setIsMain] = useState('Home');
  const [currentComponent, setCurrentComponent] = useState(null);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setShowProductDetail(true);
    setShowCart(false);
    setShowCheckout(false);
    setShowProfile(false);
  };

  const handleBackToProducts = () => {
    setShowProductDetail(false);
    setSelectedProductId(null);
  };

  const handleShowCart = () => {
    setShowCart(true);
    setShowProductDetail(false);
    setShowCheckout(false);
    setShowProfile(false);
  };
  const handleShowWishlist = () => {
    setShowWishlist(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowCheckout(false);
    setShowProfile(false);
  };

  const handleShowCheckout = () => {
    setShowCheckout(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowProfile(false);
  };

  const handleShowProfile = () => {
    setShowProfile(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowCheckout(false);
  };

  const handleBackToHome = () => {
    setShowProductDetail(false);
    setShowCart(false);
    setShowCheckout(false);
    setShowProfile(false);
    setShowWishlist(false);
    setShowAbout(false);
    setShowContact(false);
    setShowPrivacy(false);
    setShowTerms(false);
    setSelectedProductId(null);
  };

  // Footer page handlers
  const handleShowAbout = () => {
    setShowAbout(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowCheckout(false);
    setShowProfile(false);
    setShowWishlist(false);
    setShowContact(false);
    setShowPrivacy(false);
    setShowTerms(false);
  };

  const handleShowContact = () => {
    setShowContact(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowCheckout(false);
    setShowProfile(false);
    setShowWishlist(false);
    setShowAbout(false);
    setShowPrivacy(false);
    setShowTerms(false);
  };

  const handleShowPrivacy = () => {
    setShowPrivacy(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowCheckout(false);
    setShowProfile(false);
    setShowWishlist(false);
    setShowAbout(false);
    setShowContact(false);
    setShowTerms(false);
  };

  const handleShowTerms = () => {
    setShowTerms(true);
    setShowCart(false);
    setShowProductDetail(false);
    setShowCheckout(false);
    setShowProfile(false);
    setShowWishlist(false);
    setShowAbout(false);
    setShowContact(false);
    setShowPrivacy(false);
  };

  // Determine which component to render
  useEffect(() => {
    if (showProfile) {
      setCurrentComponent(<ProfilePage onBack={handleBackToHome} />);
    } else if (showCheckout) {
      setCurrentComponent(<CheckoutPage onBack={handleBackToHome} />);
    } else if (showCart) {
      setCurrentComponent(<CartPage onBack={handleBackToHome} onCheckout={handleShowCheckout} />);
    } else if (showWishlist) {
      setCurrentComponent(<WishlistPage onBack={handleBackToHome} />);
    } else if (showAbout) {
      setCurrentComponent(<AboutPage onBack={handleBackToHome} />);
    } else if (showContact) {
      setCurrentComponent(<ContactPage onBack={handleBackToHome} />);
    } else if (showPrivacy) {
      setCurrentComponent(<PrivacyPage onBack={handleBackToHome} />);
    } else if (showTerms) {
      setCurrentComponent(<TermsPage onBack={handleBackToHome} />);
    } else if (showProductDetail && selectedProductId) {
      setCurrentComponent(
        <ProductDetailPage
          productId={selectedProductId}
          onBack={handleBackToProducts}
        />
      );
    } else if (isMain === 'Home') {
      setCurrentComponent(
        <ProductsPage
          category="all"
          onProductClick={handleProductClick}
          onCategoryFilter={setIsMain}
        />
      );
    } else if (isMain === 'Fruits' || isMain === 'Veggies' || isMain === 'Herbs' || isMain === 'Honey' || isMain === 'Gift') {
      setCurrentComponent(
        <ProductsPage
          category={isMain}
          onProductClick={handleProductClick}
          onCategoryFilter={setIsMain}
        />
      );
    } else {
      setCurrentComponent(
        <Home_page
          setMain={setIsMain}
          onProductClick={handleProductClick}
        />
      );
    }
  }, [isMain, showProductDetail, selectedProductId, showCart, showCheckout, showProfile, showWishlist, showAbout, showContact, showPrivacy, showTerms]);

  return (
    <ErrorBoundary>
      <MainProvider>
        <Navbar
          isMain={isMain}
          setIsMain={setIsMain}
          onWishlistClick={handleShowWishlist}
          onCartClick={handleShowCart}
          onProfileClick={handleShowProfile}
        />
        {currentComponent}
        <Footer
          onAboutClick={handleShowAbout}
          onContactClick={handleShowContact}
          onPrivacyClick={handleShowPrivacy}
          onTermsClick={handleShowTerms}
        />
      </MainProvider>
    </ErrorBoundary>
  );
}

export default App;
