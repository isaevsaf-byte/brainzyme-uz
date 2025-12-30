'use client';

import { useState, useCallback } from 'react';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import PainSection from '@/components/PainSection';
import TabsSection from '@/components/TabsSection';
import PriceSection from '@/components/PriceSection';
import OfferSection from '@/components/OfferSection';
import Footer from '@/components/Footer';
import MobileCTA from '@/components/MobileCTA';
import Toast from '@/components/Toast';

export default function Home() {
  const [showToast, setShowToast] = useState(false);

  const handleEasterEgg = useCallback(() => {
    setShowToast(true);
  }, []);

  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);

  return (
    <>
      <Nav />
      <main className="w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="w-full py-16 md:py-20">
            <Hero onEasterEgg={handleEasterEgg} />
          </div>
          
          <div className="w-full py-16 md:py-20">
            <PainSection />
          </div>
          
          <div className="w-full py-16 md:py-20">
            <TabsSection />
          </div>
          
          <div className="w-full py-16 md:py-20">
            <PriceSection />
          </div>
          
          <div className="w-full py-16 md:py-20">
            <OfferSection />
          </div>
        </div>
      </main>
      <Footer />
      <MobileCTA />
      <Toast
        isOpen={showToast}
        onClose={handleCloseToast}
      />
    </>
  );
}
