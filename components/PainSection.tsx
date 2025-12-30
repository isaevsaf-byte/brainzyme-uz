'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion } from 'framer-motion';

export default function PainSection() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white"
      >
        {t.pain.title}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {t.pain.cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="h-full p-6 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#00FF41]/30 transition-all"
          >
            <h3 className="text-xl font-bold mb-3 text-[#00FF41] font-mono">
              {card.title}
            </h3>
            <p className="text-white/70 leading-relaxed">
              {card.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

