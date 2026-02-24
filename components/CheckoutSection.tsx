'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';
import CheckoutModal from './CheckoutModal';

export default function CheckoutSection() {
  const { items, getTotalPrice, getTotalItems, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  if (items.length === 0) {
    return null;
  }

  const handleCheckout = () => {
    setShowCheckout(true);
  };

  const handleCheckoutSuccess = () => {
    clearCart();
    setShowCheckout(false);
  };

  return (
    <>
      <section
        id="checkout-section"
        className="py-20 bg-gradient-to-br from-soft-pink to-soft-blue"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto bg-white rounded-3xl p-8 shadow-2xl"
          >
            <h2 className="text-3xl font-bold mb-6 text-center">
              Ready to Checkout?
            </h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between items-center text-lg">
                <span>Items ({getTotalItems()})</span>
                <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between items-center text-2xl font-bold">
                  <span>Total</span>
                  <span className="text-pink-pastel">${getTotalPrice().toFixed(2)}</span>
                </div>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCheckout}
              className="w-full bg-gradient-pink text-white py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              Proceed to Checkout
            </motion.button>
          </motion.div>
        </div>
      </section>

      {showCheckout && (
        <CheckoutModal
          productId="cart"
          productName="Cart Items"
          price={getTotalPrice()}
          onClose={() => setShowCheckout(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}
    </>
  );
}

