'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion } from 'framer-motion';

export default function PriceSection() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white font-mono"
      >
        {t.price.title}
      </motion.h2>

      <div className="max-w-4xl mx-auto overflow-x-auto">
        <div className="rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden">
          <div className="grid grid-cols-3 gap-x-6 gap-y-0 p-6 min-w-[600px]">
            {/* Header Row */}
            <div className="font-semibold text-white/60 py-3"></div>
            <div className="text-center font-semibold text-white/60 py-3">{t.price.col1}</div>
            <div className="text-center font-semibold text-[#00FF41] font-mono py-3">{t.price.col2}</div>

            {/* Row 1 */}
            <div className="text-white/80 py-4 flex items-center">{t.price.row1.label}</div>
            <div className="text-center text-white py-4 flex items-center justify-center">{t.price.row1.val1}</div>
            <div className="text-center text-[#00FF41] font-mono font-bold py-4 flex items-center justify-center">{t.price.row1.val2}</div>

            {/* Row 2 */}
            <div className="text-white/80 py-4 border-t border-white/10 flex items-center">{t.price.row2.label}</div>
            <div className="text-center text-white/60 py-4 border-t border-white/10 flex items-center justify-center">{t.price.row2.val1}</div>
            <div className="text-center text-[#00FF41] font-mono font-bold py-4 border-t border-white/10 flex items-center justify-center">{t.price.row2.val2}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

