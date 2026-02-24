'use client';

import { motion } from 'framer-motion';

const features = [
  {
    icon: '⚡',
    title: 'Quick & Clear Prints',
    description: '200DPI thermal print quality — no ink, just magic.',
  },
  {
    icon: '📱',
    title: 'Bluetooth Smart',
    description: 'Connect instantly via iOS or Android app.',
  },
  {
    icon: '🪶',
    title: 'Portable & Lightweight',
    description: 'Only 160g and fits perfectly in your pocket.',
  },
  {
    icon: '🔋',
    title: 'Long Battery Life',
    description: '1000mAh rechargeable battery for up to 6 hours of use.',
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-20 bg-gradient-to-b from-white to-soft-blue/30"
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
            Why Choose MiniPrint™?
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need in one cute package
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="text-6xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


