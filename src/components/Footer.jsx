import React from 'react';
import Container from './Container';
import { siteContent } from '../data/siteContent';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-200 mt-10">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600">
            {siteContent.footerText}
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {siteContent.navLinks.map((link, idx) => (
              <a key={idx} href={link.href} className="text-sm text-gray-600 hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
