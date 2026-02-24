'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Check if image exists on mount
  useEffect(() => {
    const img = new window.Image();
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageError(true);
    img.src = '/printer-image.jpg';
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-soft-blue via-soft-pink to-white opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,182,217,0.3),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(182,229,216,0.3),transparent_50%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Print Anywhere, Anytime{' '}
              <span className="inline-block animate-bounce">💕</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed"
            >
              The cutest pocket printer that fits in your palm. Print notes,
              formulas, photos, and to-dos instantly!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('products')}
                className="bg-gradient-pink text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                Shop Now
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-pink-pastel border-2 border-pink-pastel px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Product Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-pastel p-4 md:p-8">
                <div className="relative aspect-square w-full bg-white/90 rounded-2xl overflow-hidden">
                  {imageError || !imageLoaded ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <div className="text-8xl mb-4 animate-pulse">🖨️</div>
                      <p className="text-lg font-semibold text-gray-700 mb-2">Printer Image Placeholder</p>
                      <p className="text-sm text-gray-500 max-w-xs mb-2">
                        To add your image:
                      </p>
                      <p className="text-xs text-gray-400 max-w-xs font-mono bg-gray-100 px-3 py-2 rounded mb-2">
                        public/printer-image.jpg
                      </p>
                      <p className="text-xs text-gray-400 max-w-xs">
                        Supported: .jpg, .png, .webp
                      </p>
                    </div>
                  ) : (
                    <img
                      src="/printer-image.jpg"
                      alt="MiniPrint™ Portable Mini Bluetooth Thermal Printer - Cute cat-themed thermal printer in pink and blue"
                      className="w-full h-full object-contain p-6"
                      onError={() => {
                        console.log('Image failed to load');
                        setImageError(true);
                      }}
                      onLoad={() => {
                        console.log('Image loaded successfully');
                        setImageLoaded(true);
                      }}
                    />
                  )}
                </div>
              </div>
              {/* Floating decorative elements */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-10 -right-10 w-20 h-20 bg-pink-pastel rounded-full opacity-30 blur-xl"
              />
              <motion.div
                animate={{
                  y: [0, 20, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                className="absolute -bottom-10 -left-10 w-24 h-24 bg-mint-blue rounded-full opacity-30 blur-xl"
              />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.5,
                }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-pastel rounded-full opacity-20 blur-2xl -z-10"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-pink-pastel rounded-full flex justify-center">
          <div className="w-1 h-3 bg-pink-pastel rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  );
}

