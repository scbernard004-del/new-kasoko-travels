
import React from 'react';
import { useData } from '../context/DataProvider';
import { User, Calendar, Tag } from 'lucide-react';
import { getOptimizedUrl, generateSrcSet } from '../utils/image';

const Blog: React.FC = () => {
  const { blogPosts } = useData();

  return (
    <div className="bg-white dark:bg-gray-950 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">Travel Journal</h1>
          <p className="text-gray-600 dark:text-gray-400">Stories, tips, and guides from the heart of Africa.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {blogPosts.map(post => (
              <article key={post.id} className="flex flex-col md:flex-row gap-8 border-b border-gray-100 dark:border-gray-800 pb-12 last:border-0">
                <div className="md:w-1/2 h-64 rounded-xl overflow-hidden bg-gray-200 dark:bg-gray-800">
                   <picture>
                      <source srcSet={generateSrcSet(post.imageUrl)} type="image/webp" />
                      <img 
                        src={getOptimizedUrl(post.imageUrl, 'jpg', 800)} 
                        alt={post.title} 
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="w-full h-full object-cover hover:scale-105 transition duration-500 dark:brightness-90"
                      />
                   </picture>
                </div>
                <div className="md:w-1/2 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <span className="flex items-center gap-1"><Calendar size={12}/> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={12}/> {post.author}</span>
                  </div>
                  <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-3 hover:text-brand-600 dark:hover:text-brand-400 cursor-pointer transition">{post.title}</h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex gap-2 mb-4">
                    {post.tags.map(tag => (
                       <span key={tag} className="text-xs bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 px-2 py-1 rounded">{tag}</span>
                    ))}
                  </div>
                  <button className="text-brand-600 dark:text-brand-400 font-bold text-sm uppercase tracking-wide self-start hover:text-brand-800 dark:hover:text-brand-300">Read More</button>
                </div>
              </article>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Search</h3>
              <div className="flex">
                <input type="text" placeholder="Search articles..." className="w-full p-2 border border-gray-300 dark:border-gray-700 rounded-l-lg focus:outline-none focus:border-brand-500 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200"/>
                <button className="bg-brand-600 text-white px-4 rounded-r-lg">Go</button>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Categories</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li className="flex justify-between cursor-pointer hover:text-brand-600 dark:hover:text-brand-400"><span>Safari Guides</span> <span>(12)</span></li>
                <li className="flex justify-between cursor-pointer hover:text-brand-600 dark:hover:text-brand-400"><span>Travel Tips</span> <span>(5)</span></li>
                <li className="flex justify-between cursor-pointer hover:text-brand-600 dark:hover:text-brand-400"><span>Culture</span> <span>(8)</span></li>
                <li className="flex justify-between cursor-pointer hover:text-brand-600 dark:hover:text-brand-400"><span>Photography</span> <span>(3)</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
