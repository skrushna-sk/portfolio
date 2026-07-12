import React from 'react';

const SocialLink = ({ href, label, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center space-x-2 text-gray-900/70 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 cursor-pointer"
    data-pointer
  >
    {icon}
    <span>{label}</span>
  </a>
);

export default SocialLink;
