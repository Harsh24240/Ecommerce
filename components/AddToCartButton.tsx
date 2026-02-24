'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/contexts/CartContext';

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  price: number;
  description: string;
  className?: string;
}

export default function AddToCartButton({
  productId,
  productName,
  price,
  description,
  className = '',
}: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({
      id: productId,
      name: productName,
      price,
      description,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleAddToCart}
      className={className}
    >
      {added ? (
        <span className="flex items-center justify-center gap-2">
          ✓ Added!
        </span>
      ) : (
        'Add to Cart'
      )}
    </motion.button>
  );
}

