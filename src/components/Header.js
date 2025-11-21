import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.09 2.16-.31 3.16-.67.84-.31 1.64-.71 2.38-1.19.74-.48 1.42-1.04 2.02-1.67C19.16 23.55 22 18.55 22 13V7l-10-5z"/>
              </svg>
            </div>
            <span className="text-xl font-bold text-gray-900">ВЕЛО ЦЕНТР</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#reviews" className="text-gray-700 hover:text-brand-green transition-colors">Відгуки</a>
            <a href="#services" className="text-gray-700 hover:text-brand-green transition-colors">Послуги</a>
            <a href="#pricing" className="text-gray-700 hover:text-brand-green transition-colors">Ціни</a>
            <a href="#contact" className="text-gray-700 hover:text-brand-green transition-colors">Контакти</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="btn-primary">
              ЗАБРОНЮВАТИ
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-brand-green"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#reviews" className="text-gray-700 hover:text-brand-green transition-colors">Відгуки</a>
              <a href="#services" className="text-gray-700 hover:text-brand-green transition-colors">Послуги</a>
              <a href="#pricing" className="text-gray-700 hover:text-brand-green transition-colors">Ціни</a>
              <a href="#contact" className="text-gray-700 hover:text-brand-green transition-colors">Контакти</a>
              <button className="btn-primary w-full mt-4">
                ЗАБРОНЮВАТИ
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;