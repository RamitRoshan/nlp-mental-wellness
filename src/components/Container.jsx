import React from 'react';

const Container = ({ children, className = '' }) => {
  return (
    <div className={`w-full max-w-container mx-auto px-4 md:px-5 lg:px-6 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
