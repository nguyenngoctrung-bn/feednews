
import React, { useState } from 'react';
import { NewsItem } from '../types';
import { Bookmark, ImageIcon } from 'lucide-react';

interface NewsCardProps {
  item: NewsItem;
  horizontal?: boolean;
  onClick?: () => void;
  onToggleSave?: (e: React.MouseEvent, item: NewsItem) => void;
  isSaved?: boolean;
  isPriority?: boolean;
}

const NewsCard: React.FC<NewsCardProps> = ({ 
  item, 
  horizontal = false, 
  onClick, 
  onToggleSave, 
  isSaved,
  isPriority = false 
}) => {
  const [imgError, setImgError] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    if (onToggleSave) {
      onToggleSave(e, item);
    }
  };

  if (horizontal) {
    return (
      <div 
        className="flex gap-4 group cursor-pointer border-b border-gray-50 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0 relative items-start"
        onClick={onClick}
      >
        <div className="w-20 h-20 md:w-24 md:h-24 shrink-0 overflow-hidden rounded-xl relative bg-gray-100 border border-gray-100 shadow-sm flex items-center justify-center">
          {!imgError ? (
            <img 
              src={item.imageUrl} 
              alt={item.title} 
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transform transition-all duration-700 ease-out group-hover:scale-110 group-hover:brightness-110"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-300">
              <ImageIcon size={20} strokeWidth={1.5} />
              <span className="text-[8px] font-bold mt-1 uppercase opacity-50">No Image</span>
            </div>
          )}
          <button 
            onClick={handleSave}
            className={`absolute top-1 right-1 p-1 rounded-full backdrop-blur-md transition-all z-10 ${
              isSaved ? 'bg-amber-400 text-blue-900 shadow-md scale-105' : 'bg-black/10 text-white hover:bg-black/30'
            }`}
          >
            <Bookmark size={10} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="flex flex-col flex-grow min-w-0 pt-0.5">
          <h3 className="text-[13px] md:text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-blue-800 transition-colors mb-2">
            {item.title}
          </h3>
          <div className="mt-auto flex items-center gap-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{item.date.split(' ')[0]}</p>
            <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
            <span className="text-[9px] font-black text-blue-900/40 uppercase tracking-widest truncate">{item.category}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group cursor-pointer relative" onClick={onClick}>
      <div className="overflow-hidden mb-4 aspect-video bg-gray-100 rounded-2xl relative shadow-md border border-gray-50 flex items-center justify-center">
        {!imgError ? (
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            loading={isPriority ? "eager" : "lazy"}
            decoding="async"
            // @ts-ignore
            fetchpriority={isPriority ? "high" : "auto"}
            className="w-full h-full object-cover transform transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-105" 
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-300">
            <ImageIcon size={48} strokeWidth={1} className="opacity-40" />
            <span className="text-[10px] font-black mt-2 uppercase tracking-widest opacity-30">VFA News Image</span>
          </div>
        )}
        <button 
          onClick={handleSave}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all z-10 ${
            isSaved ? 'bg-amber-400 text-blue-900 shadow-xl scale-110' : 'bg-black/20 text-white hover:bg-black/40'
          }`}
        >
          <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="px-1">
        <h3 className="text-lg md:text-xl font-black text-gray-900 line-clamp-2 leading-tight group-hover:text-blue-800 transition-colors">
          {item.title}
        </h3>
        {item.excerpt && (
          <p className="text-sm text-gray-600 line-clamp-3 mt-3 leading-relaxed font-medium">
            {item.excerpt}
          </p>
        )}
        <div className="flex items-center gap-3 mt-4">
          <p className="text-[11px] text-blue-900/60 font-black uppercase tracking-widest">{item.date}</p>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
