
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map, FileText, Settings, LogOut, User } from 'lucide-react';
import { useData } from '../context/DataProvider';
import Logo from '../components/Logo';

const AdminLayout: React.FC = () => {
  const { toggleAdmin } = useData();
  const location = useLocation();

  const menu = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Destinations', icon: <Map size={20} />, path: '/admin/destinations' },
    { name: 'Blog Posts', icon: <FileText size={20} />, path: '/admin/blog' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col hidden md:flex">
        <div className="p-6 border-b border-gray-800">
          <Logo className="h-10" />
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-2 font-bold">Admin CMS Console</p>
        </div>
        
        <nav className="flex-1 py-6 px-3 space-y-2">
          {menu.map(item => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === item.path ? 'bg-brand-600 text-white font-bold shadow-lg' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-3 mb-4 px-2">
             <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center"><User size={16}/></div>
             <div className="text-sm">
               <p className="font-bold">Kasoko Admin</p>
               <p className="text-xs text-gray-500">manager@kasoko.com</p>
             </div>
          </div>
          <button onClick={toggleAdmin} className="w-full flex items-center justify-center gap-2 bg-gray-800 hover:bg-red-600 transition p-2 rounded text-sm font-bold">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="md:hidden bg-gray-900 p-4 border-b border-gray-800">
           <Logo className="h-8" />
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
