
import React from 'react';
import { BUSINESS_NAME, ADDRESS, PHONE, EMAIL, NAV_LINKS } from '../constants';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className="bg-stone-900 text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-white text-xl font-bold mb-4 uppercase">{BUSINESS_NAME}</h3>
          <p className="text-sm leading-relaxed mb-6">
            Providing warm hospitality and exceptional comfort in the heart of Devon. Your home away from home in Gauteng.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm hover:text-amber-400 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start">
              <span className="mr-3">📍</span>
              {ADDRESS}
            </li>
            <li className="flex items-center">
              <span className="mr-3">📞</span>
              {PHONE}
            </li>
            <li className="flex items-center">
              <span className="mr-3">✉️</span>
              {EMAIL}
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Newsletter</h4>
          <p className="text-sm mb-4">Subscribe for seasonal discounts and local updates.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-stone-800 border-none rounded-l px-4 py-2 text-sm w-full focus:ring-1 focus:ring-amber-500 text-white" 
            />
            <button className="bg-amber-700 hover:bg-amber-600 text-white px-4 py-2 rounded-r text-sm font-bold transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-stone-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved. Designed for local hospitality.</p>
      </div>
    </footer>
  );
};

export default Footer;
