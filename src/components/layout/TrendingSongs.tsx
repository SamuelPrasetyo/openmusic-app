import React, { useState } from 'react';
import { Play, Pause, Heart, Repeat } from 'lucide-react';
import type { Track } from '../../../types';

const TrendingSongs: React.FC = () => {
  const [currentPlaying, setCurrentPlaying] = useState<number | null>(2);
  
  const tracks: Track[] = [
    {
      id: 1,
      artist: "Jan Blomqvist",
      title: "The Space In Between",
      plays: "274k",
      isLiked: false,
      image: "https://picsum.photos/48/48?random=track1"
    },
    {
      id: 2,
      artist: "Tiësto",
      title: "I Will Be Here",
      plays: "244k",
      isLiked: true,
      image: "https://picsum.photos/48/48?random=track2"
    },
    {
      id: 3,
      artist: "Armin van Buuren",
      title: "Blah Blah Blah",
      plays: "203k",
      isLiked: false,
      image: "https://picsum.photos/48/48?random=track3"
    }
  ];

  const handlePlayPause = (trackId: number): void => {
    setCurrentPlaying(currentPlaying === trackId ? null : trackId);
  };

  const handleLikeToggle = (trackId: number): void => {
    console.log(`Toggled like for track ${trackId}`);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Tracks of the Week</h2>
      <div className="space-y-3">
        {tracks.map((track) => (
          <div key={track.id} className="flex items-center gap-4 group hover:bg-gray-800 rounded-lg p-3 -m-3 cursor-pointer transition-colors">
            <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center relative overflow-hidden">
              <img src={track.image} alt={track.artist} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handlePlayPause(track.id)}>
                  {currentPlaying === track.id ? 
                    <Pause size={16} className="text-white" /> : 
                    <Play size={16} className="text-white" />
                  }
                </button>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-white font-medium">{track.artist}</div>
              <div className="text-gray-400 text-sm">{track.title}</div>
            </div>
            <div className="flex items-center gap-4 text-gray-400">
              <button className="hover:text-white transition-colors">
                <Repeat size={16} />
              </button>
              <span className="text-sm">{track.plays}</span>
              <button 
                onClick={() => handleLikeToggle(track.id)}
                className={`cursor-pointer transition-colors ${
                  track.isLiked ? "text-green-500 fill-green-500" : "hover:text-white"
                }`}
              >
                <Heart size={16} className={track.isLiked ? "fill-current" : ""} />
              </button>
              {currentPlaying === track.id ? (
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Pause size={12} className="text-black" />
                </div>
              ) : (
                <button 
                  onClick={() => handlePlayPause(track.id)}
                  className="cursor-pointer hover:text-white transition-colors"
                >
                  <Play size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingSongs;