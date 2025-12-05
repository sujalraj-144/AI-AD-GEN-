import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Generator', path: '/generator' },
    { name: 'Audience', path: '/audience' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card-strong px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lavender via-baby-pink to-sky-blue flex items-center justify-center shadow-glow animate-pulse-slow">
            <span className="text-white font-bold text-xl">Ag</span>
          </div>
          <span className="font-display font-bold text-2xl gradient-text tracking-tight">AdGen</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-all duration-300 relative py-2 ${
                location.pathname === link.path
                  ? 'text-primary font-bold'
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {link.name}
              {location.pathname === link.path && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-lavender to-sky-blue rounded-full" />
              )}
            </Link>
          ))}
          <Link to="/generator">
            <button className="px-6 py-2 bg-gradient-to-r from-lavender to-baby-pink text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Create Ad
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
            className="md:hidden text-gray-600 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
        >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
            </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass-card-strong border-t border-white/50 p-4 flex flex-col gap-4 animate-slide-up">
            {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium p-2 rounded-lg ${
                location.pathname === link.path
                  ? 'bg-white/50 text-primary'
                  : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;