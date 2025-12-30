'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { content } from '@/lib/content';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function TabsSection() {
  const { language } = useLanguage();
  const t = content[language];
  const [activeTab, setActiveTab] = useState('it');

  const activeTabData = t.tabs.list.find(tab => tab.id === activeTab) || t.tabs.list[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl font-bold text-center mb-16 text-white"
      >
        {t.tabs.title}
      </motion.h2>

      <div className="max-w-4xl mx-auto overflow-x-auto">
        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {t.tabs.list.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#00FF41] text-black'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="p-8 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10"
          >
            <p className="text-lg text-white/80 leading-relaxed text-center">
              {activeTabData.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

