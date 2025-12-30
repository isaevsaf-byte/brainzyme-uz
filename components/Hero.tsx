'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion, useAnimation } from 'framer-motion';
import { useState, useRef } from 'react';
import { Play } from 'lucide-react';
import Image from 'next/image';

interface HeroProps {
  onEasterEgg: () => void;
}

export default function Hero({ onEasterEgg }: HeroProps) {
  const { language } = useLanguage();
  const t = content[language];
  const [clickCount, setClickCount] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const clickTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const controls = useAnimation();

  const handleBottleClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (clickTimeoutRef.current) {
      clearTimeout(clickTimeoutRef.current);
    }

    if (newCount >= 5) {
      setIsGlitching(true);
      controls.start({
        x: [0, -10, 10, -10, 10, 0],
        y: [0, 5, -5, 5, -5, 0],
        rotate: [0, -2, 2, -2, 2, 0],
        filter: [
          'hue-rotate(0deg)',
          'hue-rotate(90deg)',
          'hue-rotate(180deg)',
          'hue-rotate(90deg)',
          'hue-rotate(0deg)',
        ],
        transition: { duration: 0.5 },
      });
      onEasterEgg();
      setClickCount(0);
      setTimeout(() => setIsGlitching(false), 500);
    } else {
      clickTimeoutRef.current = setTimeout(() => setClickCount(0), 1000);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 255, 65, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0, 255, 65, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <span className="text-sm font-mono text-white/80">{t.hero.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
            >
              <span className="text-white">{t.hero.h1.split(' ').slice(0, -1).join(' ')}</span>
              <br />
              <span className="text-[#00FF41] font-mono">{t.hero.h1.split(' ').slice(-1)[0]}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl"
            >
              {t.hero.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#offer"
                className="flex items-center justify-center px-8 py-4 rounded-lg bg-[#00FF41] text-black font-bold text-lg hover:bg-[#00FF41]/90 transition-all hover:scale-105"
              >
                {t.hero.cta_primary}
              </a>
              <button className="flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-white/5 backdrop-blur-xl border border-white/10 text-white font-semibold hover:bg-white/10 transition-all">
                <Play className="w-5 h-5" />
                {t.hero.cta_secondary}
              </button>
            </motion.div>
          </motion.div>

          {/* Right: Bottle Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <motion.div
              animate={controls}
              onClick={handleBottleClick}
              className="relative cursor-pointer group"
            >
              <div className="absolute inset-0 bg-[#00FF41] blur-3xl opacity-0 group-hover:opacity-20 transition-opacity rounded-full" />
              <div className={`relative w-64 h-96 sm:w-80 sm:h-[28rem] flex items-center justify-center ${isGlitching ? 'animate-pulse' : ''}`}>
                <Image
                  src="/bottle.png"
                  alt="Brainzyme Focus Pro Bottle"
                  width={320}
                  height={448}
                  className="object-contain w-full h-full"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

