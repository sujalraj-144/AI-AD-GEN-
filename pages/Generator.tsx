
import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import { PRESET_AUDIENCES, TONES, AdResult, AD_FORMATS, AdFormat, GalleryItem } from '../types';
import { generateAdContent, generateAdImage, generateSyntheticAudience } from '../services/geminiService';
import { Link } from 'react-router-dom';

const Generator: React.FC = () => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [tone, setTone] = useState(TONES[0]);
  const [format, setFormat] = useState<AdFormat>('Instagram');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [result, setResult] = useState<AdResult | null>(null);
  
  // Publish state
  const [publishStatus, setPublishStatus] = useState<'idle' | 'publishing' | 'published'>('idle');
  
  // Video player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  // Video playback logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isPlaying) {
        // Slowed down to ~20s duration (0.15% per 30ms) to match reading speed better
        interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    setIsPlaying(false);
                    return 100;
                }
                return prev + 0.15; 
            });
        }, 30);
    }
    return () => {
        if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  // Audio Reading Logic
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    if (isPlaying && result?.body && format === 'Video Script') {
        const utterance = new SpeechSynthesisUtterance(result.body);
        utterance.rate = 1;
        utterance.pitch = 1;
        synth.cancel();
        synth.speak(utterance);
    } else {
        synth.cancel();
    }
    return () => {
        synth.cancel();
    };
  }, [isPlaying, result, format]);

  const togglePlay = () => {
    if (isPlaying) {
        setIsPlaying(false);
    } else {
        if (progress >= 100) setProgress(0);
        setIsPlaying(true);
    }
  };

  const handleGenerateAudience = async () => {
    if (!description) return;
    setLoadingStep('Analyzing target audience...');
    setLoading(true);
    try {
        const audience = await generateSyntheticAudience(description);
        setTargetAudience(audience);
    } catch (e) {
        console.error(e);
    }
    setLoading(false);
  };

  const handleGenerate = async () => {
    if (!productName || !description) return;
    
    setLoading(true);
    setResult(null);
    setProgress(0);
    setIsPlaying(false);
    setPublishStatus('idle');

    try {
        setLoadingStep('Drafting ad copy...');
        const adContent = await generateAdContent({
            productName,
            description,
            targetAudience,
            tone,
            format
        });

        setLoadingStep('Generating visual assets...');
        let imageBase64 = undefined;
        try {
            imageBase64 = await generateAdImage(adContent.imagePrompt, format);
        } catch (imgError) {
            console.error("Image generation failed", imgError);
        }

        setResult({
            ...adContent,
            imageBase64
        });

    } catch (error) {
        console.error("Generation failed", error);
        alert("Failed to generate ad. Please check your API key and try again.");
    } finally {
        setLoading(false);
    }
  };

  const handlePublish = () => {
    if (!result) return;
    const adToPublish = result; // Capture for closure safety
    setPublishStatus('publishing');
    
    // Simulate network delay for effect and save to localStorage
    setTimeout(() => {
        try {
            const newItem: GalleryItem = {
                id: Date.now(),
                product: productName,
                headline: adToPublish.headline,
                img: adToPublish.imageBase64 ? `data:image/png;base64,${adToPublish.imageBase64}` : 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&q=80',
                fullImg: adToPublish.imageBase64 ? `data:image/png;base64,${adToPublish.imageBase64}` : 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&q=80',
                tags: [format, tone, 'Community'],
                prompt: adToPublish.imagePrompt
            };
    
            const existing = JSON.parse(localStorage.getItem('published_ads') || '[]');
            // Limit to last 20 to avoid quota issues
            const updated = [newItem, ...existing].slice(0, 20);
            localStorage.setItem('published_ads', JSON.stringify(updated));
            
            setPublishStatus('published');
        } catch (e) {
            console.error("Failed to publish", e);
            alert("Failed to publish. Local storage might be full or disabled.");
            setPublishStatus('idle');
        }
    }, 1000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-slide-up pb-20">
      {/* LEFT COLUMN: Controls */}
      <div className="w-full lg:w-1/2 space-y-6">
        <div>
            <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">Create New Ad</h1>
            <p className="text-gray-500">Configure your campaign settings below.</p>
        </div>

        <Card className="space-y-4">
            {/* Format Selector */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Ad Format</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {AD_FORMATS.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setFormat(f.id)}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all duration-200 h-20 ${
                                format === f.id 
                                ? 'bg-primary/10 border-primary text-primary shadow-sm' 
                                : 'bg-white border-gray-100 text-gray-500 hover:border-gray-300'
                            }`}
                        >
                            <span className="text-xl mb-1">{f.icon}</span>
                            <span className="text-[10px] font-medium text-center leading-tight">{f.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Product Info */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Product Name</label>
                <input 
                    type="text" 
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="e.g., ZenCandle"
                />
            </div>

            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all h-24 resize-none"
                    placeholder="What are you selling?"
                />
            </div>

            {/* Audience */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-semibold text-gray-700">Target Audience</label>
                    <button 
                        onClick={handleGenerateAudience}
                        disabled={loading || !description}
                        className="text-xs text-primary font-medium hover:underline disabled:opacity-50"
                    >
                        ✨ AI Generate
                    </button>
                </div>
                
                {/* Presets */}
                <div className="flex gap-2 overflow-x-auto pb-2 mb-2 no-scrollbar">
                    {PRESET_AUDIENCES.map(p => (
                        <button
                            key={p.id}
                            onClick={() => setTargetAudience(p.description)}
                            className="flex-shrink-0 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-600 hover:bg-gray-50 whitespace-nowrap"
                        >
                            {p.icon} {p.name}
                        </button>
                    ))}
                </div>

                <textarea 
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all h-20 resize-none"
                    placeholder="Describe your ideal customer..."
                />
            </div>

            {/* Tone */}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Tone of Voice</label>
                <div className="flex flex-wrap gap-2">
                    {TONES.map((t) => (
                        <button
                            key={t}
                            onClick={() => setTone(t)}
                            className={`px-4 py-1.5 rounded-lg text-sm transition-all ${
                                tone === t 
                                ? 'bg-gray-800 text-white shadow-md' 
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <button
                onClick={handleGenerate}
                disabled={loading || !productName || !description}
                className="w-full py-4 mt-4 bg-gradient-to-r from-lavender via-baby-pink to-sky-blue text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                        <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                        {loadingStep}
                    </span>
                ) : 'Generate Ad ✨'}
            </button>
        </Card>
      </div>

      {/* RIGHT COLUMN: Preview */}
      <div className="w-full lg:w-1/2">
        <div className="sticky top-24">
            <h2 className="text-xl font-display font-bold text-gray-800 mb-4 flex items-center gap-2">
                Live Preview
                {result && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Ready</span>}
            </h2>

            {!result && !loading && (
                <div className="h-[500px] rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 bg-white/50">
                    <div className="text-6xl mb-4 opacity-20">🎨</div>
                    <p>Fill out the form to see the magic.</p>
                </div>
            )}

            {loading && !result && (
                <div className="h-[500px] rounded-3xl glass-card flex flex-col items-center justify-center">
                    <div className="w-20 h-20 relative">
                        <div className="absolute inset-0 rounded-full border-4 border-gray-100"></div>
                        <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                    </div>
                    <p className="mt-6 text-gray-500 font-medium animate-pulse">{loadingStep}</p>
                </div>
            )}

            {result && (
                <div className="animate-slide-up">
                    
                    {/* INSTAGRAM PREVIEW */}
                    {format === 'Instagram' && (
                        <Card className="max-w-sm mx-auto overflow-hidden !p-0 bg-white shadow-lg">
                            <div className="p-3 flex items-center gap-3 border-b border-gray-50">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-500"></div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800">{productName.toLowerCase().replace(/\s/g, '')}</p>
                                    <p className="text-xs text-gray-400">Sponsored</p>
                                </div>
                                <div className="ml-auto text-gray-400 text-xl">•••</div>
                            </div>
                            
                            <div className="aspect-square bg-gray-100 relative group overflow-hidden">
                                {result.imageBase64 ? (
                                    <img src={`data:image/png;base64,${result.imageBase64}`} alt="Ad" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                    <button className="bg-white text-black px-4 py-2 rounded-full font-bold text-sm">
                                        {result.cta}
                                    </button>
                                </div>
                            </div>

                            <div className="p-3 flex gap-4 text-2xl text-gray-700">
                                <span>❤️</span>
                                <span>💬</span>
                                <span>🚀</span>
                            </div>

                            <div className="px-3 pb-4">
                                <p className="text-sm">
                                    <span className="font-bold mr-2">{result.headline}</span>
                                    {result.body}
                                </p>
                            </div>
                        </Card>
                    )}

                    {/* FACEBOOK FEED PREVIEW */}
                    {format === 'Facebook Feed' && (
                        <Card className="max-w-md mx-auto overflow-hidden !p-0 bg-white border border-gray-200 shadow-sm">
                            <div className="p-4 flex items-center gap-2">
                                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                                    {productName.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm text-gray-900 leading-tight">{productName}</h4>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <span>Sponsored</span>
                                        <span>•</span>
                                        <span>🌍</span>
                                    </div>
                                </div>
                                <div className="ml-auto text-gray-500 font-bold pb-2">...</div>
                            </div>

                            <div className="px-4 pb-3 text-[15px] text-gray-900 whitespace-pre-wrap leading-normal">
                                {result.body}
                            </div>

                            <div className="w-full aspect-video bg-gray-100 border-t border-b border-gray-100">
                                {result.imageBase64 ? (
                                    <img src={`data:image/png;base64,${result.imageBase64}`} alt="Ad" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                                )}
                            </div>

                            <div className="bg-gray-100/50 px-4 py-3 flex justify-between items-center border-b border-gray-100">
                                <div className="overflow-hidden pr-2">
                                    <p className="text-xs text-gray-500 uppercase tracking-wide">{productName.toLowerCase()}.com</p>
                                    <h5 className="font-bold text-[17px] text-gray-900 truncate">{result.headline}</h5>
                                </div>
                                <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md font-semibold text-sm whitespace-nowrap transition-colors">
                                    {result.cta}
                                </button>
                            </div>

                            <div className="px-4 py-1">
                                <div className="flex justify-between text-gray-500 text-sm font-semibold">
                                    <div className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                                        <span>👍</span> Like
                                    </div>
                                    <div className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                                        <span>💬</span> Comment
                                    </div>
                                    <div className="flex-1 flex items-center justify-center gap-2 py-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                                        <span>↗️</span> Share
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )}

                    {/* FACEBOOK STORY PREVIEW */}
                    {format === 'Facebook Story' && (
                        <Card className="max-w-xs mx-auto overflow-hidden !p-0 bg-gray-900 shadow-lg h-[500px] relative">
                             {/* Image Background */}
                             <div className="absolute inset-0 bg-gray-800">
                                {result.imageBase64 ? (
                                    <img src={`data:image/png;base64,${result.imageBase64}`} alt="Story" className="w-full h-full object-cover opacity-80" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-white/20">No Image</div>
                                )}
                             </div>
                             
                             {/* Header */}
                             <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold border-2 border-white">
                                    {productName.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-white font-semibold text-sm drop-shadow-md">{productName}</span>
                                <span className="text-white/70 text-xs drop-shadow-md">• Sponsored</span>
                             </div>

                             {/* Content Overlay */}
                             <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                                 <h2 className="text-white font-bold text-2xl mb-2 drop-shadow-lg text-center">{result.headline}</h2>
                                 <p className="text-white/90 text-sm text-center mb-6 drop-shadow-md">{result.body}</p>
                                 
                                 {/* Swipe Up Area */}
                                 <div className="flex flex-col items-center animate-bounce">
                                     <svg className="w-6 h-6 text-white mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                                     <span className="text-white font-bold text-sm bg-white/20 px-4 py-1 rounded-full backdrop-blur-sm">{result.cta}</span>
                                 </div>
                             </div>
                        </Card>
                    )}

                    {/* TWITTER PREVIEW */}
                    {format === 'Twitter' && (
                        <Card className="max-w-md mx-auto overflow-hidden !p-0 bg-white border border-gray-100 shadow-sm">
                             <div className="p-4 flex gap-3">
                                <div className="flex-shrink-0">
                                    <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold">
                                        {productName.charAt(0).toUpperCase()}
                                    </div>
                                </div>
                                <div className="flex-grow min-w-0">
                                    {/* Header */}
                                    <div className="flex items-center gap-1 mb-0.5 flex-wrap">
                                        <span className="font-bold text-gray-900 text-[15px]">{productName}</span>
                                        <span className="text-gray-500 text-[15px]">@{productName.toLowerCase().replace(/\s/g, '')}</span>
                                        <span className="text-gray-500">·</span>
                                        <span className="text-gray-500 text-sm">Promoted</span>
                                    </div>

                                    {/* Body */}
                                    <p className="text-gray-900 text-[15px] mb-3 whitespace-pre-wrap leading-normal">
                                        {result.headline} {result.body}
                                    </p>

                                    {/* Image Card */}
                                    <div className="rounded-2xl border border-gray-200 overflow-hidden mb-3 hover:bg-gray-50 transition-colors cursor-pointer relative">
                                        <div className="aspect-video bg-gray-100 border-b border-gray-100">
                                            {result.imageBase64 ? (
                                                <img src={`data:image/png;base64,${result.imageBase64}`} alt="Ad" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                                            )}
                                        </div>
                                        <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded">
                                            {productName.toLowerCase()}.com
                                        </div>
                                        <div className="absolute bottom-2 right-2 bg-white/90 text-black text-xs px-2 py-1 rounded font-bold">
                                            {result.cta}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex justify-between text-gray-500 max-w-xs mt-2 pr-4">
                                        <div className="flex items-center gap-1 hover:text-blue-500 cursor-pointer text-sm"><span>💬</span> 12</div>
                                        <div className="flex items-center gap-1 hover:text-green-500 cursor-pointer text-sm"><span>🔁</span> 5</div>
                                        <div className="flex items-center gap-1 hover:text-pink-500 cursor-pointer text-sm"><span>❤️</span> 48</div>
                                        <div className="flex items-center gap-1 hover:text-blue-500 cursor-pointer text-sm"><span>📊</span> 1.2K</div>
                                    </div>
                                </div>
                             </div>
                        </Card>
                    )}

                    {/* EMAIL PREVIEW */}
                    {format === 'Email' && (
                        <Card className="!p-0 overflow-hidden bg-white shadow-xl">
                            <div className="bg-gray-100 border-b border-gray-200 p-3 flex gap-2 items-center">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>
                                <div className="mx-auto text-xs text-gray-500 font-medium">New Message</div>
                            </div>
                            <div className="p-6">
                                <div className="border-b border-gray-100 pb-4 mb-4">
                                    <h3 className="text-xl font-bold text-gray-800 mb-1">{result.headline}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs">A</div>
                                        <span>From: <strong>{productName}</strong> &lt;hello@{productName.toLowerCase()}.com&gt;</span>
                                    </div>
                                </div>
                                
                                {result.imageBase64 && (
                                    <div className="w-full h-48 rounded-xl overflow-hidden mb-6 bg-gray-50">
                                         <img src={`data:image/png;base64,${result.imageBase64}`} alt="Header" className="w-full h-full object-cover" />
                                    </div>
                                )}

                                <div className="prose prose-sm text-gray-600 mb-6 whitespace-pre-line">
                                    {result.body}
                                </div>

                                <div className="text-center">
                                    <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-purple-600 transition-colors">
                                        {result.cta}
                                    </button>
                                </div>
                            </div>
                        </Card>
                    )}

                    {/* VIDEO SCRIPT PREVIEW */}
                    {format === 'Video Script' && (
                        <div className="space-y-4">
                            {/* Video Player Mockup */}
                            <div 
                                className="rounded-xl overflow-hidden bg-black shadow-2xl relative aspect-video group cursor-pointer" 
                                onClick={togglePlay}
                            >
                                {result.imageBase64 && (
                                    <div className="w-full h-full overflow-hidden relative">
                                        <img 
                                            src={`data:image/png;base64,${result.imageBase64}`} 
                                            alt="Video Thumbnail" 
                                            className={`w-full h-full object-cover will-change-transform`}
                                            style={{ 
                                                transform: isPlaying ? 'scale(1.25)' : 'scale(1)',
                                                transition: isPlaying ? 'transform 20s ease-out' : 'transform 0.5s ease-out'
                                            }} 
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none mix-blend-multiply" />
                                    </div>
                                )}
                                
                                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all transform hover:scale-110 shadow-xl border border-white/30">
                                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
                                    </div>
                                </div>

                                {isPlaying && (
                                    <div className="absolute bottom-12 left-0 right-0 text-center px-8 pointer-events-none animate-slide-up">
                                        <span className="inline-block bg-black/60 backdrop-blur-sm text-white font-display text-lg px-4 py-2 rounded-lg shadow-lg">
                                            {result.headline}
                                        </span>
                                    </div>
                                )}

                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                                    <div 
                                        className="h-full bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-75 ease-linear"
                                        style={{ width: `${progress}%` }}
                                    ></div>
                                </div>
                                
                                <div className="absolute top-4 right-4 text-white/50 text-xs font-mono uppercase tracking-widest pointer-events-none">
                                    Preview Mode
                                </div>

                                {!isPlaying && progress === 0 && (
                                     <div className="absolute bottom-3 left-3 text-white/90 text-[10px] font-mono bg-black/60 px-2 py-1 rounded backdrop-blur-sm">
                                        00:20
                                    </div>
                                )}
                            </div>

                            {/* Script Card */}
                            <Card className="font-mono text-sm bg-gray-50 border border-gray-200">
                                <div className="border-b border-gray-200 pb-2 mb-2 flex justify-between items-center">
                                    <span className="font-bold text-gray-500 uppercase tracking-widest text-xs">Script_Final_v3.txt</span>
                                    <span className="bg-gray-200 text-gray-600 text-[10px] px-2 py-1 rounded">20 Seconds</span>
                                </div>
                                <div className="space-y-4 text-gray-700">
                                    <div>
                                        <span className="text-purple-600 font-bold">[SCENE START]</span>
                                    </div>
                                    <div className="whitespace-pre-wrap leading-relaxed">
                                        {result.body}
                                    </div>
                                    <div>
                                        <span className="text-purple-600 font-bold">[SCENE END]</span>
                                    </div>
                                    <div className="pt-4 border-t border-gray-200 flex items-center gap-2">
                                        <span className="text-gray-400">CTA Overlay:</span>
                                        <span className="font-bold text-primary">{result.cta}</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}

                    {/* Publish Action */}
                    <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center p-6 glass-card rounded-2xl">
                        <div className="text-center sm:text-left">
                            <h3 className="font-bold text-gray-800">Love this ad?</h3>
                            <p className="text-xs text-gray-500">Share it with the community gallery.</p>
                        </div>
                        <button 
                            onClick={handlePublish}
                            disabled={publishStatus !== 'idle'}
                            className={`px-6 py-2 rounded-full font-bold text-white transition-all shadow-lg ${
                                publishStatus === 'published' 
                                ? 'bg-green-500 hover:bg-green-600' 
                                : 'bg-gradient-to-r from-lavender to-sky-blue hover:scale-105'
                            }`}
                        >
                            {publishStatus === 'idle' && '🚀 Publish to Gallery'}
                            {publishStatus === 'publishing' && 'Publishing...'}
                            {publishStatus === 'published' && '✨ Published!'}
                        </button>
                        {publishStatus === 'published' && (
                            <Link to="/gallery" className="text-sm font-bold text-primary hover:underline">
                                View Gallery
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Generator;