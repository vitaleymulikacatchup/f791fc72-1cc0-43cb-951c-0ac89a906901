import React from 'react';
import { Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.09 2.16-.31 3.16-.67.84-.31 1.64-.71 2.38-1.19.74-.48 1.42-1.04 2.02-1.67C19.16 23.55 22 18.55 22 13V7l-10-5z"/>
                </svg>
              </div>
              <span className="text-xl font-bold">ВЕЛО ЦЕНТР</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Ваш надійний партнер у світі велосипедного спорту та активного відпочинку в Запоріжжі.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Послуги</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Прокат велосипедів</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ремонт та обслуговування</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Екскурсії</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Навчання</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Контакти</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>м. Запоріжжя</li>
              <li>вул. Соборний проспект, 123</li>
              <li>+38 (061) 123-45-67</li>
              <li>info@velocentr.zp.ua</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Вело Центр Запоріжжя. Всі права захищені.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Поділитися з нами!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;