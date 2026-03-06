
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataProvider';
import { MapPin, Calendar, CheckCircle, ArrowLeft, Share2, Heart, Clock, Users, Globe, ChevronLeft, ChevronRight, X, Maximize2, Zap } from 'lucide-react';
import { getOptimizedUrl, generateSrcSet, ImageEnhancements } from '../utils/image';
import * as L from 'leaflet';

const DestinationDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { destinations, t } = useData();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  
  const destination = destinations.find(d => d.id === id);

  // Hero profile: More dramatic, higher contrast for the big entrance
  const heroEnhancements: ImageEnhancements = {
    sharp: 15,
    con: 12,
    sat: 6
  };

  // Gallery profile: Refined for a natural, consistent look across thumbnails and detailed views
  const galleryEnhancements: ImageEnhancements = {
    sharp: 12, // Crisp but not over-sharpened
    con: 5,    // Natural contrast boost
    sat: 3,    // Subtle color vibrance
    autoEnhance: false // Keep it manual for natural consistency
  };

  useEffect(() => {
    if (destination?.coordinates && mapContainerRef.current && !mapInstanceRef.current) {
      const { lat, lng } = destination.coordinates;
      
      // Initialize Map
      const map = L.map(mapContainerRef.current, {
        center: [lat, lng],
        zoom: 12,
        scrollWheelZoom: true, // Enable zooming with mouse wheel
        dragging: true, // Panning is enabled by default
      });

      // Add Tile Layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      // Custom Icon
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `<div class="w-10 h-10 bg-brand-600 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-white"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
      });

      // Add Marker
      L.marker([lat, lng], { icon: customIcon })
        .addTo(map)
        .bindPopup(`<div class="font-bold font-serif text-brand-700 p-1">${destination.title}</div><div class="text-xs text-gray-500 p-1">${destination.location}</div>`, {
          closeButton: true, // Allow user to dismiss the popup
          offset: [0, -30]
        })
        .openPopup();

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [destination]);

  if (!destination) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 text-center">
            <h2 className="text-3xl font-serif font-bold mb-4 text-gray-800 dark:text-gray-100">{t('dest_not_found')}</h2>
            <Link to="/destinations" className="bg-brand-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg">{t('back_to_dest')}</Link>
        </div>
    )
  }

  const uniqueGalleryImages = destination.gallery && destination.gallery.length > 0 
    ? Array.from(new Set([destination.imageUrl, ...destination.gallery]))
    : [destination.imageUrl];

  const hasMultipleImages = uniqueGalleryImages.length > 1;

  const nextImage = () => setCurrentImageIndex((prev) => (prev === uniqueGalleryImages.length - 1 ? 0 : prev + 1));
  const prevImage = () => setCurrentImageIndex((prev) => (prev === 0 ? uniqueGalleryImages.length - 1 : prev - 1));

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen pb-24 transition-colors duration-300">
       {/* Hero Section Carousel */}
       <div className="relative h-[85vh] min-h-[600px] w-full bg-gray-900 group overflow-hidden">
          {/* Main Image Slides */}
          {uniqueGalleryImages.map((img, index) => (
            <div 
              key={index} 
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              <picture>
                <source srcSet={generateSrcSet(img, heroEnhancements)} type="image/webp" />
                <img 
                  src={getOptimizedUrl(img, 'jpg', 1920, heroEnhancements)} 
                  alt={`${destination.title} view ${index + 1}`} 
                  className={`w-full h-full object-cover dark:brightness-50 transition-transform duration-[10000ms] ease-out ${index === currentImageIndex ? 'scale-105' : 'scale-100'}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="sync"
                  sizes="100vw"
                />
              </picture>
            </div>
          ))}
          
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-20"></div>
          
          {/* Top Controls */}
          <div className="absolute top-8 left-8 right-8 z-30 flex justify-between items-center">
            <button 
              onClick={() => navigate(-1)} 
              className="bg-white/10 backdrop-blur-xl border border-white/20 text-white p-3 rounded-2xl hover:bg-white/20 transition-all flex items-center gap-2 group/btn shadow-2xl"
              aria-label="Go back"
            >
                <ArrowLeft size={20} className="group-hover/btn:-translate-x-1 transition-transform" />
                <span className="font-bold text-sm hidden sm:inline">Back</span>
            </button>
            <div className="flex gap-4">
               <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white p-3 rounded-2xl hover:bg-white/20 transition-all shadow-2xl" aria-label="Share">
                  <Share2 size={20} />
               </button>
               <button className="bg-white/10 backdrop-blur-xl border border-white/20 text-white p-3 rounded-2xl hover:bg-white/20 transition-all shadow-2xl" aria-label="Add to favorites">
                  <Heart size={20} />
               </button>
            </div>
          </div>

          {/* Navigation Arrows */}
          {hasMultipleImages && (
            <>
              <button 
                onClick={prevImage} 
                className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-white/10 backdrop-blur-md text-white p-4 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-all hover:bg-brand-600 hover:border-brand-600 hover:scale-110 -translate-x-4 group-hover:translate-x-0"
                aria-label="Previous image"
              >
                <ChevronLeft size={28} />
              </button>
              <button 
                onClick={nextImage} 
                className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-white/10 backdrop-blur-md text-white p-4 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-all hover:bg-brand-600 hover:border-brand-600 hover:scale-110 translate-x-4 group-hover:translate-x-0"
                aria-label="Next image"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          {/* Carousel Indicators (Dots) */}
          {hasMultipleImages && (
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
              {uniqueGalleryImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full shadow-lg ${
                    idx === currentImageIndex ? 'w-8 bg-brand-500' : 'w-2 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}

          {/* Hero Content Information */}
          <div className="absolute bottom-12 left-0 w-full px-4 sm:px-12 z-20">
             <div className="max-w-7xl mx-auto">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="bg-brand-600 text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg">
                      {destination.category}
                  </span>
                  {destination.price > 2000 && (
                    <span className="bg-white/10 backdrop-blur-md text-brand-400 px-4 py-1.5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        Luxury Selection
                    </span>
                  )}
                </div>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 drop-shadow-2xl leading-[0.9]">
                  {destination.title}
                </h1>
                <div className="flex flex-wrap items-center gap-8 text-gray-200 text-sm md:text-lg font-medium drop-shadow-lg">
                    <span className="flex items-center gap-2.5"><MapPin size={22} className="text-brand-500"/> {destination.location}</span>
                    <span className="flex items-center gap-2.5"><Calendar size={22} className="text-brand-500"/> {t('detail_best_time')} {destination.bestTime}</span>
                    <span className="flex items-center gap-2.5"><Users size={22} className="text-brand-500"/> {t('detail_max_people')}</span>
                </div>
             </div>
          </div>

          {/* Image Counter Badge */}
          <div className="absolute bottom-12 right-12 z-30 hidden lg:block">
            <button 
               onClick={() => setIsLightboxOpen(true)}
               className="bg-black/40 backdrop-blur-xl border border-white/10 text-white px-6 py-3 rounded-2xl flex items-center gap-3 hover:bg-black/60 transition-all group/expand"
            >
               <Maximize2 size={18} className="group-hover/expand:scale-125 transition-transform" />
               <span className="font-bold text-sm tracking-widest uppercase">
                  {currentImageIndex + 1} / {uniqueGalleryImages.length} Gallery
               </span>
            </button>
          </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-40 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
             <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl p-10 md:p-14 border border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-10">
                   <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">{t('detail_about')}</h2>
                   <div className="flex gap-4">
                     <button className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-all" aria-label="Quick favorite"><Heart size={24}/></button>
                     <button className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-gray-400 hover:text-brand-600 hover:bg-brand-50 transition-all" aria-label="Quick share"><Share2 size={24}/></button>
                   </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-xl font-light mb-12">
                    {destination.description}
                </p>
                
                {/* Secondary Gallery (Thumbnails) */}
                {hasMultipleImages && (
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Explore Perspectives</h3>
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                      {uniqueGalleryImages.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`relative w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden border-4 transition-all duration-300 ${
                            currentImageIndex === idx ? 'border-brand-600 scale-105 shadow-xl' : 'border-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                          <picture>
                              <source srcSet={generateSrcSet(img, galleryEnhancements)} type="image/webp" />
                              <img 
                                src={getOptimizedUrl(img, 'jpg', 300, galleryEnhancements)} 
                                alt={`Perspective ${idx + 1}`} 
                                className="w-full h-full object-cover" 
                                loading="lazy" 
                                decoding="async"
                                sizes="128px" 
                              />
                          </picture>
                          {currentImageIndex === idx && (
                             <div className="absolute inset-0 bg-brand-600/10 flex items-center justify-center">
                                <Maximize2 size={20} className="text-white drop-shadow-lg" />
                             </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
             </div>

             {/* Interactive Map Section */}
             {destination.coordinates && (
                <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl p-10 md:p-14 border border-gray-100 dark:border-gray-800 overflow-hidden">
                  <div className="flex items-center gap-3 mb-8">
                     <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center text-brand-600">
                        <MapPin size={24} />
                     </div>
                     <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">{t('detail_location')}</h2>
                  </div>
                  <div 
                    ref={mapContainerRef} 
                    className="h-96 w-full rounded-3xl shadow-inner bg-gray-100 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 z-0"
                  ></div>
                  <p className="mt-6 text-sm text-gray-500 italic flex items-center gap-2">
                    <Globe size={16} /> Exploring the heart of {destination.location}. Our maps are optimized for interactive adventure planning.
                  </p>
                </div>
             )}

             {/* Big Five Indicators / Highlights */}
             <div className="bg-gray-900 rounded-[2.5rem] p-10 md:p-14 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl"></div>
                <div className="flex items-center gap-3 mb-10 relative z-10">
                   <Zap size={24} className="text-brand-500 fill-current" />
                   <h2 className="text-3xl font-serif font-bold uppercase tracking-widest">{t('detail_activities')}</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                    {destination.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-center gap-5 p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition duration-300 group">
                            <div className="bg-brand-600/20 text-brand-500 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                                <CheckCircle size={24} />
                            </div>
                            <span className="font-bold text-lg tracking-wide">{activity}</span>
                        </div>
                    ))}
                </div>
             </div>
          </div>

          {/* Sidebar Booking */}
          <div className="lg:col-span-4 relative">
             <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-2xl p-8 sticky top-24 border border-gray-100 dark:border-gray-800">
                <div className="mb-10 text-center">
                    <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-3 font-bold">{t('starting_price')}</p>
                    <div className="flex items-baseline justify-center gap-2">
                        <span className="text-5xl font-black text-brand-600 dark:text-brand-400">${destination.price}</span>
                        <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{t('per_person')}</span>
                    </div>
                </div>

                <div className="space-y-6 mb-10">
                    <div className="flex justify-between items-center py-4 border-b border-gray-50 dark:border-gray-800">
                        <span className="text-gray-500 dark:text-gray-400 flex items-center gap-3 text-sm font-medium"><Clock size={18} className="text-brand-500"/> {t('detail_duration')}</span>
                        <span className="font-bold text-gray-900 dark:text-gray-100">{t('duration_days')}</span>
                    </div>
                    <div className="flex justify-between items-center py-4 border-b border-gray-50 dark:border-gray-800">
                        <span className="text-gray-500 dark:text-gray-400 flex items-center gap-3 text-sm font-medium"><Users size={18} className="text-brand-500"/> Group Size</span>
                        <span className="font-bold text-gray-900 dark:text-gray-100">6 Max</span>
                    </div>
                    <div className="flex justify-between items-center py-4">
                        <span className="text-gray-500 dark:text-gray-400 flex items-center gap-3 text-sm font-medium"><Globe size={18} className="text-brand-500"/> Language</span>
                        <span className="font-bold text-gray-900 dark:text-gray-100">ENG, SWH</span>
                    </div>
                </div>

                <Link to="/contact" className="block w-full bg-brand-600 text-white text-center py-5 rounded-[1.5rem] font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/20 mb-4 transform active:scale-95">
                    {t('detail_book')}
                </Link>
                <button className="block w-full bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-center py-4 rounded-[1.5rem] font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors uppercase text-[10px] tracking-[0.3em]">
                    {t('detail_download')}
                </button>
                
                <div className="mt-8 bg-brand-50 dark:bg-brand-900/10 p-5 rounded-2xl border border-brand-100 dark:border-brand-900/30">
                    <p className="flex items-center gap-2 mb-2 font-bold text-brand-800 dark:text-brand-400 text-sm"><CheckCircle size={16}/> {t('detail_free_cancel')}</p>
                    <p className="text-xs text-gray-500 leading-relaxed">{t('detail_cancel_policy')}</p>
                </div>
             </div>
          </div>
       </div>

        {/* Fullscreen Lightbox */}
        {isLightboxOpen && (
            <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-3xl transition-opacity animate-in fade-in duration-300" onClick={() => setIsLightboxOpen(false)}>
                <button className="absolute top-8 right-8 text-white hover:rotate-90 transition-transform p-3 bg-white/10 rounded-full backdrop-blur-md z-[102]" aria-label="Close lightbox"><X size={32} /></button>
                <div className="relative max-w-7xl w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                    <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 text-white p-6 bg-white/5 hover:bg-white/20 rounded-full transition-all z-[102] hidden sm:block"><ChevronLeft size={48} /></button>
                    <picture>
                        <source srcSet={generateSrcSet(uniqueGalleryImages[currentImageIndex], galleryEnhancements)} type="image/webp" />
                        <img 
                            src={getOptimizedUrl(uniqueGalleryImages[currentImageIndex], 'jpg', 2000, galleryEnhancements)}
                            alt="Gallery Detailed View" 
                            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl animate-in zoom-in duration-500"
                            decoding="async"
                            sizes="100vw"
                        />
                    </picture>
                    <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 text-white p-6 bg-white/5 hover:bg-white/20 rounded-full transition-all z-[102] hidden sm:block"><ChevronRight size={48} /></button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-white font-bold tracking-[0.3em] uppercase text-xs">
                        {currentImageIndex + 1} / {uniqueGalleryImages.length}
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};

export default DestinationDetail;
