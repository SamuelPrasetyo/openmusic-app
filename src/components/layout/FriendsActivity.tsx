import React from 'react';
import { Grid3x3 } from 'lucide-react';
import type { Friend } from '../../../types';

const FriendsActivity: React.FC = () => {
  const friends: Friend[] = [
    { id: 1, name: "Amber Holmes", track: "Dutck Kiss - Inner Mix", avatar: "https://picsum.photos/40/40?random=friend1", isOnline: true },
    { id: 2, name: "Mia Jones", track: "Ash - White Desert", avatar: "https://picsum.photos/40/40?random=friend2", isOnline: true },
    { id: 3, name: "Maria Diaz", track: "PK - Parachute", avatar: "https://picsum.photos/40/40?random=friend3", isOnline: true },
    { id: 4, name: "Milton Heig", track: "Dutck Kiss - Inner Mix", avatar: "https://picsum.photos/40/40?random=friend4", isOnline: true },
    { id: 5, name: "Mia Stones", track: "Ash - White Desert", avatar: "https://picsum.photos/40/40?random=friend5", isOnline: true },
    { id: 6, name: "Dany Brooks", track: "PK - Parachute", avatar: "https://picsum.photos/40/40?random=friend6", isOnline: true }
  ];

  const handleViewAll = (): void => {
    console.log('View all friends activity');
  };

  return (
    <div className="w-80 bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Friends Activity</h2>
        <button className="text-gray-400 cursor-pointer hover:text-white transition-colors">
          <Grid3x3 size={20} />
        </button>
      </div>
      <div className="space-y-4">
        {friends.map((friend) => (
          <div key={friend.id} className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-lg cursor-pointer transition-colors">
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
              </div>
              {friend.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-medium text-sm truncate">{friend.name}</div>
              <div className="text-gray-400 text-xs truncate">{friend.track}</div>
            </div>
          </div>
        ))}
      </div>
      <button 
        onClick={handleViewAll}
        className="text-gray-400 text-sm mt-6 hover:text-white transition-colors"
      >
        View All
      </button>
    </div>
  );
};

export default FriendsActivity;