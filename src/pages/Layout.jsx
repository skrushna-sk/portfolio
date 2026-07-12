import React, { useEffect, useState, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../ui/Navbar';
import { Sun, Moon } from 'lucide-react';
import GlitterParticle from '../ui/GlitterParticle';

const Layout = ({ children }) => {
  const getSystemTheme = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return getSystemTheme();
  });

  // Listen for system theme changes
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e) => {
      if (!localStorage.getItem('theme')) {
        setDark(e.matches);
      }
    };
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);
  const [particles, setParticles] = useState([]);
  const particleId = useRef(0);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [dark]);

  // Glitter logic
  const handleParticleRest = (id) => {
    setParticles((prev) => prev.filter((p) => p.id !== id));
  };
  const addParticles = (x, y) => {
    for (let i = 0; i < 15; i++) {
      setParticles((prev) => [
        ...prev,
        {
          id: particleId.current++,
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
        },
      ]);
    }
  };

  return (
    <div
  className="min-h-screen flex flex-col font-roboto-mono bg-[#f8f5f0] text-gray-900 dark:bg-zinc-800 dark:text-white transition-colors duration-500 relative"
      onClick={e => addParticles(e.clientX, e.clientY)}
      style={{ overflow: 'hidden' }}
    >
      {/* Glitter particles (behind all content) */}
      <div className="pointer-events-none fixed inset-0 z-0" style={{ zIndex: 0 }}>
        {particles.map((p) => (
          <GlitterParticle key={p.id} id={p.id} x={p.x} y={p.y} onRest={() => handleParticleRest(p.id)} isDarkMode={dark} />
        ))}
      </div>
      <header className="fixed top-0 left-0 z-40 w-full pt-4 flex justify-center bg-transparent">
        {/* Desktop: Navbar and dark mode button inline; Mobile: dark mode button in top-right */}
        <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 relative">
          <Navbar />
          {/* Desktop dark mode button */}
          <button
            onClick={() => setDark((d) => !d)}
            className="hidden sm:flex p-2 sm:p-3 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-lg border border-gray-300 dark:border-transparent shadow-lg transition-all duration-300 hover:scale-110 items-center justify-center text-gray-900/70 dark:text-white/70 focus:outline-none"
            style={{ minWidth: 32, minHeight: 32 }}
            data-pointer
            aria-label="Toggle dark and light mode"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {/* Mobile dark mode button in top right */}
          <button
            onClick={() => setDark((d) => !d)}
            className="flex sm:hidden absolute -right-1 top-0 p-1 rounded-full bg-white/10 dark:bg-black/10 backdrop-blur-lg border border-gray-300 dark:border-transparent shadow-lg transition-all duration-300 items-center justify-center text-gray-900/70 dark:text-white/70 focus:outline-none"
            style={{ minWidth: 24, minHeight: 24 }}
            data-pointer
            aria-label="Toggle dark and light mode"
          >
            {dark ? <Sun size={12} /> : <Moon size={12} />}
          </button>
        </div>
      </header>
      <main className="container mx-auto lg:p-8 space-y-8 flex-grow flex flex-col pt-24">
        <div className="flex-grow overflow-y-hidden">
          <Outlet />
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
