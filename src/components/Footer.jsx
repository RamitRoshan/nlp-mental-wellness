import React from 'react';
import Container from './Container';
import { siteContent } from '../data/siteContent';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-200 mt-10">
      <Container>
        <div className="flex justify-center items-center">
          <p className="text-sm text-gray-600 text-center">
            {siteContent.footerText}
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
