
import React from 'react';
import { Search, Clock, Globe, Loader2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { SiteConfig } from '../types';

interface HeaderProps {
  config: SiteConfig;
  currentLanguage: 'vi' | 'en';
  onLanguageChange: (lang: 'vi' | 'en') => void;
  isTranslating?: boolean;
}

const Header: React.FC<HeaderProps> = ({ config, currentLanguage, onLanguageChange, isTranslating }) => {
  const currentDateVi = new Date().toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric'
  });

  const currentDateEn = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="bg-white border-b border-gray-100 relative z-30">
      {/* Top Utility Bar */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center max-w-7xl">
          <div className="flex items-center gap-4 text-[11px] font-semibold text-gray-500">
            <span className="flex items-center gap-1.5 border-r border-gray-200 pr-4">
              <Clock size={12} className="text-blue-900" />
              {currentLanguage === 'vi' ? currentDateVi : currentDateEn}
            </span>
            <span className="hidden sm:inline-block text-gray-400 font-medium uppercase tracking-wider">
              {currentLanguage === 'vi' ? 'Hệ sinh thái thông tin ngành thức ăn chăn nuôi' : 'Animal Feed Information Ecosystem'}
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 border-r border-gray-200 pr-4">
              {isTranslating ? (
                <Loader2 size={12} className="text-amber-500 animate-spin" />
              ) : (
                <Globe size={12} className="text-gray-400" />
              )}
              <button 
                onClick={() => onLanguageChange('vi')}
                disabled={isTranslating}
                className={`text-[10px] font-black transition-colors ${currentLanguage === 'vi' ? 'text-blue-900 underline' : 'text-gray-400 hover:text-blue-900'}`}
              >
                VI
              </button>
              <span className="text-gray-300 text-[10px]">|</span>
              <button 
                onClick={() => onLanguageChange('en')}
                disabled={isTranslating}
                className={`text-[10px] font-black transition-colors ${currentLanguage === 'en' ? 'text-blue-900 underline' : 'text-gray-400 hover:text-blue-900'}`}
              >
                EN
              </button>
            </div>
            <div className="hidden md:flex relative group">
              <input 
                type="text" 
                placeholder={currentLanguage === 'vi' ? "Tìm kiếm..." : "Search..."} 
                className="bg-white border border-gray-200 rounded-full px-4 py-1.5 w-40 lg:w-48 focus:outline-none focus:ring-2 focus:ring-blue-900/10 focus:border-blue-900 text-[11px] transition-all" 
              />
              <Search className="absolute right-3 top-2 text-gray-400" size={12} />
            </div>
          </div>
        </div>
      </div>

      {/* Main Branding Header */}
      <div className="container mx-auto px-4 py-6 lg:py-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Logo & Name Section */}
          <div className="flex items-center gap-6 lg:gap-8 flex-shrink-0">
            <a href="/" className="block transform hover:scale-105 transition-transform duration-300">
              <div className="w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28">
                <img 
                  src={config.logoUrl} 
                  alt="VFA Logo" 
                  width="112"
                  height="112"
                  decoding="async"
                  // @ts-ignore
                  fetchpriority="high"
                  className="w-full h-full object-contain" 
                />
              </div>
            </a>
            
            <div className="flex flex-col">
              <span className="text-blue-800 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] block mb-1">
                {currentLanguage === 'vi' ? 'Tạp chí điện tử' : 'E-Magazine'}
              </span>
              <h1 className="text-blue-900 text-2xl md:text-3xl lg:text-4xl font-black leading-none tracking-tighter uppercase italic">
                {currentLanguage === 'vi' ? (
                  <>THỨC ĂN CHĂN NUÔI<br /><span className="not-italic text-blue-800">VIỆT NAM</span></>
                ) : (
                  <>VIETNAM ANIMAL<br /><span className="not-italic text-blue-800">FEED INDUSTRY</span></>
                )}
              </h1>
            </div>
          </div>

          {/* Ad Section */}
          <div className="w-full lg:w-auto flex-grow flex justify-center lg:justify-end">
             <div className="relative w-full max-w-[620px] h-[90px] bg-gradient-to-br from-gray-50/80 to-blue-50/30 border border-blue-100/50 rounded-2xl overflow-hidden group cursor-pointer flex items-center justify-center transition-all duration-500 hover:border-amber-400/50 hover:shadow-[0_10px_30px_-10px_rgba(30,58,138,0.15)]">
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 p-2">
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-blue-900/5 rounded-full border border-blue-900/10">
                    <Sparkles size={8} className="text-amber-500 animate-pulse" />
                    <span className="text-[7px] text-blue-900 font-black uppercase tracking-widest">
                      {currentLanguage === 'vi' ? 'Vị trí ưu tiên' : 'Premium Slot'}
                    </span>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex items-center gap-6 px-8">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-200 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-500 border border-gray-100">
                    <ImageIcon size={24} strokeWidth={1.5} />
                  </div>
                  
                  <div className="flex flex-col">
                     <p className="text-gray-500 text-[12px] md:text-[13px] font-bold leading-tight group-hover:text-blue-900 transition-colors">
                      {currentLanguage === 'vi' ? 'Đặt quảng cáo thương hiệu tại đây' : 'Place your brand advertisement here'}
                     </p>
                     <div className="flex items-center gap-3 mt-1.5">
                        <span className="text-blue-900/30 text-[9px] font-black uppercase tracking-tighter">
                          Standard: 728 x 90 px
                        </span>
                        <div className="h-1 w-1 rounded-full bg-amber-400"></div>
                        <span className="text-amber-600/60 text-[9px] font-bold uppercase tracking-widest">
                          {currentLanguage === 'vi' ? 'Liên hệ ngay' : 'Contact us'}
                        </span>
                     </div>
                  </div>
                </div>

                {/* Animated Shine Effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shine-fast" />
             </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shine-fast { 
          0% { left: -100%; } 
          100% { left: 150%; } 
        }
        .animate-shine-fast { animation: shine-fast 1s ease-in-out forwards; }
      `}</style>
    </header>
  );
};

export default Header;
