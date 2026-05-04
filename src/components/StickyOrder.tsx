import { MessageCircle, ShoppingBag } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useState, useEffect } from 'react';

export default function StickyOrder() {
  const { scrollYProgress } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  // Show sticky button only after scrolling down a bit
  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (latest > 0.1) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    });
  }, [scrollYProgress]);

  if (!isVisible) return null;

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-6 left-0 right-0 z-50 px-4 pointer-events-none flex justify-center"
    >
      <div className="bg-surface/90 backdrop-blur-md p-2 rounded-full shadow-2xl border border-ink/10 flex items-center gap-2 pointer-events-auto max-w-sm w-full sm:w-auto">
        <a 
          href="#menu"
          className="flex-1 sm:px-8 py-3.5 bg-brand text-white font-bold rounded-full hover:bg-brand-hover transition-colors flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>Order Now</span>
        </a>
        
        <a 
          href="https://wa.me/971501234567" 
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center hover:bg-[#20BE5A] transition-colors flex-shrink-0"
          aria-label="Order via WhatsApp"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
      </div>
    </motion.div>
  );
}
