
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataProvider';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useData();
  const location = useLocation();

  const navLinks = [
    { name: t('nav_home'), path: '/' },
    { name: t('nav_destinations'), path: '/destinations' },
    { name: t('nav_about'), path: '/about' },
    { name: t('nav_reviews'), path: '/reviews' },
    { name: t('nav_contact'), path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'sw' : 'en');
  };

  // Track scroll position to update navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border-b border-gray-100 dark:border-gray-800 py-0' 
          : 'bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm shadow-none border-b border-transparent py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Link to="/" className="flex items-center" onClick={() => setIsOpen(false)}>
              <Logo className="h-10 md:h-12" />
            </Link>
          </div>

          {/* Desktop Menu (Visible on Large Screens) */}
          <div className="hidden lg:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path) 
                    ? 'text-brand-600 dark:text-brand-400 font-bold' 
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-500 dark:hover:text-brand-400'
                } transition-colors duration-200 font-medium text-base flex items-center gap-1 relative group`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-500 transition-all duration-300 ${isActive(link.path) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition font-bold text-sm border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 ml-4"
              title="Switch Language"
            >
              <Globe size={16} />
              {language === 'en' ? 'EN' : 'SW'}
            </button>

            {/* Desktop Book Now Button */}
            <Link to="/contact" className="ml-4 bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-full font-bold transition shadow-md text-sm flex items-center gap-2 hover:shadow-lg transform active:scale-95 dark:bg-brand-600 dark:hover:bg-brand-500">
              {t('btn_book')}
            </Link>
          </div>

          {/* Mobile Menu Controls (Visible on Tablet/Mobile) */}
          <div className="lg:hidden flex items-center gap-2 sm:gap-4">
            <button 
                onClick={toggleLanguage}
                className="hidden sm:flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-brand-600 transition font-bold text-sm bg-gray-50 dark:bg-gray-800 px-2 py-1 rounded border border-gray-200 dark:border-gray-700"
              >
                <Globe size={18} />
                {language === 'en' ? 'EN' : 'SW'}
            </button>
            
            {/* Mobile Persistent Book Now Button */}
            <Link 
              to="/contact" 
              className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full font-bold text-xs transition shadow-md active:scale-95 whitespace-nowrap"
            >
              {t('btn_book')}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white focus:outline-none p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full left-0 shadow-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-top-4 duration-300">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-lg text-lg font-medium transition flex justify-between items-center ${
                    isActive(link.path) 
                    ? 'bg-brand-50 dark:bg-gray-800 text-brand-700 dark:text-brand-400' 
                    : 'text-gray-700 dark:text-gray-300 hover:text-brand-600 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <span className="flex items-center gap-2">
                    {link.name}
                </span>
                {isActive(link.path) && <div className="w-2 h-2 rounded-full bg-brand-500"></div>}
              </Link>
            ))}
            
            <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                <Link 
                    to="/contact" 
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 bg-brand-600 text-white px-4 py-3.5 rounded-xl font-bold text-lg hover:bg-brand-700 transition shadow-md active:scale-[0.98]"
                >
                    {t('btn_book')} <ArrowRight size={20} />
                </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
