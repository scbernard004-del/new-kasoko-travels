
import React, { useState } from 'react';
import { useData } from '../context/DataProvider';
import { Star, MapPin, Calendar, User, MessageSquare, Plus, X } from 'lucide-react';
import { getOptimizedUrl, generateSrcSet } from '../utils/image';

const Reviews: React.FC = () => {
  const { reviews, addReview, t } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    author: '',
    location: '',
    rating: 5,
    content: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addReview({
      id: Date.now().toString(),
      ...newReview,
      date: new Date().toISOString().split('T')[0],
      imageUrl: 'https://images.unsplash.com/photo-1517905215798-c6d6a1c1110c?auto=format&fit=crop&w=800&q=80'
    });
    setIsModalOpen(false);
    setNewReview({ author: '', location: '', rating: 5, content: '' });
  };

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <div className="bg-gray-900 py-20 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-40">
             <picture>
                <source srcSet={generateSrcSet('https://images.unsplash.com/photo-1517816428103-7dc26ec58372')} type="image/webp" />
                <img 
                    src={getOptimizedUrl('https://images.unsplash.com/photo-1517816428103-7dc26ec58372', 'jpg', 1920)}
                    alt="Reviews Background" 
                    className="w-full h-full object-cover dark:brightness-75"
                    loading="eager"
                    fetchPriority="high"
                    sizes="100vw"
                />
             </picture>
        </div>
        <div className="relative z-10 px-4">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{t('reviews_header')}</h1>
            <p className="text-gray-300 max-w-2xl mx-auto">{t('reviews_sub')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t('reviews_recent')}</h2>
            <p className="text-gray-500 dark:text-gray-400">{reviews.length} {t('reviews_verified')}</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-full font-bold transition flex items-center gap-2 shadow-lg"
          >
            <Plus size={20} /> {t('reviews_write')}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map(review => (
            <div key={review.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6">
               <div className="md:w-1/3 h-48 md:h-auto shrink-0 relative rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800">
                 <picture>
                    <source srcSet={generateSrcSet(review.imageUrl || '')} type="image/webp" />
                    <img 
                      src={getOptimizedUrl(review.imageUrl || '', 'jpg', 500)} 
                      alt="Trip Memory" 
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover dark:brightness-90" 
                    />
                 </picture>
                 <div className="absolute top-2 right-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-gray-800 dark:text-gray-200 shadow-sm">
                    <MapPin size={12} className="text-brand-600" /> {review.location}
                 </div>
               </div>
               <div className="flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-full text-gray-500 dark:text-gray-400">
                            <User size={16} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 dark:text-white text-sm">{review.author}</h3>
                            <p className="text-gray-400 text-xs flex items-center gap-1"><Calendar size={10}/> {review.date}</p>
                        </div>
                    </div>
                    <div className="flex text-brand-500">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "" : "text-gray-300 dark:text-gray-600"} />
                        ))}
                    </div>
                  </div>
                  
                  <div className="relative">
                    <MessageSquare size={24} className="text-brand-100 dark:text-brand-900 absolute -top-2 -left-2 transform -scale-x-100" />
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed italic relative z-10 pl-4">
                        "{review.content}"
                    </p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-lg p-8 shadow-2xl transform transition-all scale-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white">{t('reviews_share_story')}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('form_fname')}</label>
                <input required type="text" value={newReview.author} onChange={e => setNewReview({...newReview, author: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none dark:text-white" placeholder="e.g. John Doe"/>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('detail_location')}</label>
                    <input required type="text" value={newReview.location} onChange={e => setNewReview({...newReview, location: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none dark:text-white" placeholder="e.g. Serengeti"/>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">Rating</label>
                    <select value={newReview.rating} onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none dark:text-white">
                        <option value={5}>5 - Excellent</option>
                        <option value={4}>4 - Very Good</option>
                        <option value={3}>3 - Good</option>
                        <option value={2}>2 - Fair</option>
                        <option value={1}>1 - Poor</option>
                    </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">{t('form_msg')}</label>
                <textarea required rows={4} value={newReview.content} onChange={e => setNewReview({...newReview, content: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 focus:ring-2 focus:ring-brand-500 outline-none dark:text-white" placeholder="What did you love about the trip?"/>
              </div>

              <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-lg font-bold hover:bg-brand-700 transition shadow-lg mt-4">
                {t('btn_submit')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reviews;
