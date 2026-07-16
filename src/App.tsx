import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Customizer from './components/Customizer';
import FutureTech from './components/FutureTech';
import MobileApp from './components/MobileApp';
import Pricing from './components/Pricing';
import ReviewsAndStats from './components/ReviewsAndStats';
import CartDrawer from './components/CartDrawer';
import Faq from './components/Faq';
import Footer from './components/Footer';
import { CartItem } from './types';

// Import local generated assets
import heroImg from './assets/images/safestep_hero_1782282414778.jpg';
import blackUserImg from './assets/images/elderly_user_black_1782282434118.jpg';
import goldUserImg from './assets/images/elderly_user_rosegold_1782282450937.jpg';
import woodUserImg from './assets/images/elderly_user_wood_1782282466521.jpg';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true); // default to high-end premium dark base
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const handleAddToCart = (newItem: Omit<CartItem, 'id' | 'quantity'>) => {
    const configString = JSON.stringify(newItem.config);
    const existingIndex = cart.findIndex(
      (item) => item.edition === newItem.edition && JSON.stringify(item.config) === configString
    );

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([
        ...cart,
        {
          ...newItem,
          id: Date.now().toString(),
          quantity: 1,
        },
      ]);
    }
    setIsCartOpen(true); // Always open cart for positive shopping feedback
  };

  const handleAddDefaultToCart = (
    editionId: 'black' | 'gold' | 'wood' | 'pro',
    name: string,
    price: number
  ) => {
    const defaultItem: Omit<CartItem, 'id' | 'quantity'> = {
      edition: editionId === 'pro' || editionId === 'wood' ? 'wood' : editionId === 'gold' ? 'gold' : 'black',
      name,
      price,
      config: {
        edition: editionId === 'pro' || editionId === 'wood' ? 'wood' : editionId === 'gold' ? 'gold' : 'black',
        accentColor: '#D4D4D8',
        ledColor: '#3b82f6',
        ledMode: 'solid',
        handleMaterial: editionId === 'pro' ? 'leather' : 'ergonomic',
        engraving: editionId === 'pro' ? 'SAFE PRO' : '',
      },
    };
    handleAddToCart(defaultItem);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.id === id) {
          const nextQ = item.quantity + delta;
          return nextQ > 0 ? { ...item, quantity: nextQ } : null;
        }
        return item;
      })
      .filter((item): item is CartItem => item !== null);
    setCart(updated);
  };

  const handleRemoveItem = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
        
        {/* Navigation Head */}
        <Navbar
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
          cart={cart}
          setIsCartOpen={setIsCartOpen}
          onNavigate={handleNavigate}
        />

        {/* Master Sections Block */}
        <main className="space-y-0">
          
          {/* Hero Header section */}
          <Hero 
            onNavigate={handleNavigate} 
            heroImage={heroImg} 
          />

          {/* Interactive Bento Feature matrix */}
          <Features />

          {/* Luxury Cane Customizer Studio */}
          <Customizer
            onAddToCart={handleAddToCart}
            blackUserImg={blackUserImg}
            goldUserImg={goldUserImg}
            woodUserImg={woodUserImg}
          />

          {/* Futuristic timeline AI 2031 */}
          <FutureTech />

          {/* Smartphone Simulator */}
          <MobileApp />

          {/* Pricing tiers and details comparison */}
          <Pricing
            onAddDefaultToCart={handleAddDefaultToCart}
            onScrollToCustomize={() => handleNavigate('customize')}
          />

          {/* Customer Reviews & stats board */}
          <ReviewsAndStats />

          {/* Questions accordions */}
          <Faq />

        </main>

        {/* Brand footer and details */}
        <Footer onNavigate={handleNavigate} />

        {/* Floating Shopping Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

      </div>
    </div>
  );
}
