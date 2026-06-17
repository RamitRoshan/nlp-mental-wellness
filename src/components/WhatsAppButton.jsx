import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { siteContent } from '../data/siteContent';

const WhatsAppButton = () => {
  return (
    <a 
      href={siteContent.whatsappLink} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group flex items-center justify-center w-14 h-14 bg-green-500 rounded-full text-white shadow-lg hover:bg-green-600 transition-colors animate-pulse hover:animate-none"
      title="Click to Chat"
    >
      <FaWhatsapp className="text-3xl" />
      <span className="absolute right-full mr-4 bg-gray-800 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Click to Chat
      </span>
    </a>
  );
};

export default WhatsAppButton;
