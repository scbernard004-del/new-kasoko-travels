
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataProvider';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, ArrowRight, Search, Filter } from 'lucide-react';
import { getOptimizedUrl, generateSrcSet } from '../utils/image';

const Destinations: React.FC = () => {
  const { destinations, t } = useData();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const categories = ['All', 'National Parks', 'Beaches', 'Mountains', 'Cities'];

  const filteredDestinations = useMemo(() => {
    return destinations.filter(d => {
      const matchesCategory = filter === 'All' || d.category === filter;
      const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           d.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [destinations, filter, searchQuery]);

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen pb-24 transition-colors duration-300">
      
      {/* Destinations Hero */}
      <div className="relative h-[45vh] min-h-[400px] w-full flex items-center justify-center mb-16 overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
           <picture>
                <source srcSet={generateSrcSet('https://images.unsplash.com/photo-1456926631375-92c8ce872def')} type="image/webp" />
                <img 
                    src={getOptimizedUrl('https://images.unsplash.com/photo-1456926631375-92c8ce872def', 'jpg', 1920)}
                    alt="Explore Tanzania" 
                    className="w-full h-full object-cover saturate-[1.1] contrast-[1.05] dark:brightness-50"
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    sizes="100vw"
                />
           </picture>
           <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-2xl">{t('dest_hero_title')}</h1>
          <p className="text-gray-100 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">{t('dest_hero_desc')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-16 items-center justify-between bg-gray-50 dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm sticky top-24 z-30 backdrop-blur-md">
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30' 
                    : 'bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-brand-50 dark:hover:bg-gray-700'
                }`}
              >
                {cat === 'All' ? t('filter_all') : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search Serengeti, Zanzibar..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-4 focus:ring-brand-500/20 focus:border-brand-600 outline-none transition-all font-medium text-gray-800 dark:text-gray-100"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredDestinations.map(dest => (
            <div key={dest.id} className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col h-full border border-gray-100 dark:border-gray-800">
              <Link to={`/destinations/${dest.id}`} className="relative h-72 overflow-hidden block bg-gray-200 dark:bg-gray-800">
                <picture>
                    <source srcSet={generateSrcSet(dest.imageUrl)} type="image/webp" />
                    <img 
                      src={getOptimizedUrl(dest.imageUrl, 'jpg', 800)} 
                      alt={dest.title} 
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms] saturate-[1.1] dark:brightness-90" 
                    />
                </picture>
                <div className="absolute top-5 left-5 bg-brand-600 text-white px-3 py-1 rounded-lg text-[10px] font-bold tracking-widest uppercase shadow-lg">
                  {dest.category}
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white text-2xl font-serif font-bold group-hover:text-brand-300 transition-colors mb-1">{dest.title}</h3>
                  <p className="text-gray-200 text-sm flex items-center gap-1.5"><MapPin size={14} className="text-brand-400"/> {dest.location}</p>
                </div>
              </Link>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-6">
                  <span className="flex items-center gap-2"><Calendar size={16} className="text-brand-500"/> {dest.bestTime}</span>
                  <span className="flex items-center gap-2"><Clock size={16} className="text-brand-500"/> {t('duration_days')}</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-8 line-clamp-3 leading-relaxed flex-grow">{dest.description}</p>
                
                <div className="flex items-center justify-between border-t border-gray-50 dark:border-gray-800 pt-6 mt-auto">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">{t('starting_price')}</p>
                    <p className="text-2xl font-black text-brand-600 dark:text-brand-400">${dest.price}</p>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/destinations/${dest.id}`} className="px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        {t('btn_details')}
                    </Link>
                    <Link to="/contact" className="bg-brand-600 text-white px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-brand-700 transition-all flex items-center gap-2 shadow-lg hover:shadow-brand-500/30">
                        {t('btn_book')} <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-32 bg-gray-50 dark:bg-gray-900 rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 mt-12">
            <Search size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-xl font-serif">{t('no_dest_found')}</p>
            <button onClick={() => {setFilter('All'); setSearchQuery('');}} className="mt-4 text-brand-600 font-bold hover:underline">Clear all filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
