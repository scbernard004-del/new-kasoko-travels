
import React, { useState } from 'react';
import { useData } from '../context/DataProvider';
import { Destination } from '../types';
import { Plus, Trash2, Edit2, X, Wand2 } from 'lucide-react';
import { generateMarketingContent } from '../services/geminiService';
import { getOptimizedUrl } from '../utils/image';

const ManageDestinations: React.FC = () => {
  const { destinations, addDestination, deleteDestination, updateDestination } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const initialFormState: Destination = {
    id: '',
    title: '',
    category: 'National Parks',
    description: '',
    imageUrl: '',
    price: 0,
    location: '',
    bestTime: '',
    activities: [],
    gallery: []
  };

  const [formData, setFormData] = useState<Destination>(initialFormState);
  const [activityInput, setActivityInput] = useState('');

  const handleEdit = (dest: Destination) => {
    setFormData(dest);
    setIsModalOpen(true);
  };

  const handleAdd = () => {
    setFormData({ ...initialFormState, id: Date.now().toString(), imageUrl: 'https://images.unsplash.com/photo-1550757750-4ce18716c08a?auto=format&fit=crop&w=800&q=80' });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const exists = destinations.find(d => d.id === formData.id);
    if (exists) {
      updateDestination(formData);
    } else {
      addDestination(formData);
    }
    setIsModalOpen(false);
  };

  const handleGenerateDescription = async () => {
    if (!formData.title) {
      alert("Please enter a Title first.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateMarketingContent(formData.title, 'description');
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const addActivity = () => {
    if (activityInput) {
      setFormData(prev => ({ ...prev, activities: [...prev.activities, activityInput] }));
      setActivityInput('');
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Manage Destinations</h1>
        <button onClick={handleAdd} className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition">
          <Plus size={18} /> Add Destination
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {destinations.map(dest => (
              <tr key={dest.id} className="hover:bg-gray-50">
                <td className="p-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100">
                    <picture>
                        <source srcSet={getOptimizedUrl(dest.imageUrl, 'webp', 100)} type="image/webp" />
                        <img 
                            src={getOptimizedUrl(dest.imageUrl, 'jpg', 100)} 
                            alt={dest.title} 
                            loading="lazy"
                            decoding="async"
                            sizes="64px"
                            className="w-full h-full object-cover"
                        />
                    </picture>
                  </div>
                </td>
                <td className="p-4 font-medium">{dest.title}</td>
                <td className="p-4"><span className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-600">{dest.category}</span></td>
                <td className="p-4">${dest.price}</td>
                <td className="p-4 flex gap-2">
                  <button onClick={() => handleEdit(dest)} className="p-2 hover:bg-blue-50 text-blue-600 rounded"><Edit2 size={16} /></button>
                  <button onClick={() => deleteDestination(dest.id)} className="p-2 hover:bg-red-50 text-red-600 rounded"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Destination Details</h2>
              <button onClick={() => setIsModalOpen(false)}><X size={24} className="text-gray-400 hover:text-gray-600"/></button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border p-2 rounded"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as any})} className="w-full border p-2 rounded">
                    <option>National Parks</option>
                    <option>Beaches</option>
                    <option>Mountains</option>
                    <option>Cities</option>
                  </select>
                </div>
              </div>
              
              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description (AI Powered)</label>
                  <div className="relative">
                    <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border p-2 rounded pr-12"/>
                    <button type="button" onClick={handleGenerateDescription} disabled={isGenerating} className="absolute top-2 right-2 p-1 bg-brand-100 text-brand-600 rounded hover:bg-brand-200" title="Generate with AI">
                      <Wand2 size={18} className={isGenerating ? 'animate-spin' : ''} />
                    </button>
                  </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                 <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                  <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full border p-2 rounded"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                  <input type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full border p-2 rounded"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Best Time</label>
                  <input type="text" value={formData.bestTime} onChange={e => setFormData({...formData, bestTime: e.target.value})} className="w-full border p-2 rounded"/>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Activities</label>
                <div className="flex gap-2 mb-2">
                  <input type="text" value={activityInput} onChange={e => setActivityInput(e.target.value)} className="flex-1 border p-2 rounded" placeholder="e.g. Game Drive"/>
                  <button type="button" onClick={addActivity} className="bg-gray-900 text-white px-3 rounded">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.activities.map((act, idx) => (
                    <span key={idx} className="bg-gray-100 px-2 py-1 rounded text-xs flex items-center gap-1">
                      {act} <button type="button" onClick={() => setFormData(prev => ({...prev, activities: prev.activities.filter((_, i) => i !== idx)}))}><X size={12}/></button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                  <input type="text" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full border p-2 rounded"/>
              </div>

              <div className="pt-4 border-t mt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-brand-600 text-white rounded hover:bg-brand-700 font-bold">Save Destination</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageDestinations;
