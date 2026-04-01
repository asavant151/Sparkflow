import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.pageYOffset > 500) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set scroll position back to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    onClick={scrollToTop}
                    className="fixed bottom-10 right-10 z-[150] w-14 h-14 bg-accent-gold text-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:bg-white hover:scale-110 transition-all group"
                    aria-label="Scroll to top"
                >
                    <ChevronUp size={28} className="transition-transform group-hover:-translate-y-1" />
                    
                    {/* Animated Outer Ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-accent-gold/20 scale-125 animate-ping" />
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;
