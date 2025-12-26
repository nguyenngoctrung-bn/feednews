
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, ChevronLeft, ChevronRight, Calendar, ImageIcon, ArrowRight } from 'lucide-react';
import { NewsItem } from '../types';

interface MediaSliderProps {
  articles: NewsItem[];
  onArticleClick: (article: NewsItem) => void;
  title?: string;
}

const MediaSlider: React.FC<MediaSliderProps> = ({ articles, onArticleClick, title = "FEED MEDIA" }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === articles.length - 1 ? 0 : prev + 1));
  }, [articles.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? articles.length - 1 : prev - 1));
  };

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(nextSlide, 7000);
    return () => clearInterval(interval);
  }, [nextSlide, isHovered]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.targetTouches[0].clientX; };
  const handleTouchMove = (e: React.TouchEvent) => { touchEndX.current = e.targetTouches[0].clientX; };
  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
    touchStartX.current = null; touchEndX.current = null;
  };

  if (articles.length === 0) return null;

  return (
    <section 
      className="relative w-full max-w-7xl mx-auto z-20 px-4 md:px-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className="relative overflow-hidden bg-[#050b18] rounded-[2.5rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)] border border-white/5"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Integrated Header - More minimal and elegant */}
        <div className="absolute top-0 left-0 right-0 z-30 flex justify-between items-center px-10 py-8 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-4">
            <span className="w-1 h-6 bg-amber-400 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.4)]"></span>
            <h2 className="text-white font-black text-xs md:text-sm uppercase tracking-[0.3em] opacity-90">
              {title}
            </h2>
          </div>
          <button className="group/all flex items-center gap-2 text-white/40 hover:text-amber-400 transition-all text-[9px] font-black uppercase tracking-[0.2em]">
            Xem tất cả <ArrowRight size={12} className="group-hover/all:translate-x-1 transition-transform" />
          </button>
        </div>

        <div 
          className="relative h-[420px] sm:h-[500px] lg:h-[620px] w-full transition-transform duration-1000 cubic-bezier(0.23, 1, 0.32, 1)"
          style={{ transform: `translateX(-${currentIndex * 100}%)`, display: 'flex' }}
        >
          {articles.map((art) => (
            <SlideItem key={art.id} art={art} onClick={() => onArticleClick(art)} />
          ))}
        </div>

        {/* Minimal Floating Controls */}
        <button 
          onClick={(e) => { e.stopPropagation(); prevSlide(); }}
          className={`absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-amber-400 text-white hover:text-blue-950 rounded-full hidden md:flex items-center justify-center backdrop-blur-xl border border-white/10 transition-all z-20 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
        >
          <ChevronLeft size={24} strokeWidth={2.5} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); nextSlide(); }}
          className={`absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/20 hover:bg-amber-400 text-white hover:text-blue-950 rounded-full hidden md:flex items-center justify-center backdrop-blur-xl border border-white/10 transition-all z-20 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
        >
          <ChevronRight size={24} strokeWidth={2.5} />
        </button>

        {/* Minimal Indicators */}
        <div className="absolute bottom-10 left-10 flex gap-2 z-20">
          {articles.map((_, idx) => (
            <button 
              key={idx} 
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }} 
              className={`h-1 rounded-full transition-all duration-700 ${
                currentIndex === idx 
                  ? 'w-12 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]' 
                  : 'w-3 bg-white/20 hover:bg-white/40'
              }`} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const SlideItem = ({ art, onClick }: { art: NewsItem, onClick: () => void }) => {
  const [error, setError] = useState(false);
  return (
    <div 
      className="min-w-full h-full relative cursor-pointer overflow-hidden group/item flex items-center justify-center bg-[#050b18]"
      onClick={onClick}
    >
      {!error ? (
        <img 
          src={art.imageUrl} 
          alt={art.title} 
          className="w-full h-full object-cover opacity-50 transition-transform duration-[12s] ease-out scale-110 group-hover/item:scale-100" 
          onError={() => setError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white/5">
          <ImageIcon size={100} strokeWidth={0.5} />
        </div>
      )}
      
      {/* Premium Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-[#050b18]/40 to-[#050b18]/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050b18]/60 via-transparent to-[#050b18]/60" />
      
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-10 sm:px-20 lg:px-40">
        {/* Subtle Feature Badge */}
        <div className="mb-10 overflow-hidden">
          <div className="bg-amber-400 text-blue-950 font-black text-[9px] px-4 py-1.5 rounded-full uppercase tracking-[0.3em] shadow-xl animate-in fade-in slide-in-from-bottom-2 duration-700">
            Nổi bật
          </div>
        </div>
        
        {/* Minimal Glass Play Button */}
        <div className="relative mb-12 group/play">
          <div className="absolute inset-[-15px] bg-amber-400/20 rounded-full blur-xl opacity-0 group-hover/play:opacity-100 transition-opacity duration-500"></div>
          <div className="w-24 h-24 sm:w-28 sm:h-28 bg-white/5 backdrop-blur-2xl rounded-full flex items-center justify-center border border-white/10 shadow-2xl transition-all duration-700 group-hover/play:scale-110 group-hover/play:bg-white/10">
            <div className="w-16 h-16 sm:w-18 sm:h-18 bg-amber-400/90 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.3)] transition-transform group-hover/play:rotate-[360deg] duration-1000">
              <Play size={32} className="text-blue-950 fill-blue-950 ml-1.5" />
            </div>
          </div>
        </div>

        {/* Content Section - Refined Typography */}
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.1] mb-10 drop-shadow-2xl tracking-tighter">
            {art.title}
          </h2>
          
          <div className="flex justify-center items-center gap-6 opacity-60">
            <div className="flex items-center gap-3 text-white text-[10px] sm:text-xs font-black uppercase tracking-[0.25em]">
              <Calendar size={14} className="text-amber-400" /> 
              <span>{art.date.split(' ')[0]}</span>
              <span className="w-1 h-1 bg-white/40 rounded-full mx-1"></span>
              <span className="text-amber-400/80">{art.category}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaSlider;
