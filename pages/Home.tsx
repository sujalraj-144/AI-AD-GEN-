import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card';

const SHOWCASE_ITEMS_ROW_1 = [
  { img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', title: 'NeonKicks', tag: 'Urban Style' },
  { img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', title: 'LuxWatch', tag: 'Timeless' },
  { img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', title: 'SonicPulse', tag: 'Music' },
  { img: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&q=80', title: 'GamerGear', tag: 'Level Up' },
  { img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80', title: 'RetroCam', tag: 'Capture' },
];

const SHOWCASE_ITEMS_ROW_2 = [
  { img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80', title: 'SunShades', tag: 'Summer' },
  { img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80', title: 'HydroFlask', tag: 'Hydrate' },
  { img: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&q=80', title: 'Kicks Red', tag: 'Speed' },
  { img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80', title: 'TimeGold', tag: 'Luxury' },
  { img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80', title: 'AirRun', tag: 'Sport' },
];

const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center overflow-x-hidden">
      {/* Hero Blob Backgrounds */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-lavender rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float pointer-events-none"></div>
      <div className="fixed top-1/3 right-1/4 w-96 h-96 bg-sky-blue rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float pointer-events-none" style={{ animationDelay: '2s' }}></div>
      <div className="fixed -bottom-32 left-1/3 w-96 h-96 bg-baby-pink rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float pointer-events-none" style={{ animationDelay: '4s' }}></div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto space-y-8 animate-slide-up mt-10 mb-20">
        <div className="inline-block px-4 py-2 rounded-full glass-card-strong text-sm font-semibold text-primary mb-4 neon-glow-lavender">
          ✨ AI-Powered Marketing Revolution
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight text-gray-800">
          Craft Ads That <br />
          <span className="gradient-text">Actually Convert</span>
        </h1>
        
        <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
          Generate stunning, personalized advertisements in seconds. 
          Tailor your message to specific personas with the power of Gemini AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link to="/generator">
            <button className="px-8 py-4 bg-gradient-to-r from-lavender via-baby-pink to-sky-blue text-white font-bold text-lg rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 w-full sm:w-auto">
              Start Generating
            </button>
          </Link>
          <Link to="/audience">
            <button className="px-8 py-4 glass-card-strong text-gray-700 font-bold text-lg rounded-full hover:bg-white transition-all duration-300 w-full sm:w-auto">
              Explore Audiences
            </button>
          </Link>
        </div>
      </div>

      {/* Infinite Scrolling Marquee Gallery */}
      <div className="w-full relative py-10 bg-gradient-to-b from-transparent via-white/40 to-transparent">
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] pointer-events-none"></div>
        
        {/* Row 1: Left Scroll */}
        <div className="flex gap-6 overflow-hidden mb-6 relative z-10">
          <div className="flex gap-6 animate-marquee whitespace-nowrap">
            {[...SHOWCASE_ITEMS_ROW_1, ...SHOWCASE_ITEMS_ROW_1, ...SHOWCASE_ITEMS_ROW_1].map((item, idx) => (
              <div key={idx} className="w-64 h-80 flex-shrink-0 relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer hover:scale-105 transition-transform duration-300">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100"></div>
                <div className="absolute bottom-4 left-4 text-left">
                    <span className="text-xs font-bold text-black bg-white px-2 py-1 rounded-full mb-2 inline-block shadow-sm">Ad Generated</span>
                    <h3 className="text-white font-bold text-xl">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.tag}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right Scroll */}
        <div className="flex gap-6 overflow-hidden relative z-10">
          <div className="flex gap-6 animate-marquee-reverse whitespace-nowrap">
            {[...SHOWCASE_ITEMS_ROW_2, ...SHOWCASE_ITEMS_ROW_2, ...SHOWCASE_ITEMS_ROW_2].map((item, idx) => (
              <div key={idx} className="w-64 h-64 flex-shrink-0 relative rounded-2xl overflow-hidden shadow-xl group cursor-pointer hover:scale-105 transition-transform duration-300">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100"></div>
                <div className="absolute bottom-4 left-4 text-left">
                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                    <div className="flex gap-1 mt-1">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                        <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                    </div>
                </div>
                {/* Simulated UI Overlay */}
                <div className="absolute top-3 right-3 bg-black/50 p-1.5 rounded-lg backdrop-blur-sm">
                   <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Fog Fade on Sides */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 mb-20 text-left max-w-6xl mx-auto px-4">
        <Card className="hover:-translate-y-2">
          <div className="w-12 h-12 rounded-2xl bg-mint-green flex items-center justify-center text-2xl mb-4 shadow-sm">🎯</div>
          <h3 className="text-xl font-bold mb-2">Laser Targeting</h3>
          <p className="text-gray-500 text-sm">Define your perfect customer persona and let AI speak their language.</p>
        </Card>
        <Card className="hover:-translate-y-2">
          <div className="w-12 h-12 rounded-2xl bg-sky-blue flex items-center justify-center text-2xl mb-4 shadow-sm">🎨</div>
          <h3 className="text-xl font-bold mb-2">Visual & Text</h3>
          <p className="text-gray-500 text-sm">Get compelling copy and matching image prompts in one click.</p>
        </Card>
        <Card className="hover:-translate-y-2">
          <div className="w-12 h-12 rounded-2xl bg-lavender flex items-center justify-center text-2xl mb-4 shadow-sm">🚀</div>
          <h3 className="text-xl font-bold mb-2">Instant Scale</h3>
          <p className="text-gray-500 text-sm">Generate dozens of variations for A/B testing in minutes.</p>
        </Card>
      </div>
    </div>
  );
};

export default Home;