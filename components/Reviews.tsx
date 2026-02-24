'use client';

import { motion } from 'framer-motion';

const reviews = [
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'Super handy for students! I print my formulas and stick them on my notebook. Game changer!',
    verified: true,
  },
  {
    name: 'Alex K.',
    rating: 5,
    text: 'Perfect for journaling! The print quality is amazing and it\'s so cute. Love it! 💕',
    verified: true,
  },
  {
    name: 'Emma L.',
    rating: 5,
    text: 'Best purchase ever! I use it for to-do lists and reminders. So portable and easy to use.',
    verified: true,
  },
  {
    name: 'James T.',
    rating: 5,
    text: 'Great for printing photos and making stickers. The app is super intuitive too!',
    verified: true,
  },
  {
    name: 'Mia R.',
    rating: 5,
    text: 'As a teacher, I print quick notes for my students. They love the mini prints!',
    verified: true,
  },
  {
    name: 'Noah P.',
    rating: 5,
    text: 'The battery lasts forever and it connects instantly. Highly recommend!',
    verified: true,
  },
];

export default function Reviews() {
  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < rating ? 'text-yellow-400' : 'text-gray-300'}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <section
      id="reviews"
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
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of happy MiniPrint™ users
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-soft-pink to-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <StarRating rating={review.rating} />
                {review.verified && (
                  <span className="text-xs bg-pink-pastel text-white px-2 py-1 rounded-full">
                    ✓ Verified
                  </span>
                )}
              </div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                "{review.text}"
              </p>
              <p className="text-sm font-semibold text-gray-600">
                — {review.name}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Average rating display */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-pastel rounded-2xl px-8 py-6">
            <div className="text-5xl font-bold text-white mb-2">5.0</div>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-300 text-2xl">
                  ★
                </span>
              ))}
            </div>
            <p className="text-white/90">
              Based on {reviews.length * 127}+ reviews
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


