import React from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ icon: Icon, title, description, buttonText, bgColor, delay }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -10 }}
      className={`${bgColor} rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all duration-300 h-full`}
    >
      <div className="text-4xl text-textDark mb-4 opacity-80">
        <Icon />
      </div>
      <h3 className="text-xl font-bold mb-3 text-textDark">{title}</h3>
      <p className="text-sm text-gray-700 mb-6 flex-grow leading-relaxed">{description}</p>
      <button className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-full w-[140px] shadow-sm hover:opacity-90 transition-opacity">
        {buttonText}
      </button>
    </motion.div>
  );
};

export default ServiceCard;
