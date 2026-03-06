import React, { useState } from 'react';
import { useData } from '../context/DataProvider';

const Settings: React.FC = () => {
  const { settings, updateSettings } = useData();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(localSettings);
    alert('Settings Saved Successfully');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Site Settings & Branding</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-4xl">
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* General Info */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">General Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website Name</label>
                <input type="text" value={localSettings.siteName} onChange={e => setLocalSettings({...localSettings, siteName: e.target.value})} className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-brand-500 outline-none"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Brand Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={localSettings.primaryColor} onChange={e => setLocalSettings({...localSettings, primaryColor: e.target.value})} className="h-10 w-10 rounded cursor-pointer border-0"/>
                  <input type="text" value={localSettings.primaryColor} onChange={e => setLocalSettings({...localSettings, primaryColor: e.target.value})} className="flex-1 border border-gray-300 rounded-lg p-2.5 uppercase"/>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Details */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Contact Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                <input type="email" value={localSettings.contactEmail} onChange={e => setLocalSettings({...localSettings, contactEmail: e.target.value})} className="w-full border border-gray-300 rounded-lg p-2.5"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="text" value={localSettings.contactPhone} onChange={e => setLocalSettings({...localSettings, contactPhone: e.target.value})} className="w-full border border-gray-300 rounded-lg p-2.5"/>
              </div>
            </div>
          </section>

          {/* Social Media */}
          <section>
            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Social Media Links</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                <input type="text" value={localSettings.socialLinks.facebook} onChange={e => setLocalSettings({...localSettings, socialLinks: {...localSettings.socialLinks, facebook: e.target.value}})} className="w-full border border-gray-300 rounded-lg p-2.5"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                <input type="text" value={localSettings.socialLinks.instagram} onChange={e => setLocalSettings({...localSettings, socialLinks: {...localSettings.socialLinks, instagram: e.target.value}})} className="w-full border border-gray-300 rounded-lg p-2.5"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label>
                <input type="text" value={localSettings.socialLinks.youtube} onChange={e => setLocalSettings({...localSettings, socialLinks: {...localSettings.socialLinks, youtube: e.target.value}})} className="w-full border border-gray-300 rounded-lg p-2.5"/>
              </div>
            </div>
          </section>

          <div className="pt-4">
            <button type="submit" className="bg-gray-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-brand-600 transition w-full md:w-auto">
              Save Configuration
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Settings;