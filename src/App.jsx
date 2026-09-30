import React, { useState, useEffect } from 'react';
import './App.css';

import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import CategoryPage from './components/CategoryPage';
import About from './components/About';
import OrderPage from './components/OrderPage';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

function App() {
  // Always require user to log in whenever the website opens/reloads
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(true);

  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'about' | 'category' | 'order' | 'contact'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);

  // Ensure login screen stays active until logged in
  useEffect(() => {
    if (!currentUser) {
      setIsAuthOpen(true);
    }
  }, [currentUser]);

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  // Remove item from Cart
  const handleRemoveFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Clear Cart
  const handleClearCart = () => {
    setCart([]);
  };

  // Go to Category helper
  const handleGoToCategory = (catId) => {
    setSelectedCategory(catId);
    setCurrentPage('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate cart counts
  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        cartItemsCount={cartItemsCount}
        cartTotal={cartTotal}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={() => {
          setCurrentUser(null);
          setIsAuthOpen(true);
        }}
      />

      {/* Main Page View Renderer */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onGoToCategory={handleGoToCategory}
            onAddToCart={handleAddToCart}
            cart={cart}
          />
        )}

        {currentPage === 'about' && (
          <About />
        )}

        {currentPage === 'category' && (
          <CategoryPage
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onAddToCart={handleAddToCart}
            cart={cart}
          />
        )}

        {currentPage === 'order' && (
          <OrderPage
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            currentUser={currentUser}
            onGoToCategory={handleGoToCategory}
          />
        )}

        {currentPage === 'contact' && (
          <Contact />
        )}
      </main>

      {/* Footer */}
      <Footer
        setSelectedCategory={setSelectedCategory}
        setActiveTab={(page) => {
          setCurrentPage(page === 'shop' ? 'category' : page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Account Login / Registration Modal (Opens immediately on website launch) */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => {
          if (currentUser) setIsAuthOpen(false);
        }}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setIsAuthOpen(false);
        }}
        currentUser={currentUser}
      />
    </div>
  );
}

export default App;
