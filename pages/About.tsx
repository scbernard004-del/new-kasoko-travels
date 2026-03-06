
import React, { useState } from 'react';
import { useData } from '../context/DataProvider';
import { getOptimizedUrl, generateSrcSet } from '../utils/image';

const About: React.FC = () => {
  const { team, t } = useData();

  return (
    <div className="bg-white dark:bg-gray-950 transition-colors duration-300">
      {/* Header */}
      <div className="bg-gray-900 py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('about_header')}</h1>
        <p className="text-gray-400 max-w-2xl mx-auto px-4">{t('about_sub')}</p>
      </div>

      {/* Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <picture>
                <source srcSet={generateSrcSet('https://images.unsplash.com/photo-1516426122078-c23e76319801')} type="image/webp" />
                <img 
                  src={getOptimizedUrl('https://images.unsplash.com/photo-1516426122078-c23e76319801', 'jpg', 800)}
                  alt="Safari Mission" 
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded-lg shadow-2xl transform -rotate-2 w-full hover:rotate-0 transition duration-500 dark:brightness-90" 
                />
            </picture>
          </div>
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-6">{t('about_mission')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {t('about_mission_text1')}
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {t('about_mission_text2')}
            </p>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-lg">
                <span className="block text-3xl font-bold text-brand-600 dark:text-brand-500">10+</span>
                <span className="text-gray-600 dark:text-gray-400 text-sm">{t('about_years_exp')}</span>
              </div>
              <div className="bg-brand-50 dark:bg-brand-900/20 p-4 rounded-lg">
                <span className="block text-3xl font-bold text-brand-600 dark:text-brand-500">5k+</span>
                <span className="text-gray-600 dark:text-gray-400 text-sm">{t('about_happy_travelers')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="bg-gray-50 dark:bg-gray-900 py-20 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">{t('about_meet_team')}</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">{t('about_team_sub')}</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center">
            {team.map(member => (
              <div key={member.id} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md text-center pb-6 border border-gray-100 dark:border-gray-700">
                <picture>
                    <source srcSet={generateSrcSet(member.imageUrl)} type="image/webp" />
                    <img 
                      src={getOptimizedUrl(member.imageUrl, 'jpg', 400)} 
                      alt={member.name} 
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="w-full h-64 object-cover mb-4 dark:brightness-90 bg-gray-200 dark:bg-gray-700" 
                    />
                </picture>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
                <p className="text-brand-600 dark:text-brand-400 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
