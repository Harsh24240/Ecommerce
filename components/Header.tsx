'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { setIsOpen, getTotalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalItems = getTotalItems();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection('hero')}
        >
          <div className="w-10 h-10 bg-gradient-pink rounded-2xl flex items-center justify-center text-2xl">
            🖨️
          </div>
          <span className="text-2xl font-bold bg-gradient-pink bg-clip-text text-transparent">
            MiniPrint™
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-gray-700 hover:text-pink-pastel transition-colors"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('features')}
            className="text-gray-700 hover:text-pink-pastel transition-colors"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection('products')}
            className="text-gray-700 hover:text-pink-pastel transition-colors"
          >
            Shop
          </button>
          <button
            onClick={() => scrollToSection('reviews')}
            className="text-gray-700 hover:text-pink-pastel transition-colors"
          >
            Reviews
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="text-gray-700 hover:text-pink-pastel transition-colors"
          >
            FAQs
          </button>
        </div>

        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="relative p-2 rounded-full hover:bg-soft-pink/20 transition-colors text-2xl"
          >
            🛒
            {totalItems > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-gradient-pink text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            )}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('products')}
            className="bg-gradient-pink text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow hidden sm:block"
          >
            Shop Now
          </motion.button>
        </div>
      </nav>
    </motion.header>
  );
}

