import React from 'react';
import { motion } from 'framer-motion';
import Container from './Container';
import { siteContent } from '../data/siteContent';

const Hero = () => {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col items-start text-left"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-textDark">
              {siteContent.hero.heading}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg">
              {siteContent.hero.subheading}
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-8 py-4 rounded-full font-semibold shadow-md hover:shadow-lg transition-all"
            >
              {siteContent.hero.cta}
            </motion.button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 flex justify-center mt-10 lg:mt-0"
          >
            <img 
              src={siteContent.hero.image} 
              alt="Mental Wellness Illustration" 
              className="w-full max-w-xl object-contain mix-blend-multiply"
            />
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;
