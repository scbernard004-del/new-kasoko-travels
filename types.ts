
export interface Destination {
  id: string;
  title: string;
  category: 'National Parks' | 'Beaches' | 'Cities' | 'Mountains' | 'Corporate';
  description: string;
  imageUrl: string;
  price: number;
  location: string;
  bestTime: string;
  activities: string[];
  gallery?: string[];
  coordinates?: { lat: number; lng: number };
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number; // 1-5
  date: string;
  content: string;
  imageUrl?: string;
}

export interface SiteSettings {
  siteName: string;
  primaryColor: string;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  tags: string[];
}

export type Language = 'en' | 'sw';

// Context Type
export interface AppContextType {
  destinations: Destination[];
  reviews: Review[];
  settings: SiteSettings;
  team: TeamMember[];
  blogPosts: BlogPost[];
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  addReview: (review: Review) => void;
  addDestination: (destination: Destination) => void;
  updateDestination: (destination: Destination) => void;
  deleteDestination: (id: string) => void;
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  updateSettings: (settings: SiteSettings) => void;
  toggleAdmin: () => void;
}
