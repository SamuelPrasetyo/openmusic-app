import React from 'react';
import { Home, Search, Library, Mic2, Camera, MoreHorizontal } from 'lucide-react';
import type { MenuItem } from '../../../types';

const Sidebar: React.FC = () => {
  const menuItems: MenuItem[] = [
    { icon: Home, label: 'Home', active: true },
    { icon: Search, label: 'Search' },
    { icon: Library, label: 'Your Library' },
    { icon: Mic2, label: 'Live' },
    { icon: Camera, label: 'Made for you' }
  ];

  const handleMenuClick = (label: string): void => {
    console.log(`Clicked on ${label}`);
  };

  return (
    <div className="w-64 bg-gray-900 p-6 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-black rounded-full"></div>
        </div>
        <span className="text-xl font-bold">Spotify</span>
      </div>

      {/* Navigation */}
      <nav className="space-y-4 mb-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => handleMenuClick(item.label)}
              className={`flex items-center gap-4 cursor-pointer transition-colors w-full text-left p-2 rounded-lg hover:bg-gray-800 ${
                item.active ? 'text-white font-medium bg-gray-800' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={24} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* More Options */}
      <div className="mt-auto">
        <button 
          onClick={() => handleMenuClick('More')}
          className="flex items-center gap-4 text-gray-400 hover:text-white cursor-pointer w-full text-left p-2 rounded-lg hover:bg-gray-800 transition-colors"
        >
          <MoreHorizontal size={24} />
          <span>More</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;