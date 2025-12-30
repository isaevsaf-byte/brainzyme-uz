'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { Languages } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Nav() {
  const { language, setLanguage } = useLanguage();
  const t = content[language];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xl font-bold text-[#00FF41]">BRAINZYME</span>
            <span className="text-xs text-white/60">UZ</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'ru' ? 'uz' : 'ru')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              <Languages className="w-4 h-4" />
              <span className="text-sm font-mono uppercase">{language}</span>
            </button>
            <a
              href="#offer"
              className="hidden md:flex items-center px-6 py-2.5 rounded-lg bg-[#00FF41] text-black font-semibold hover:bg-[#00FF41]/90 transition-colors"
            >
              {t.nav.buy}
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

