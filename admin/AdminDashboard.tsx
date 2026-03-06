import React from 'react';
import { useData } from '../context/DataProvider';
import { Users, Map, FileText, DollarSign, TrendingUp, Globe } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { destinations, blogPosts } = useData();

  const stats = [
    { title: 'Total Destinations', value: destinations.length, icon: <Map className="text-blue-500" />, bg: 'bg-blue-50' },
    { title: 'Blog Posts', value: blogPosts.length, icon: <FileText className="text-purple-500" />, bg: 'bg-purple-50' },
    { title: 'Monthly Visitors', value: '12.5k', icon: <Users className="text-green-500" />, bg: 'bg-green-50' },
    { title: 'Revenue (Est)', value: '$45k', icon: <DollarSign className="text-yellow-500" />, bg: 'bg-yellow-50' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-4 rounded-full ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-gray-500 text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Destinations Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-lg text-gray-800">Recent Destinations</h2>
            <button className="text-sm text-brand-600 font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-xs text-gray-500 uppercase border-b border-gray-100">
                  <th className="pb-3">Name</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {destinations.slice(0, 5).map(dest => (
                  <tr key={dest.id} className="border-b border-gray-50 last:border-0">
                    <td className="py-3 font-medium text-gray-800">{dest.title}</td>
                    <td className="py-3 text-gray-500">{dest.category}</td>
                    <td className="py-3 text-gray-800 font-bold">${dest.price}</td>
                    <td className="py-3"><span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / SEO Status */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="font-bold text-lg text-gray-800 mb-6">SEO Performance</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Overall Score</span>
                <span className="font-bold text-green-600">88/100</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Globe size={16} className="text-blue-500"/>
                <span>Sitemap XML generated</span>
              </div>
               <div className="flex items-center gap-3 text-sm text-gray-600">
                <TrendingUp size={16} className="text-purple-500"/>
                <span>Traffic up 12% this week</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
               <button className="w-full bg-gray-900 text-white py-2 rounded-lg text-sm hover:bg-gray-800 transition">Run SEO Audit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;