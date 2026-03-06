
import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useData } from '../context/DataProvider';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer: React.FC = () => {
  const { settings, t } = useData();

  return (
    <footer className="bg-gray-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <Logo className="h-14" />
            <p className="text-gray-400 text-base leading-relaxed font-light">
              {t('footer_desc')}
            </p>
            <div className="flex space-x-5">
              <a href={settings.socialLinks.facebook} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-400 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"><Facebook size={20} /></a>
              <a href={settings.socialLinks.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-400 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"><Instagram size={20} /></a>
              <a href={settings.socialLinks.youtube} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-400 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-12">
            <h4 className="text-xl font-serif font-bold mb-8 text-brand-400">{t('quick_links')}</h4>
            <ul className="space-y-4 text-gray-400 text-base">
              <li><Link to="/" className="hover:text-brand-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav_home')}</Link></li>
              <li><Link to="/about" className="hover:text-brand-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav_about')}</Link></li>
              <li><Link to="/destinations" className="hover:text-brand-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('dest_hero_title')}</Link></li>
              <li><Link to="/reviews" className="hover:text-brand-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav_reviews')}</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400 transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> {t('nav_contact')}</Link></li>
            </ul>
          </div>

          {/* Top Destinations */}
          <div>
            <h4 className="text-xl font-serif font-bold mb-8 text-brand-400">{t('top_destinations')}</h4>
            <ul className="space-y-4 text-gray-400 text-base">
              <li className="hover:text-brand-400 cursor-pointer transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> Serengeti National Park</li>
              <li className="hover:text-brand-400 cursor-pointer transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> Ngorongoro Crater</li>
              <li className="hover:text-brand-400 cursor-pointer transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> Zanzibar Archipelago</li>
              <li className="hover:text-brand-400 cursor-pointer transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity"></span> Mount Kilimanjaro</li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-xl font-serif font-bold mb-8 text-brand-400">{t('contact_us')}</h4>
            <ul className="space-y-6 text-gray-400 text-base">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 text-brand-500 border border-white/10">
                  <MapPin size={20} />
                </div>
                <span className="leading-snug font-light">Travel Plaza, City Center,<br />Arusha, Tanzania</span>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 text-brand-500 border border-white/10">
                  <Phone size={20} />
                </div>
                <div className="flex flex-col gap-1 font-light">
                  <span className="hover:text-white transition-colors cursor-pointer">+255 744 355 769</span>
                  <span className="hover:text-white transition-colors cursor-pointer">0789 515 769</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 text-brand-500 border border-white/10">
                  <Mail size={20} />
                </div>
                <span className="font-light hover:text-white transition-colors cursor-pointer">{settings.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} Kasoko Travels. {t('rights_reserved')} Experience Authenticity.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
