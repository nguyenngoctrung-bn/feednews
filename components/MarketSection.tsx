
import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, TrendingDown, Minus, ImageIcon } from 'lucide-react';
import { NewsItem } from '../types';
import { RAW_MATERIAL_PRICES } from '../data';
import SectionHeader from './SectionHeader';

interface MarketSectionProps {
  articles: NewsItem[];
  onArticleClick: (article: NewsItem) => void;
}

const MarketSection: React.FC<MarketSectionProps> = ({ articles, onArticleClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="border-t-2 border-gray-100 pt-6">
      <SectionHeader title="THỊ TRƯỜNG 24/7" onViewAll={() => {}} />

      {/* PRICE BANNER */}
      <div className="bg-[#1a3673] text-white rounded-xl mb-8 overflow-hidden flex items-center shadow-lg border border-blue-800/50">
        <div className="bg-[#ffc107] text-[#1a3673] font-black text-[11px] px-8 py-4 uppercase shrink-0 z-10 shadow-[4px_0_10px_rgba(0,0,0,0.3)]">
          Giá nguyên liệu hôm nay
        </div>
        
        <div className="flex-grow overflow-hidden relative h-full">
          <div className="flex animate-marquee whitespace-nowrap py-3.5 items-center">
            {[...RAW_MATERIAL_PRICES, ...RAW_MATERIAL_PRICES, ...RAW_MATERIAL_PRICES].map((item, idx) => (
              <div key={idx} className="inline-flex items-center gap-2 px-8 border-r border-white/10 last:border-0">
                <span className="text-[11px] font-black uppercase tracking-tighter text-white/90">
                  {item.name}:
                </span>
                <span className="text-sm font-black text-[#ffc107]">
                  {item.price} <span className="text-[10px] font-bold text-white/70">đ/kg</span>
                </span>
                
                <div className={`flex items-center gap-1 text-[10px] font-black ml-1 ${
                  item.trend === 'up' ? 'text-green-400' : item.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                }`}>
                  {item.trend === 'up' ? <TrendingUp size={14} strokeWidth={3} /> : item.trend === 'down' ? <TrendingDown size={14} strokeWidth={3} /> : <Minus size={14} strokeWidth={3} />}
                  <span className="tracking-tighter">
                    {item.trend === 'up' ? `++${item.change}` : item.change !== '0' ? `${item.change}` : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NEWS SLIDER */}
      <div className="relative group">
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory py-2"
        >
          {articles.map((art) => (
            <MarketCard key={art.id} art={art} onClick={() => onArticleClick(art)} />
          ))}
        </div>

        <button 
          onClick={() => scroll('left')}
          className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-blue-900 opacity-0 group-hover:opacity-100 transition-opacity z-10 border border-gray-100 hover:bg-blue-900 hover:text-white"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white shadow-xl rounded-full flex items-center justify-center text-blue-900 opacity-0 group-hover:opacity-100 transition-opacity z-10 border border-gray-100 hover:bg-blue-900 hover:text-white"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

// Internal component for Market Card to manage its own image error state
const MarketCard = ({ art, onClick }: { art: NewsItem, onClick: () => void }) => {
  const [error, setError] = useState(false);
  return (
    <div 
      className="min-w-[280px] md:min-w-[320px] lg:min-w-[380px] snap-start group/card cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl mb-3 shadow-sm border border-gray-50 bg-gray-50 flex items-center justify-center">
        {!error ? (
          <img 
            src={art.imageUrl} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" 
            alt={art.title} 
            onError={() => setError(true)}
          />
        ) : (
          <ImageIcon size={32} className="text-gray-300 opacity-50" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity flex items-end p-4">
           <button className="bg-amber-400 text-blue-900 font-black text-[10px] px-4 py-2 rounded-full uppercase shadow-lg">Chi tiết</button>
        </div>
      </div>
      <h3 className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover/card:text-blue-900 transition-colors">
        {art.title}
      </h3>
      <div className="flex items-center justify-between mt-2">
         <p className="text-[10px] text-gray-400 font-medium">{art.date}</p>
         <span className="text-[9px] font-black text-blue-900/40 uppercase tracking-widest">{art.category}</span>
      </div>
    </div>
  );
};

export default MarketSection;
