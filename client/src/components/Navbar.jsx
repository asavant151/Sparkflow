import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/images/footer_logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'About Us', path: '#about' },
    { title: 'Services', path: '#services' },
    { title: 'Portfolio', path: '#projects' },
    { title: 'Testimonials', path: '#testimonials' },
    { title: 'Mission Vision', path: '#mission' },
    { title: 'Blog', path: '#blog' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isOpen ? 'py-4 bg-primary' : (scrolled ? 'py-4 glass' : 'py-8 bg-transparent')
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="/" 
          onClick={() => setIsOpen(false)}
          className="group relative z-[110]"
        >
          <img src={logo} alt="Logo" className="w-full h-10 object-cover" />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="text-sm font-semibold tracking-widest uppercase transition-all hover:text-accent-gold text-white"
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="px-8 py-3 bg-white text-primary font-bold rounded-full text-sm hover:bg-accent-purple hover:text-white transition-all transform hover:scale-105"
          >
            GET IN TOUCH
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white relative z-[110]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-primary z-[100] flex flex-col items-center justify-center p-6"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden select-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap italic -rotate-12">SPARKFLOWS SPARKFLOWS</div>
            </div>

            <div className="flex flex-col items-center space-y-10 relative z-[110] w-full max-w-sm">
                {navLinks.map((link, i) => (
                <motion.div
                    key={link.path}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="w-full text-center"
                >
                    <a
                        href={link.path}
                        onClick={() => setIsOpen(false)}
                        className="text-5xl font-black hover:text-accent-gold transition-colors italic uppercase tracking-tighter"
                    >
                        {link.title}
                    </a>
                </motion.div>
                ))}
                
                <div className="pt-10 border-t border-white/10 w-full text-center">
                    <div className="grid grid-cols-2 gap-6 text-[10px] font-black uppercase tracking-[0.2em] italic opacity-50">
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Github</a>
                    </div>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
