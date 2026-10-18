export interface PostItem {
  id: string;
  title: string;
  image: string;
  category: string;
  likes: number;
  date: string;
  caption: string;
  tags?: string[];
  specs?: { label: string; value: string }[];
  externalUrl?: string;
  isCustomTile?: boolean;
}

export type ViewTab = 'images' | 'projects' | 'location' | 'github';
export type BottomNavTab = 'home' | 'search' | 'resume' | 'activity' | 'experience' | 'profile';
