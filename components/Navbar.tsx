
import React, { useState } from 'react';
import { BUSINESS_NAME, NAV_LINKS } from '../constants';

interface NavbarProps {
  onNavigate: (path: string) => void;
  currentPath: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPath }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a 
              href="#/" 
              onClick={(e) => handleLinkClick(e, '#/')}
              className="flex-shrink-0 flex items-center group"
            >
              <span className="text-2xl font-bold tracking-tighter text-amber-900 group-hover:text-amber-700 transition-colors uppercase">
                {BUSINESS_NAME}
              </span>
            </a>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-sm font-medium transition-colors ${currentPath === link.href ? 'text-amber-900 border-b-2 border-amber-900 pb-1' : 'text-stone-600 hover:text-amber-900'}`}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={(e) => handleLinkClick(e as any, '#/rooms')}
              className="bg-amber-900 text-white px-6 py-2 rounded-full font-semibold hover:bg-amber-800 transition-all shadow-md active:scale-95"
            >
              Book Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-stone-400 hover:text-stone-500 hover:bg-stone-100 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="block px-3 py-2 rounded-md text-base font-medium text-stone-600 hover:text-amber-900 hover:bg-stone-50"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={(e) => handleLinkClick(e as any, '#/rooms')}
              className="block w-full text-center mt-4 bg-amber-900 text-white px-6 py-3 rounded-md font-bold active:scale-95"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
