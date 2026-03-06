
import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useData } from '../context/DataProvider';
import { getOptimizedUrl, generateSrcSet } from '../utils/image';

const Contact: React.FC = () => {
  const { settings, t } = useData();

  const contactItems = [
    {
      icon: Phone, 
      title: t('contact_phone'), 
      vals: ["+255 744 355 769", "0789 515 769"]
    },
    {
      icon: Mail, 
      title: t('contact_email'), 
      vals: [settings.contactEmail]
    },
    {
      icon: MapPin, 
      title: t('contact_office'), 
      vals: ["Travel Plaza, City Center", "Arusha, Tanzania"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">{t('contact_header')}</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">{t('contact_sub')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-800">
            <h2 className="text-2xl font-serif font-bold mb-8 text-gray-900 dark:text-white">{t('contact_send_msg')}</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t('form_fname')}</label>
                  <input type="text" className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white transition-all" placeholder="John" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t('form_lname')}</label>
                  <input type="text" className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white transition-all" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t('form_email')}</label>
                <input type="email" className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white transition-all" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t('form_subject')}</label>
                <select className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 transition-all appearance-none cursor-pointer">
                  <option>General Inquiry</option>
                  <option>Safari Booking</option>
                  <option>Custom Itinerary</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">{t('form_msg')}</label>
                <textarea rows={4} className="w-full p-4 border border-gray-100 dark:border-gray-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white transition-all" placeholder="Tell us about your dream trip..."></textarea>
              </div>
              <button type="button" className="w-full bg-brand-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/20 flex items-center justify-center gap-3 transform active:scale-95 group">
                {t('btn_send_msg')} <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-6">
              {contactItems.map((item, i) => (
                <div key={i} className="bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] shadow-xl flex items-start gap-6 border border-gray-50 dark:border-gray-800 hover:shadow-2xl transition-all duration-300">
                    <div className="bg-brand-50 dark:bg-brand-900/30 p-4 rounded-2xl text-brand-600 dark:text-brand-400 shrink-0">
                    <item.icon size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                      {item.vals.map((v, idx) => (
                        <p key={idx} className="text-gray-600 dark:text-gray-400 text-lg font-light leading-snug">
                          {v}
                        </p>
                      ))}
                    </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-200 dark:bg-gray-800 rounded-[2.5rem] overflow-hidden h-96 shadow-2xl relative group border border-gray-100 dark:border-gray-800">
               <picture>
                    <source srcSet={generateSrcSet('https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83')} type="image/webp" />
                    <img 
                      src={getOptimizedUrl('https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83', 'jpg', 1000)} 
                      alt="Map of Tanzania" 
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="w-full h-full object-cover grayscale opacity-60 dark:opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[2s]" 
                    />
               </picture>
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-8 py-4 rounded-2xl font-serif font-bold text-xl shadow-2xl text-gray-800 dark:text-gray-200 border border-white/20">
                    Arusha Headquarters
                 </div>
               </div>
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
