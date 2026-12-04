'use client';

import { useEffect, useState } from 'react';
import { ChevronUp, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export default function FloatingActions() {
  const t = useTranslations('floatingActions');
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-center space-y-4 z-50">
      <motion.a
        href="tel:09439263319"
        className="bg-orange-600 text-white p-3 rounded-full shadow-md hover:bg-orange-700"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        title={t('call')}
      >
        <Phone size={20} />
      </motion.a>

      <motion.a
        href={`https://wa.me/919439263319?text=${encodeURIComponent(t('whatsappMessage'))}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-3 rounded-full shadow-md hover:bg-green-600"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        title={t('whatsappChat')}
      >
        <MessageCircle size={20} />
      </motion.a>

      {/* Scroll to Top */}
      {showScroll && (
        <motion.button
          onClick={scrollToTop}
          className="bg-indigo-600 text-white p-3 rounded-full shadow-md hover:bg-indigo-700"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          title={t('scrollTop')}
        >
          <ChevronUp size={20} />
        </motion.button>
      )}
    </div>
  );
}
