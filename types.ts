
export interface AdRequest {
  productName: string;
  description: string;
  targetAudience: string;
  tone: string;
  format: AdFormat;
}

export interface AdResult {
  headline: string;
  body: string;
  cta: string;
  imagePrompt: string;
  imageBase64?: string;
}

export interface Persona {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface GalleryItem {
  id: number;
  product: string;
  headline: string;
  img: string;
  fullImg: string;
  tags: string[];
  prompt: string;
}

export type AdFormat = 'Instagram' | 'Facebook Feed' | 'Facebook Story' | 'Twitter' | 'Email' | 'Video Script';

export const AD_FORMATS: { id: AdFormat; label: string; icon: string; aspectRatio: string }[] = [
  { id: 'Instagram', label: 'Instagram', icon: '📸', aspectRatio: '1:1' },
  { id: 'Facebook Feed', label: 'Facebook Feed', icon: '📘', aspectRatio: '1.91:1' },
  { id: 'Facebook Story', label: 'Facebook Story', icon: '📖', aspectRatio: '1:1' },
  { id: 'Twitter', label: 'Twitter / X', icon: '🐦', aspectRatio: '1.91:1' },
  { id: 'Email', label: 'Email Blast', icon: '📧', aspectRatio: '16:9' },
  { id: 'Video Script', label: 'Video Script', icon: '🎬', aspectRatio: '16:9' },
];

export const PRESET_AUDIENCES: Persona[] = [
  { id: '1', name: 'Teens', description: 'Trendy, energetic, social-media savvy.', icon: '📱', color: 'bg-lavender' },
  { id: '2', name: 'Professionals', description: 'Efficiency-focused, career-oriented, data-driven.', icon: '💼', color: 'bg-sky-blue' },
  { id: '3', name: 'Gamers', description: 'Immersive, competitive, tech-enthusiasts.', icon: '🎮', color: 'bg-mint-green' },
  { id: '4', name: 'Parents', description: 'Safety-conscious, family-first, value & convenience.', icon: '❤️', color: 'bg-baby-pink' },
  { id: '5', name: 'Travelers', description: 'Adventurous, experience-seekers, global mindset.', icon: '✈️', color: 'bg-peach' },
  { id: '6', name: 'Kids', description: 'Fun-loving, playful, imaginative.', icon: '🧸', color: 'bg-cream' },
  { id: '7', name: 'Business', description: 'Corporate decision makers, ROI-focused.', icon: '🤝', color: 'bg-gray-200' },
  { id: '8', name: 'Student', description: 'Budget-conscious, learning-focused, ambitious.', icon: '🎓', color: 'bg-indigo-100' },
];

export const TONES = ['Playful', 'Professional', 'Urgent', 'Luxury', 'Emotional', 'Minimalist'];