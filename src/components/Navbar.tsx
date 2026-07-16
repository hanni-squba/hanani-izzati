import React, { useState } from 'react';
import { ShoppingBag, Sun, Moon, Menu, X, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  cart: CartItem[];
  setIsCartOpen: (val: boolean) => void;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({
  isDarkMode,
  setIsDarkMode,
  cart,
  setIsCartOpen,
  onNavigate,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: 'Features', id: 'features' },
    { name: 'Customize', id: 'customize' },
    { name: 'AI 2031', id: 'tech' },
    { name: 'App Companion', id: 'app' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'FAQ', id: 'faq' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-white/75 dark:bg-zinc-950/75 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => onNavigate('hero')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="p-2 bg-rose-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-rose-600/20 group-hover:bg-rose-700 transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-wider text-zinc-900 dark:text-white">
                SAFESTEP <span className="text-rose-600">AI</span>
              </span>
              <span className="block text-[10px] font-medium tracking-widest text-zinc-400 dark:text-zinc-500 uppercase -mt-1">
                Premium Mobility
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-500 cursor-pointer transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-500 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-500 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce-short">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 md:hidden text-zinc-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-500 rounded-full transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-all duration-300">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-rose-600 dark:hover:text-rose-500 transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
