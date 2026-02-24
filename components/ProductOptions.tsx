'use client';

import { motion } from 'framer-motion';
import AddToCartButton from './AddToCartButton';

const products = [
  {
    id: 'option-a',
    name: 'Starter Pack',
    description: 'Printer + 1 Paper Roll',
    price: 49.99,
    priceDisplay: '$49.99',
    popular: false,
  },
  {
    id: 'option-b',
    name: 'Study Bundle',
    description: 'Printer + 10 Paper Rolls + 5 Pens',
    price: 79.99,
    priceDisplay: '$79.99',
    popular: true,
  },
  {
    id: 'option-c',
    name: 'Creative Pack',
    description: 'Printer + 5 Non-Adhesive + 5 Adhesive Papers',
    price: 69.99,
    priceDisplay: '$69.99',
    popular: false,
  },
  {
    id: 'option-d',
    name: 'Ultimate Bundle',
    description: 'Printer + 13 Paper Rolls + 5 Colored Pens',
    price: 89.99,
    priceDisplay: '$89.99',
    popular: false,
    badge: 'Best Value',
  },
];

export default function ProductOptions() {

  return (
    <section
      id="products"
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your Perfect Package
          </h2>
          <p className="text-xl text-gray-600">
            Pick the bundle that fits your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className={`relative bg-gradient-to-br ${
                product.popular
                  ? 'from-pink-pastel to-soft-pink'
                  : 'from-white to-soft-blue/20'
              } rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all border-2 ${
                product.popular ? 'border-pink-pastel' : 'border-transparent'
              }`}
            >
              {product.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-pink text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {product.badge}
                </div>
              )}
              {product.popular && (
                <div className="absolute -top-4 right-4 bg-pink-pastel text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Popular
                </div>
              )}

              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4 min-h-[3rem]">
                  {product.description}
                </p>
                <div className="text-3xl font-bold mb-6 text-pink-pastel">
                  {product.priceDisplay}
                </div>
                <AddToCartButton
                  productId={product.id}
                  productName={product.name}
                  price={product.price}
                  description={product.description}
                  className={`w-full py-3 rounded-full font-semibold transition-all ${
                    product.popular
                      ? 'bg-white text-pink-pastel hover:bg-soft-pink'
                      : 'bg-gradient-pink text-white hover:shadow-lg'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

