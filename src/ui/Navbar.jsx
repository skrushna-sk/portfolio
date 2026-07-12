import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const pages = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/utilities', label: 'Utilities' },
  { path: '/blog', label: 'Blog' },
];

const Navbar = () => {
  const location = useLocation();
  return (
  <nav className="flex items-center justify-center p-2 sm:p-4 md:p-6 lg:px-12 space-x-2 sm:space-x-3 md:space-x-4 bg-white/10 dark:bg-black/10 backdrop-blur-lg rounded-full border border-gray-300 dark:border-transparent shadow-lg max-w-full sm:max-w-xl md:max-w-2xl mx-auto">
      {pages.map((page) => (
        <Link
          key={page.path}
          to={page.path}
          className={`font-roboto-mono font-normal px-3 sm:px-4 py-2 rounded-full transition-colors duration-300 cursor-pointer text-sm sm:text-base ${
            location.pathname === page.path
              ? 'bg-gray-200 text-gray-900 dark:bg-black/20 dark:text-white'
              : 'hover:bg-white/10 dark:hover:bg-black/10 text-gray-900/70 dark:text-white/70'
          }`}
          data-pointer
        >
          {page.label}
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;
