'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Footer() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xl font-bold text-[#00FF41]">BRAINZYME</span>
            <span className="text-xs text-white/60">UZ</span>
          </div>
          <div className="text-center md:text-right space-y-3">
            <p className="text-white/70 text-sm">{t.footer.delivery}</p>
            <div className="flex flex-col items-center md:items-end gap-2">
              <p className="text-white/70 text-sm">{t.footer.payment}</p>
              <div className="flex items-center gap-3">
                <Image
                  src="/Click.png"
                  alt="Click Payment"
                  width={60}
                  height={30}
                  className="object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
                <Image
                  src="/Paymeuz_logo.png"
                  alt="Payme Payment"
                  width={60}
                  height={30}
                  className="object-contain opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

