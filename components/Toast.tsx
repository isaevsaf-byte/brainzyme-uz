'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ToastProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Toast({ isOpen, onClose }: ToastProps) {
  const { language } = useLanguage();
  const message = language === 'ru' 
    ? 'Поздравляем! Вы нашли промокод:'
    : 'Tabriklaymiz! Promokod topildi:';

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className="fixed bottom-24 md:bottom-auto md:top-24 left-1/2 transform -translate-x-1/2 z-50"
        >
          <div className="bg-black/95 backdrop-blur-xl border-2 border-[#00FF41] rounded-xl p-6 shadow-2xl max-w-sm mx-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#00FF41] font-mono mb-2">
                  EASTER EGG ACTIVATED
                </h3>
                <p className="text-white/90 mb-2">{message}</p>
                <p className="text-2xl font-bold text-[#00FF41] font-mono">
                  NEO_UZ
                </p>
              </div>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

