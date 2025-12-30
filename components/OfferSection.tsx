'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion } from 'framer-motion';

export default function OfferSection() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="offer" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white"
      >
        {t.offer.title}
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 items-start max-w-5xl mx-auto">
        {/* Pack 1 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-8 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all"
        >
          <h3 className="text-2xl font-bold mb-2 text-white font-mono">{t.offer.pack1.title}</h3>
          <p className="text-3xl font-bold mb-2 text-[#00FF41]">{t.offer.pack1.price}</p>
          <p className="text-white/70 mb-4">{t.offer.pack1.sub}</p>
          <p className="text-sm text-[#D4AF37] mb-6 font-mono">{t.offer.pack1.bonus}</p>
          <a
            href="#"
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#00FF41] text-black font-bold hover:bg-[#00FF41]/90 transition-all"
          >
            {t.offer.pack1.btn}
          </a>
        </motion.div>

        {/* Pack 2 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="p-8 rounded-xl bg-white/5 backdrop-blur-xl border-2 border-[#D4AF37] hover:border-[#D4AF37]/80 transition-all relative"
        >
          <div className="absolute top-0 right-0 px-4 py-1 bg-[#D4AF37] text-black text-xs font-bold font-mono">
            PRO
          </div>
          <h3 className="text-2xl font-bold mb-2 text-white font-mono">{t.offer.pack2.title}</h3>
          <p className="text-3xl font-bold mb-2 text-[#D4AF37]">{t.offer.pack2.price}</p>
          <p className="text-white/70 mb-4">{t.offer.pack2.sub}</p>
          <p className="text-sm text-[#D4AF37] mb-6 font-mono">{t.offer.pack2.bonus}</p>
          <a
            href="#"
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#D4AF37] text-black font-bold hover:bg-[#D4AF37]/90 transition-all"
          >
            {t.offer.pack2.btn}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

