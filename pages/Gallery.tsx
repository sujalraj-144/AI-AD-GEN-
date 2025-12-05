
import React, { useState, useEffect } from 'react';
import { GalleryItem } from '../types';

// High-quality mock data for Gallery with Unsplash images
const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  { 
    id: 1, 
    product: 'NeonKicks', 
    headline: 'Step Into the Future', 
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&q=80',
    tags: ['Fashion', 'Urban'],
    prompt: "Futuristic neon sneakers floating in zero gravity, cyberpunk city background, volumetric lighting, 8k resolution."
  },
  { 
    id: 2, 
    product: 'BrewMaster', 
    headline: 'Morning Perfection', 
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80',
    tags: ['Lifestyle', 'Coffee'],
    prompt: "Cinematic shot of pouring coffee, steam rising, warm morning sunlight, cozy atmosphere, photorealistic."
  },
  { 
    id: 3, 
    product: 'SonicPulse', 
    headline: 'Feel Every Beat', 
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80',
    tags: ['Tech', 'Music'],
    prompt: "High-end headphones on a glass stand, minimalist studio lighting, sleek design, macro shot."
  },
  { 
    id: 4, 
    product: 'GlowSkin', 
    headline: 'Radiate Confidence', 
    img: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=1200&q=80',
    tags: ['Beauty', 'Cosmetics'],
    prompt: "Luxury skincare bottle on marble surface, water droplets, soft pastel orchid background, commercial photography."
  },
  { 
    id: 5, 
    product: 'EcoTravel', 
    headline: 'Wander Responsibly', 
    img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80',
    tags: ['Travel', 'Nature'],
    prompt: "Breathtaking mountain landscape, backpacker looking at horizon, golden hour, wide angle, inspiring."
  },
  { 
    id: 6, 
    product: 'RetroCam', 
    headline: 'Capture the Vintage', 
    img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200&q=80',
    tags: ['Photography', 'Vintage'],
    prompt: "Vintage film camera on wooden table, scattered polaroids, nostalgic lighting, warm grain texture."
  },
  { 
    id: 7, 
    product: 'ZenSpace', 
    headline: 'Your Daily Sanctuary', 
    img: 'https://images.unsplash.com/photo-1545243424-0ce743321e11?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1545243424-0ce743321e11?w=1200&q=80',
    tags: ['Wellness', 'Yoga'],
    prompt: "Minimalist yoga studio, sunlight streaming through sheer curtains, peace lily plant, serene atmosphere."
  },
  { 
    id: 8, 
    product: 'CyberDeck', 
    headline: 'Unleash Power', 
    img: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=1200&q=80',
    tags: ['Tech', 'Gaming'],
    prompt: "Custom mechanical keyboard with RGB underglow, dark setup, coding screen reflection, cyberpunk vibe."
  },
  { 
    id: 9, 
    product: 'FreshBite', 
    headline: 'Taste the Crunch', 
    img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&q=80',
    tags: ['Food', 'Healthy'],
    prompt: "Explosion of fresh fruits and water splash, high speed photography, vibrant colors, studio lighting."
  },
  { 
    id: 10, 
    product: 'Velocity', 
    headline: 'Drive the Dream', 
    img: 'https://images.unsplash.com/photo-1503376763036-066120622c74?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1503376763036-066120622c74?w=1200&q=80',
    tags: ['Auto', 'Luxury'],
    prompt: "Luxury sports car speeding on coastal highway at sunset, motion blur, dramatic sky, cinematic composition."
  },
  { 
    id: 11, 
    product: 'UrbanJungle', 
    headline: 'Bring Nature Home', 
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=1200&q=80',
    tags: ['Interior', 'Plants'],
    prompt: "Modern living room filled with lush green indoor plants, bohemian decor, natural light, inviting space."
  },
  { 
    id: 12, 
    product: 'HydraPure', 
    headline: 'Essence of Water', 
    img: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&q=80',
    fullImg: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=1200&q=80',
    tags: ['Lifestyle', 'Wellness'],
    prompt: "Crystal clear water bottle floating in mid-air, bubbles, blue gradient background, refreshing feel."
  },
];

