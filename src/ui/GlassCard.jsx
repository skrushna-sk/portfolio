import React from 'react';

const GlassCard = ({ children, className = '' }) => (
  <div className={`p-6 md:p-6 bg-yellow-100/10 dark:bg-black/10 hover:bg-yellow-300/10 dark:hover:bg-black/20 border border-yellow-300/40 dark:border-white/10 backdrop-blur-lg shadow-lg transition-all duration-500 ease-in-out font-light dark:font-extralight rounded-3xl ${className}`}>
    {children}
  </div>
);

export default GlassCard;
