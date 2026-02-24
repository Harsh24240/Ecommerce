'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import CheckoutModal from './CheckoutModal';

interface CheckoutButtonProps {
  productId: string;
  productName: string;
  price: number;
  className?: string;
}

export default function CheckoutButton({
  productId,
  productName,
  price,
  className = '',
}: CheckoutButtonProps) {
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowCheckout(true)}
        className={className}
      >
        Add to Cart
      </motion.button>

      {showCheckout && (
        <CheckoutModal
          productId={productId}
          productName={productName}
          price={price}
          onClose={() => setShowCheckout(false)}
        />
      )}
    </>
  );
}
