
import React, { useState, useEffect, useRef } from 'react';

interface AdBannerProps {
  imageUrl: string;
  title: string;
  subtitle: string;
  ctaText: string;
  link?: string;
}

const AdBanner: React.FC<AdBannerProps> = ({ imageUrl, title, subtitle, ctaText, link = "#" }) => {
  const [scrollY, setScrollY] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bannerRef.current) {
        const rect = bannerRef.current.getBoundingClientRect();
        // Calculate relative position to viewport
        const offset = rect.top;
        setScrollY(offset);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate parallax offset - limited to small movement for subtlety
  const parallaxOffset = scrollY * 0.08;

  return (
    <div className="w-full flex flex-col items-center" ref={bannerRef}>
      <div className="w-full flex justify-between items-end mb-1 px-1">
        <span className="text-[9px] text-gray-400 uppercase font-black tracking-[0.2em]">Quảng cáo đối tác</span>
      </div>
      <a href={link} className="relative w-full h-32 md:h-44 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer border border-gray-100">
        {/* Parallax Background Image */}
        <div 
          className="absolute inset-0 w-full h-[140%] -top-[20%] transition-transform duration-100 ease-out will-change-transform"
          style={{ transform: `translateY(${parallaxOffset}px)` }}
        >
          <img 
            src={imageUrl} 
            className="w-full h-full object-cover" 
            alt="Ad background"
          />
        </div>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/40 to-transparent flex items-center">
          <div className="px-8 md:px-16 max-w-2xl relative z-10">
            <h4 className="text-white text-xl md:text-2xl font-black mb-1 uppercase tracking-tight leading-none transform transition-transform duration-700 group-hover:translate-x-2">{title}</h4>
            <p className="text-blue-100 text-xs md:text-sm font-medium mb-4 line-clamp-1 opacity-80">{subtitle}</p>
            <div className="inline-block bg-amber-400 text-blue-900 text-[10px] font-black uppercase px-6 py-2.5 rounded-full transition-all group-hover:bg-white group-hover:scale-105">
              {ctaText}
            </div>
          </div>
        </div>
        
        {/* Animated Shine Effect */}
        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" />
      </a>
      <style>{`@keyframes shine { 100% { left: 125%; } } .animate-shine { animation: shine 1.2s; }`}</style>
    </div>
  );
};

export default AdBanner;
