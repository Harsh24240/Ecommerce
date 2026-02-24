'use client';

import { motion } from 'framer-motion';

const useCases = [
  {
    icon: '📚',
    title: 'Study Notes',
    description: 'Print formulas, equations, and key concepts for quick reference',
  },
  {
    icon: '✅',
    title: 'To-Do Lists',
    description: 'Create physical checklists that keep you organized and motivated',
  },
  {
    icon: '📝',
    title: 'Lecture Notes',
    description: 'Print important points from your classes and stick them anywhere',
  },
  {
    icon: '📸',
    title: 'Photo Prints',
    description: 'Print your favorite memories in mini format for scrapbooks',
  },
  {
    icon: '🎨',
    title: 'Creative Projects',
    description: 'Make labels, stickers, and decorations for your journal',
  },
  {
    icon: '💡',
    title: 'Quick Reminders',
    description: 'Print reminders and stick them on your desk or mirror',
  },
];

export default function LearningSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-soft-blue/30 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Smart Study Partner{' '}
            <span className="inline-block animate-bounce">📚</span>
          </h2>
          <p className="text-xl text-gray-600">
            Discover endless ways to boost your productivity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="text-5xl mb-4">{useCase.icon}</div>
              <h3 className="text-xl font-bold mb-2">{useCase.title}</h3>
              <p className="text-gray-600">{useCase.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mockup section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-pastel rounded-3xl p-12 text-center shadow-2xl"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-bold mb-6 text-white">
              See It In Action
            </h3>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="grid grid-cols-3 gap-4 mb-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="aspect-square bg-soft-blue rounded-xl flex items-center justify-center text-4xl"
                  >
                    📄
                  </div>
                ))}
              </div>
              <p className="text-gray-600">
                Print anything from your phone in seconds!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


