'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion } from 'framer-motion';

export default function MobileCTA() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 p-4"
    >
      <a
        href="#offer"
        className="block w-full text-center px-6 py-4 rounded-lg bg-[#00FF41] text-black font-bold text-lg hover:bg-[#00FF41]/90 transition-all"
      >
        {t.hero.cta_primary}
      </a>
    </motion.div>
  );
}

