import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Container from './Container';
import { siteContent } from '../data/siteContent';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background shadow-md py-3' : 'bg-transparent py-5'}`}>
      <Container>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              N
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-textDark text-sm tracking-wider leading-none">
                NLP
              </span>
              <span className="font-bold text-textDark text-sm tracking-wider leading-none mt-1">
                MENTAL WELLNESS
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {siteContent.navLinks.map((link, idx) => (
              <a key={idx} href={link.href} className="text-textDark font-medium hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-secondary text-white px-6 py-2 rounded-full font-medium shadow-sm hover:shadow-md transition-shadow"
            >
              {siteContent.ctaText}
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden flex flex-col gap-1.5 p-2 z-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className={`block w-6 h-0.5 bg-textDark transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-textDark transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-textDark transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-background shadow-lg border-t border-gray-200 py-4 px-4 flex flex-col gap-4"
          >
            {siteContent.navLinks.map((link, idx) => (
              <a key={idx} href={link.href} className="text-textDark font-medium block">
                {link.name}
              </a>
            ))}
            <button className="bg-secondary text-white px-6 py-2 rounded-full font-medium w-full mt-2">
              {siteContent.ctaText}
            </button>
          </motion.div>
        )}
      </Container>
    </header>
  );
};

export default Navbar;
