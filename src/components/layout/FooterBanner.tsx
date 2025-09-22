import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Heart, Volume2 } from 'lucide-react';
import type { CurrentTrack } from '../../../types';

const FooterBanner: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0); // 0:00
  const [duration] = useState<number>(278); // 4:38
  const [volume, setVolume] = useState<number>(80);
  const [isLiked, setIsLiked] = useState<boolean>(false);

  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTrack: CurrentTrack = {
    artist: "Tiësto",
    title: "I Will Be Here",
    image: "https://picsum.photos/48/48?random=current"
  };

  const handlePlayPause = (): void => {
    setIsPlaying(!isPlaying);
  };

  const handleSkipBack = (): void => {
    console.log('Skip back');
  };

  const handleSkipForward = (): void => {
    console.log('Skip forward');
  };

  const handleLikeToggle = (): void => {
    setIsLiked(!isLiked);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newTime = (clickX / rect.width) * duration;
      setCurrentTime(Math.max(0, Math.min(duration, newTime)));
    }
  };

  const handleVolumeClick = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (volumeRef.current) {
      const rect = volumeRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const newVolume = (clickX / rect.width) * 100;
      setVolume(Math.max(0, Math.min(100, newVolume)));
    }
  };

  // Simulate progress update when playing
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isPlaying && currentTime < duration) {
      interval = setInterval(() => {
        setCurrentTime(prev => Math.min(prev + 1, duration));
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, currentTime, duration]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 px-6 py-4 z-50">
      <div className="flex items-center justify-between">
        {/* Current Track Info */}
        <div className="flex items-center gap-4 w-1/3">
          <div className="w-12 h-12 bg-gray-700 rounded-lg overflow-hidden">
            <img src={currentTrack.image} alt="Current track" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <div className="text-white font-medium truncate">{currentTrack.artist}</div>
            <div className="text-gray-400 text-sm truncate">{currentTrack.title}</div>
          </div>
          <button 
            onClick={handleLikeToggle}
            className={`transition-colors ${isLiked ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
          >
            <Heart size={20} className={isLiked ? "fill-current" : ""} />
          </button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center gap-2 w-1/3">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleSkipBack}
              className="text-gray-400 hover:text-white cursor-pointer transition-colors"
            >
              <SkipBack size={20} />
            </button>
            <button 
              onClick={handlePlayPause}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform"
            >
              {isPlaying ? 
                <Pause size={16} className="text-black" /> : 
                <Play size={16} className="text-black ml-1" />
              }
            </button>
            <button 
              onClick={handleSkipForward}
              className="text-gray-400 hover:text-white cursor-pointer transition-colors"
            >
              <SkipForward size={20} />
            </button>
          </div>
          <div className="flex items-center gap-2 w-full max-w-md">
            <span className="text-xs text-gray-400 min-w-[40px]">{formatTime(currentTime)}</span>
            <div 
              ref={progressRef}
              onClick={handleProgressClick}
              className="flex-1 bg-gray-600 rounded-full h-1 cursor-pointer group"
            >
              <div 
                className="bg-white h-full rounded-full relative transition-all duration-100" 
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </div>
            <span className="text-xs text-gray-400 min-w-[40px]">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Volume Control */}
        <div className="flex items-center gap-4 w-1/3 justify-end">
          <Volume2 size={20} className="text-gray-400" />
          <div 
            ref={volumeRef}
            onClick={handleVolumeClick}
            className="w-24 bg-gray-600 rounded-full h-1 cursor-pointer group"
          >
            <div 
              className="bg-white h-full rounded-full relative transition-all duration-100" 
              style={{ width: `${volume}%` }}
            >
              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          <span className="text-xs text-gray-400 min-w-[30px]">{Math.round(volume)}%</span>
        </div>
      </div>
    </div>
  );
};

export default FooterBanner;