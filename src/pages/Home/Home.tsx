import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import FooterBanner from '../../components/layout/FooterBanner';
import TrendingSongs from '../../components/layout/TrendingSongs';
import FriendsActivity from '../../components/layout/FriendsActivity';
import { 
  Search, 
  Filter, 
  Settings, 
  User, 
  CheckCircle2,
  Play
} from 'lucide-react';
import type { Playlist } from '../../../types';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  const featuredPlaylists: Playlist[] = [
    {
      id: 1,
      title: "Release Radar",
      subtitle: "Updates every friday",
      tracks: 28,
      gradient: "from-purple-500 to-purple-600",
      image: "https://picsum.photos/200/200?random=1"
    },
    {
      id: 2,
      title: "Daily Mix",
      subtitle: "Coldplay, PK, Ash, Mo...",
      tracks: 12,
      gradient: "from-blue-500 to-blue-600",
      image: "https://picsum.photos/200/200?random=2"
    },
    {
      id: 3,
      title: "Liked Songs",
      subtitle: "Your favorite tracks",
      tracks: 289,
      gradient: "from-orange-500 to-orange-600",
      image: "https://picsum.photos/200/200?random=3"
    },
    {
      id: 4,
      title: "LowKey Tech",
      subtitle: "Chill techno & minimal",
      followers: "55.4k Followers",
      gradient: "from-red-500 to-red-600",
      image: "https://picsum.photos/200/200?random=4"
    }
  ];

  const genres: string[] = [
    "Classic", "House", "Minimal", "Hip-hop", "Electronic", "Chillout", 
    "Blues", "Country", "Techno"
  ];

  const recentArtists: { id: number; name: string; image: string }[] = [
    { id: 1, name: "Artist 1", image: "https://picsum.photos/160/128?random=5" },
    { id: 2, name: "Artist 2", image: "https://picsum.photos/160/128?random=6" },
    { id: 3, name: "Artist 3", image: "https://picsum.photos/160/128?random=7" },
    { id: 4, name: "Artist 4", image: "https://picsum.photos/160/128?random=8" }
  ];

  const handlePlaylistPlay = (playlistId: number): void => {
    console.log(`Playing playlist ${playlistId}`);
  };

  const handleGenreSelect = (genre: string): void => {
    console.log(`Selected genre: ${genre}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="bg-black min-h-screen text-white flex">
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-b from-green-900 to-black pb-24">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-4">
            <div className="bg-black bg-opacity-20 rounded-full px-4 py-2">
              <span className="text-sm">Minimal</span>
            </div>
            <div className="bg-black bg-opacity-20 rounded-full px-4 py-2">
              <span className="text-sm">House</span>
            </div>
            <div className="bg-black bg-opacity-20 rounded-full px-4 py-2">
              <span className="text-sm">Minimal</span>
            </div>
            <div className="flex items-center gap-2 bg-black bg-opacity-20 rounded-full px-4 py-2 cursor-pointer hover:bg-opacity-30 transition-colors">
              <Filter size={16} />
              <span className="text-sm">Filters</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
              <CheckCircle2 size={16} />
            </button>
            <button className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
              <Settings size={16} />
            </button>
            <button className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
              <User size={16} />
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden cursor-pointer">
              <img src="https://picsum.photos/32/32?random=user" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="px-6">
          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full bg-gray-800 rounded-full py-3 pl-12 pr-6 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white transition-all"
            />
          </div>

          {/* Featured Playlists */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredPlaylists.map((playlist) => (
              <div key={playlist.id} className={`relative bg-gradient-to-br ${playlist.gradient} rounded-2xl p-6 h-64 cursor-pointer group overflow-hidden transform hover:scale-105 transition-all duration-300`}>
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div className="text-sm text-white opacity-90 mb-1">
                      {playlist.tracks ? `${playlist.tracks} Tracks` : playlist.followers}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{playlist.title}</h3>
                    <p className="text-sm text-white opacity-75">{playlist.subtitle}</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <button 
                      onClick={() => handlePlaylistPlay(playlist.id)}
                      className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-green-400"
                    >
                      <Play size={20} className="text-black ml-1" fill="black" />
                    </button>
                    <div className="w-20 h-20 rounded-xl overflow-hidden opacity-80 shadow-lg">
                      <img src={playlist.image} alt={playlist.title} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-8">
            {/* Left Column */}
            <div className="flex-1">
              {/* Genres */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Genres</h2>
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <button 
                      key={genre} 
                      onClick={() => handleGenreSelect(genre)}
                      className="bg-gray-800 hover:bg-gray-700 rounded-full px-4 py-2 text-sm transition-colors hover:text-green-400"
                    >
                      {genre}
                    </button>
                  ))}
                </div>
                <button className="w-full bg-gray-800 hover:bg-gray-700 rounded-lg py-2 mt-3 text-sm transition-colors hover:text-green-400">
                  All Genres
                </button>
              </div>

              <TrendingSongs />
            </div>

            {/* Right Column */}
            <div className="w-80">
              {/* Recent Artists */}
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-4">Recent Artists</h2>
                <div className="grid grid-cols-2 gap-4">
                  {recentArtists.map((artist) => (
                    <div key={artist.id} className="rounded-lg h-32 relative overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-300">
                      <img src={artist.image} alt={artist.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors">
                          <Play size={20} className="text-white ml-1" />
                        </button>
                      </div>
                      <div className="absolute bottom-2 left-2 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        {artist.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FriendsActivity />
      <FooterBanner />
    </div>
  );
};

export default Home;