export interface Playlist {
  id: number;
  title: string;
  subtitle: string;
  tracks?: number;
  followers?: string;
  gradient: string;
  image: string;
}

export interface Track {
  id: number;
  artist: string;
  title: string;
  plays: string;
  isLiked: boolean;
  image: string;
}

export interface Friend {
  id: number;
  name: string;
  track: string;
  avatar: string;
  isOnline: boolean;
}

export interface Artist {
  id: number;
  name: string;
  image: string;
}

export interface MenuItem {
  icon: React.ComponentType<{ size?: number }>;
  label: string;
  active?: boolean;
}

export interface CurrentTrack {
  artist: string;
  title: string;
  image: string;
}