
import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataProvider';
import { Link } from 'react-router-dom';
import { Search, ChevronRight, ChevronLeft, Star, ShieldCheck, Heart, Users, Map, ArrowRight, Calendar, MapPin, Send } from 'lucide-react';
import { getOptimizedUrl, generateSrcSet } from '../utils/image';

const Home: React.FC = () => {
  const { destinations, t } = useData();
  const popularDestinations = destinations.filter(d => d.id === '1' || d.id === '2' || d.id === '4').slice(0, 3);

  const heroSlides = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801',
      title: t('hero_title_1'),
      subtitle: t('hero_subtitle_1')
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7',
      title: t('hero_title_3'),
      subtitle: t('hero_subtitle_3')
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1519066629447-267fffa62d4b',
      title: t('hero_title_2'),
      subtitle: t('hero_subtitle_2')
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-gray-900">
        {heroSlides.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            <picture>
              <source srcSet={generateSrcSet(slide.url)} type="image/webp" />
              <img 
                src={getOptimizedUrl(slide.url, 'jpg', 1920)}
                alt={slide.title}
                className={`w-full h-full object-cover dark:brightness-75 transition-transform duration-[8000ms] ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding={index === 0 ? "sync" : "async"}
                sizes="100vw"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/60"></div>
          </div>
        ))}

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <span className="inline-block px-4 py-1.5 bg-brand-600/20 backdrop-blur-md border border-brand-500/30 text-brand-400 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-6 animate-pulse">
            Welcome to Kasoko Travels
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 drop-shadow-2xl leading-tight">
            {heroSlides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto font-light drop-shadow-lg leading-relaxed">
            {heroSlides[currentSlide].subtitle}
          </p>
          
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-lg p-2 md:p-4 rounded-2xl shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-2 border border-white/20">
            <div className="flex-1 p-4 text-left group">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1 tracking-widest">{t('hero_search_dest')}</label>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-brand-600" />
                <input type="text" placeholder={t('hero_search_placeholder')} className="w-full outline-none text-gray-800 dark:text-gray-100 font-bold bg-transparent text-lg placeholder-gray-300"/>
              </div>
            </div>
            <div className="flex-1 p-4 text-left border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-700">
              <label className="block text-[10px] font-bold text-gray-700 dark:text-gray-300 mb-1 tracking-widest uppercase text-[10px] font-bold opacity-60">
                {t('hero_search_type')}
              </label>
              <div className="flex items-center gap-2">
                <Map size={18} className="text-brand-600" />
                <select className="w-full outline-none text-gray-800 dark:text-gray-100 font-bold bg-transparent cursor-pointer text-lg appearance-none">
                  <option>{t('hero_option_all')}</option>
                  <option>Serengeti Safaris</option>
                  <option>Zanzibar Getaways</option>
                  <option>Kilimanjaro Treks</option>
                </select>
              </div>
            </div>
            <button className="bg-brand-600 hover:bg-brand-700 text-white px-10 py-5 rounded-xl font-bold transition-all flex items-center justify-center gap-3 shadow-xl transform hover:scale-[1.02] active:scale-95 group">
              <Search size={22} className="group-hover:rotate-12 transition-transform" />
              <span className="text-lg">{t('hero_search_btn')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Karibu Section */}
      <section className="py-24 bg-white dark:bg-gray-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-100 dark:bg-brand-900/20 rounded-full blur-3xl opacity-60"></div>
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <picture>
                  <source srcSet={generateSrcSet('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e')} type="image/webp" />
                  <img 
                    src={getOptimizedUrl('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e', 'jpg', 1000)}
                    alt="Authentic Safari"
                    className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </picture>
              </div>
              <div className="absolute -bottom-8 -right-8 bg-brand-600 text-white p-8 rounded-3xl shadow-2xl z-20 hidden md:block max-w-[200px] text-center">
                 <span className="block text-4xl font-bold mb-1">15+</span>
                 <span className="text-sm font-medium leading-tight">Years of Crafting Unforgettable Safaris</span>
              </div>
            </div>
            <div>
              <span className="text-brand-600 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Karibu Kasoko</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-8 leading-tight">Authentically Tanzanian, Globally Recognized</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-10 leading-relaxed">
                At Kasoko Travels, we don't just organize trips; we create soulful connections with Africa. From the rhythmic movement of the Great Migration to the silent majesty of Kilimanjaro, our local expertise ensures you witness the heart of our nation.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-xl flex items-center justify-center text-brand-600"><Users size={24}/></div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Expert Guides</h4>
                    <p className="text-sm text-gray-500">Born and raised in the wild.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-xl flex items-center justify-center text-brand-600"><Heart size={24}/></div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">Eco-Focused</h4>
                    <p className="text-sm text-gray-500">Protecting our heritage.</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="inline-flex items-center gap-3 bg-gray-900 dark:bg-brand-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg group">
                Discover Our Story <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Adventures */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900/50 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="max-w-2xl">
              <span className="text-brand-600 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">{t('section_top_dest')}</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white leading-tight">{t('section_pop_adv')}</h2>
            </div>
            <Link to="/destinations" className="inline-flex items-center gap-2 text-brand-600 dark:text-brand-400 font-bold hover:gap-4 transition-all">
              {t('view_all')} <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {popularDestinations.map(dest => (
               <div key={dest.id} className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 dark:border-gray-700 flex flex-col h-full">
                  <div className="relative h-72 overflow-hidden bg-gray-200">
                    <picture>
                        <source srcSet={generateSrcSet(dest.imageUrl)} type="image/webp" />
                        <img 
                          src={getOptimizedUrl(dest.imageUrl, 'jpg', 800)} 
                          alt={dest.title} 
                          loading="lazy"
                          decoding="async"
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 saturate-[1.1] dark:brightness-90" 
                        />
                    </picture>
                    <div className="absolute top-5 right-5 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold text-gray-800 dark:text-gray-200 shadow-md uppercase tracking-wider">
                      {dest.category}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-600 transition-colors">
                      <Link to={`/destinations/${dest.id}`}>{dest.title}</Link>
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                      <span className="flex items-center gap-1.5"><MapPin size={14} className="text-brand-500"/> {dest.location}</span>
                      <span className="flex items-center gap-1.5"><Calendar size={14} className="text-brand-500"/> {dest.bestTime}</span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-8 line-clamp-2 leading-relaxed flex-grow">{dest.description}</p>
                    <div className="flex items-center justify-between pt-6 border-t border-gray-50 dark:border-gray-700 mt-auto">
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block mb-0.5">{t('from')}</span>
                        <span className="text-2xl font-black text-brand-600 dark:text-brand-400">${dest.price}</span>
                      </div>
                      <Link to={`/destinations/${dest.id}`} className="bg-gray-900 dark:bg-gray-700 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-600 dark:hover:bg-brand-600 transition-colors shadow-lg">
                        {t('btn_details')}
                      </Link>
                    </div>
                  </div>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-brand-600 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
         </div>
         <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-white">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 italic">Stay in the Wild Loop</h2>
            <p className="text-brand-100 text-lg mb-10 max-w-2xl mx-auto">Subscribe to our newsletter for exclusive travel tips, Great Migration updates, and special early-bird offers.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
               <input type="email" placeholder="Your Email Address" className="flex-1 px-6 py-4 rounded-xl text-gray-900 outline-none focus:ring-4 focus:ring-brand-400/50 transition-all font-medium" />
               <button className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-2xl active:scale-95">
                  Subscribe <Send size={18} />
               </button>
            </div>
            <p className="mt-6 text-brand-200 text-xs">Join over 10,000+ happy travelers in our community.</p>
         </div>
      </section>
    </div>
  );
};

export default Home;
