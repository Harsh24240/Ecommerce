'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const faqs = [
  {
    question: 'How do I connect it to my phone?',
    answer:
      'Simply download the MiniPrint app from the App Store or Google Play, turn on Bluetooth on your phone, and the app will automatically detect your printer. It takes less than 30 seconds!',
  },
  {
    question: 'Does it require ink?',
    answer:
      'No! MiniPrint uses thermal printing technology, which means no ink, no toner, and no mess. Just insert the thermal paper and you\'re ready to print.',
  },
  {
    question: 'What\'s the paper size?',
    answer:
      'MiniPrint uses 58mm wide thermal paper rolls, which is perfect for notes, lists, and mini photos. The paper comes in both adhesive and non-adhesive options.',
  },
  {
    question: 'How long does the battery last?',
    answer:
      'The built-in 1000mAh battery provides up to 6 hours of continuous printing. It charges via USB-C and takes about 2 hours to fully charge.',
  },
  {
    question: 'Can I print photos?',
    answer:
      'Yes! You can print photos, images, and graphics from your phone. The 200DPI resolution ensures clear, crisp prints every time.',
  },
  {
    question: 'What devices are compatible?',
    answer:
      'MiniPrint works with any iOS device (iPhone/iPad) running iOS 12+ and Android devices running Android 8.0+. The app is free and available on both platforms.',
  },
  {
    question: 'Is there a warranty?',
    answer:
      'Yes! All MiniPrint devices come with a 1-year manufacturer warranty covering defects and malfunctions. We also offer 30-day money-back guarantee if you\'re not satisfied.',
  },
  {
    question: 'How fast is shipping?',
    answer:
      'We offer free shipping on all orders! Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available for an additional fee.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-20 bg-gradient-to-b from-white to-soft-blue/30"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about MiniPrint™
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-soft-pink/20 transition-colors"
              >
                <span className="font-semibold text-lg pr-4">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl text-pink-pastel flex-shrink-0"
                >
                  ▼
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


