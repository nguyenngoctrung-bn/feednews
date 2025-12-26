import React, { useEffect, useState } from 'react';
import { NewsItem } from '../types';
import { Share2, Clock, User, ArrowLeft, Facebook, Twitter, Bookmark, ImageIcon } from 'lucide-react';

interface ArticleDetailProps {
  article: NewsItem;
  onBack: () => void;
  onNavigateToArticle: (article: NewsItem) => void;
  allArticles: NewsItem[];
  isSaved?: boolean;
  onToggleSave?: (item: NewsItem) => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ 
  article, 
  onBack, 
  onNavigateToArticle, 
  allArticles,
  isSaved,
  onToggleSave
}) => {
  const [mainImgError, setMainImgError] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMainImgError(false);
  }, [article.id]);

  const displayRelated = allArticles
    .filter(n => n.id !== article.id && (n.category === article.category))
    .slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-blue-900 font-black text-xs hover:text-amber-500 transition-colors uppercase tracking-widest"
            >
              <ArrowLeft size={16} /> Quay lại
            </button>
            <div className="h-5 w-px bg-gray-200"></div>
            <nav className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex flex-wrap gap-3">
              <span className="cursor-pointer hover:text-blue-900" onClick={onBack}>Trang chủ</span>
              <span>/</span>
              <span className="text-blue-900">{article.category}</span>
            </nav>
          </div>
          
          <button 
            onClick={() => onToggleSave?.(article)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
              isSaved ? 'bg-amber-400 text-blue-900 shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
            {isSaved ? 'Đã lưu checkpoint' : 'Ghim bài viết'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <article className="lg:col-span-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-10">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 mb-10 py-6 border-y border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-900 flex items-center justify-center text-white shadow-lg">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">Tác giả</p>
                  <p className="text-sm font-bold text-gray-900">{article.author || 'Ban Biên Tập VFA'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 border-l border-gray-100 pl-8">
                <Clock className="text-amber-500" size={20} />
                <div>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">Cập nhật</p>
                  <p className="text-sm font-bold text-gray-900">{article.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-auto">
                <button className="w-11 h-11 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                  <Facebook size={20} />
                </button>
                <button className="w-11 h-11 bg-blue-50 text-blue-400 rounded-xl flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all shadow-sm">
                  <Twitter size={20} />
                </button>
                <button className="w-11 h-11 bg-gray-50 text-gray-600 rounded-xl flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all shadow-sm">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <div className="mb-14 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-gray-50 aspect-video flex items-center justify-center">
              {!mainImgError ? (
                <img 
                  src={article.imageUrl} 
                  alt={article.title} 
                  decoding="async"
                  // @ts-ignore - fix for fetchPriority not being present in standard React types
                  fetchPriority="high"
                  className="w-full h-full object-cover" 
                  onError={() => setMainImgError(true)}
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-300">
                  <ImageIcon size={64} strokeWidth={1} className="opacity-40" />
                  <span className="text-xs font-black mt-4 uppercase tracking-[0.3em] opacity-30">VFA Article Media</span>
                </div>
              )}
            </div>

            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
              <div className="text-xl font-bold text-gray-700 leading-normal italic border-l-4 border-amber-400 pl-8 py-3 mb-12 bg-amber-50/30 rounded-r-2xl">
                {article.excerpt}
              </div>
              <div className="text-lg space-y-10 font-medium text-gray-700">
                <p>Nội dung chi tiết của bài viết được cập nhật liên tục để đảm bảo tính chính xác và kịp thời cho độc giả ngành Thức ăn Chăn nuôi...</p>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-12">
            <div className="sticky top-24 space-y-12">
              <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="font-black text-blue-900 uppercase text-xs mb-10 flex items-center gap-4">
                  <span className="w-1.5 h-6 bg-amber-400 rounded-full"></span> Tin cùng chuyên mục
                </h3>
                <div className="space-y-10">
                  {displayRelated.map(item => (
                    <RelatedItem key={item.id} item={item} onClick={() => onNavigateToArticle(item)} />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

// Sub-component for related items with its own error handling
const RelatedItem = ({ item, onClick }: { item: NewsItem, onClick: () => void }) => {
  const [error, setError] = useState(false);
  return (
    <div className="group cursor-pointer flex gap-5" onClick={onClick}>
      <div className="w-28 h-24 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center">
        {!error ? (
          <img 
            src={item.imageUrl} 
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" 
            alt={item.title} 
            onError={() => setError(true)}
          />
        ) : (
          <ImageIcon size={20} className="text-gray-300" />
        )}
      </div>
      <div className="flex flex-col justify-center">
        <h4 className="text-xs font-black text-gray-800 group-hover:text-blue-900 transition-colors line-clamp-3 leading-snug">{item.title}</h4>
        <p className="text-[9px] text-gray-400 mt-3 uppercase font-black tracking-widest">{item.date.split(' ')[0]}</p>
      </div>
    </div>
  );
};

export default ArticleDetail;