const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>(DEFAULT_GALLERY_ITEMS);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [copied, setCopied] = useState(false);

  // Load published ads from local storage on mount
  useEffect(() => {
    try {
        const savedAds = localStorage.getItem('published_ads');
        if (savedAds) {
            const parsedAds = JSON.parse(savedAds) as GalleryItem[];
            // Combine user published ads with default items
            setItems([...parsedAds, ...DEFAULT_GALLERY_ITEMS]);
        }
    } catch (error) {
        console.error("Error loading gallery items:", error);
    }
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedItem]);

  const handleCopyPrompt = () => {
    if (selectedItem) {
        navigator.clipboard.writeText(selectedItem.prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-8 animate-slide-up pb-20">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-display font-bold text-gray-800 mb-4">Inspiration Gallery</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Explore a curated collection of AI-generated advertisements created by the AdGen community.
        </p>
      </div>

      {/* Masonry Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {items.map((item) => (
          <div 
            key={item.id} 
            onClick={() => setSelectedItem(item)}
            className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 mb-6 bg-gray-100"
          >
             {/* Image */}
             <img 
                src={item.img} 
                alt={item.product} 
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
             />

             {/* Overlay Gradient (Hidden by default, shown on hover) */}
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                
                {/* Content Details */}
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex gap-2 mb-2 flex-wrap">
                        {item.tags.map(tag => (
                            <span key={tag} className="text-[10px] uppercase font-bold tracking-wider bg-white/20 backdrop-blur-md text-white px-2 py-1 rounded-md">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-white font-bold text-2xl leading-tight mb-1">{item.product}</h3>
                    <p className="text-gray-300 text-sm font-medium">"{item.headline}"</p>
                </div>
             </div>

             {/* Expand Icon */}
             <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-[-10px] group-hover:translate-y-0 delay-100">
                <button className="bg-black/50 hover:bg-white hover:text-black text-white p-2 rounded-full backdrop-blur-sm transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    </svg>
                </button>
             </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <button className="px-8 py-3 border border-gray-300 rounded-full text-gray-600 font-medium hover:bg-gray-50 transition-colors">
            Load More Inspiration
        </button>
      </div>

      {/* Modal Overlay */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-12">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
                onClick={() => setSelectedItem(null)}
            ></div>

            {/* Modal Content */}
            <div className="relative w-full max-w-6xl h-full max-h-[85vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-slide-up">
                
                {/* Close Button Mobile */}
                <button 
                    onClick={() => setSelectedItem(null)}
                    className="md:hidden absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                {/* Left Side: Image */}
                <div className="w-full md:w-2/3 h-1/2 md:h-full bg-gray-900 flex items-center justify-center p-4 md:p-8 relative">
                    <img 
                        src={selectedItem.fullImg} 
                        alt={selectedItem.product} 
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                    />
                </div>

                {/* Right Side: Details */}
                <div className="w-full md:w-1/3 h-1/2 md:h-full bg-white flex flex-col border-l border-gray-100">
                    
                    {/* Header Details */}
                    <div className="p-6 md:p-8 border-b border-gray-100">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-3xl font-display font-bold text-gray-900 mb-1">{selectedItem.product}</h2>
                                <p className="text-lg text-gray-500 font-medium">"{selectedItem.headline}"</p>
                            </div>
                            <button 
                                onClick={() => setSelectedItem(null)}
                                className="hidden md:block p-2 text-gray-400 hover:text-gray-900 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
                        
                        {/* Author Info (Mock) */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-lavender to-sky-blue flex items-center justify-center text-white font-bold text-sm">
                                AG
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">AdGen Creator</p>
                                <p className="text-xs text-gray-500">Generated 2 hours ago</p>
                            </div>
                            <button className="ml-auto text-xs font-semibold text-primary border border-primary/20 px-3 py-1 rounded-full hover:bg-primary/5 transition-colors">
                                Follow
                            </button>
                        </div>

                        {/* Prompt Section */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 relative group">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Image Prompt</label>
                            <p className="text-sm text-gray-700 leading-relaxed font-mono">
                                {selectedItem.prompt}
                            </p>
                            <button 
                                onClick={handleCopyPrompt}
                                className="mt-3 text-xs text-gray-500 hover:text-primary flex items-center gap-1 transition-colors"
                            >
                                {copied ? (
                                    <>
                                        <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        <span className="text-green-500">Copied!</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                        Copy Prompt
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Tags */}
                        <div>
                             <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tags</label>
                             <div className="flex flex-wrap gap-2">
                                {selectedItem.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-200 cursor-pointer transition-colors">
                                        #{tag}
                                    </span>
                                ))}
                                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">#AIArt</span>
                                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">#AdGen</span>
                             </div>
                        </div>

                        {/* Stats (Mock) */}
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                            <div className="text-center">
                                <p className="text-xl font-bold text-gray-900">1.2k</p>
                                <p className="text-xs text-gray-500">Views</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xl font-bold text-gray-900">482</p>
                                <p className="text-xs text-gray-500">Likes</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xl font-bold text-gray-900">56</p>
                                <p className="text-xs text-gray-500">Remixes</p>
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 md:p-8 border-t border-gray-100 bg-gray-50">
                        <button className="w-full py-3 bg-gradient-to-r from-lavender via-baby-pink to-sky-blue text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                            Remix this Ad
                        </button>
                    </div>

                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;