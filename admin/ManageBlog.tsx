
import React, { useState } from 'react';
import { useData } from '../context/DataProvider';
import { BlogPost } from '../types';
import { Plus, Trash2, Edit2, X, Wand2, Sparkles } from 'lucide-react';
import { generateMarketingContent } from '../services/geminiService';
import { getOptimizedUrl } from '../utils/image';

const ManageBlog: React.FC = () => {
  const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const initialFormState: BlogPost = {
    id: '',
    title: '',
    excerpt: '',
    content: '',
    author: 'Admin',
    date: new Date().toISOString().split('T')[0],
    imageUrl: '',
    tags: []
  };

  const [formData, setFormData] = useState<BlogPost>(initialFormState);
  const [tagInput, setTagInput] = useState('');

  const handleEdit = (post: BlogPost) => {
    setFormData(post);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setFormData({ ...initialFormState, id: Date.now().toString(), imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80' });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const exists = blogPosts.find(p => p.id === formData.id);
    if (exists) {
      updateBlogPost(formData);
    } else {
      addBlogPost(formData);
    }
    setIsModalOpen(false);
  };

  const generateAIContent = async () => {
    if (!formData.title) {
      alert("Enter a title first for context.");
      return;
    }
    setIsGenerating(true);
    const content = await generateMarketingContent(formData.title, 'blog');
    setFormData(prev => ({ 
      ...prev, 
      content: content,
      excerpt: content.substring(0, 100) + "..."
    }));
    setIsGenerating(false);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Manage Blog Posts</h1>
        <button onClick={handleAdd} className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition">
          <Plus size={18} /> New Post
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {blogPosts.map(post => (
          <div key={post.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-start">
            <div className="w-24 h-24 shrink-0">
                <picture>
                    <source srcSet={getOptimizedUrl(post.imageUrl, 'webp', 150)} type="image/webp" />
                    <img 
                      src={getOptimizedUrl(post.imageUrl, 'jpg', 150)}
                      alt="Blog thumbnail" 
                      loading="lazy"
                      decoding="async"
                      sizes="96px"
                      className="w-full h-full rounded-lg object-cover bg-gray-200"
                    />
                </picture>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg text-gray-900">{post.title}</h3>
              <p className="text-xs text-gray-500 mb-2">By {post.author} on {post.date}</p>
              <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
              <div className="flex gap-2 mt-3">
                {post.tags.map(t => <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{t}</span>)}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(post)} className="p-2 hover:bg-blue-50 text-blue-600 rounded"><Edit2 size={18}/></button>
              <button onClick={() => deleteBlogPost(post.id)} className="p-2 hover:bg-red-50 text-red-600 rounded"><Trash2 size={18}/></button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Blog Post Editor</h2>
              <button onClick={() => setIsModalOpen(false)}><X size={24} className="text-gray-400 hover:text-gray-600"/></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Post Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border p-2 rounded" placeholder="e.g. Top 5 Secret Spots"/>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-gray-700">Content</label>
                  <button type="button" onClick={generateAIContent} disabled={isGenerating} className="text-xs flex items-center gap-1 bg-purple-100 text-purple-700 px-2 py-1 rounded hover:bg-purple-200 transition">
                    <Sparkles size={12} />
                    {isGenerating ? "Writing..." : "Auto-Generate with AI"}
                  </button>
                </div>
                <textarea required rows={8} value={formData.content} onChange={e => setFormData({...formData, content: e.target.value})} className="w-full border p-2 rounded font-sans text-sm leading-relaxed"/>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Excerpt (Summary)</label>
                <textarea rows={2} value={formData.excerpt} onChange={e => setFormData({...formData, excerpt: e.target.value})} className="w-full border p-2 rounded"/>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Author</label>
                  <input type="text" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} className="w-full border p-2 rounded"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border p-2 rounded"/>
                </div>
              </div>
              
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                  <div className="flex gap-2 mb-2">
                    <input type="text" value={tagInput} onChange={e => setTagInput(e.target.value)} className="flex-1 border p-2 rounded" placeholder="e.g. Safari"/>
                    <button type="button" onClick={() => { if(tagInput) { setFormData(p => ({...p, tags: [...p.tags, tagInput]})); setTagInput('') } }} className="bg-gray-900 text-white px-3 rounded">Add</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((t, i) => (
                      <span key={i} className="bg-gray-100 text-xs px-2 py-1 rounded flex items-center gap-1">{t} <X size={10} className="cursor-pointer" onClick={() => setFormData(p => ({...p, tags: p.tags.filter((_, idx) => idx !== i)}))}/></span>
                    ))}
                  </div>
              </div>

              <div className="pt-4 border-t mt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand-600 text-white rounded hover:bg-brand-700 font-bold">Publish Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBlog;
