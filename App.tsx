
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import NewsCard from './components/NewsCard';
import SectionHeader from './components/SectionHeader';
import MarketSection from './components/MarketSection';
import MediaSlider from './components/MediaSlider';
import GeminiSummarizer from './components/GeminiSummarizer';
import AdBanner from './components/AdBanner';
import Footer from './components/Footer';
import ArticleDetail from './components/ArticleDetail';
import AssociationMembers from './components/AssociationMembers';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { ChevronRight, Bookmark, X, Trash2, ArrowRight, Loader2 } from 'lucide-react';
import { NewsItem, SiteConfig, Category } from './types';
import { GoogleGenAI, Type } from '@google/genai';
import { 
  CATEGORIES, 
  MAIN_FEATURED, 
  SIDEBAR_NEWS, 
  MARKET_NEWS, 
  INT_COOP_NEWS, 
  SOCIAL_SECURITY_NEWS, 
  CONFERENCE_NEWS, 
  GREEN_BUSINESS_NEWS, 
  FEED_DIGITAL_NEWS, 
  SCIENCE_NEWS, 
  VIDEO_NEWS 
} from './data';

// Helper component for scroll reveal
const ScrollReveal: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const domRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });
    
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={domRef} className={`reveal ${className}`}>
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);
  const [savedArticles, setSavedArticles] = useState<NewsItem[]>([]);
  const [isCheckpointOpen, setIsCheckpointOpen] = useState(false);
  
  // Admin State
  const [isAdminView, setIsAdminView] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Translation States
  const [language, setLanguage] = useState<'vi' | 'en'>('vi');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedConfig, setTranslatedConfig] = useState<SiteConfig | null>(null);
  const [translatedCategories, setTranslatedCategories] = useState<Category[]>(CATEGORIES);
  const [translatedArticles, setTranslatedArticles] = useState<NewsItem[]>([]);

  const defaultAllArticles: NewsItem[] = [
    MAIN_FEATURED,
    ...SIDEBAR_NEWS,
    ...MARKET_NEWS,
    ...INT_COOP_NEWS,
    ...SOCIAL_SECURITY_NEWS,
    ...CONFERENCE_NEWS,
    ...GREEN_BUSINESS_NEWS,
    ...FEED_DIGITAL_NEWS,
    ...SCIENCE_NEWS,
    ...VIDEO_NEWS
  ];

  const defaultConfig: SiteConfig = {
    siteName: 'Tạp chí điện tử Thức ăn chăn nuôi Việt Nam',
    slogan: 'CƠ QUAN CỦA HIỆP HỘI THỨC ĂN CHĂN NUÔI VIỆT NAM (VFA)',
    logoUrl: 'https://hiephoithucanchannuoi.vn/upload/ICON/HH%20X%20Duong.png',
    address: 'Trụ sở văn phòng đại diện tại Tỉnh Bắc Ninh',
    phone: '(024) 1234 5678',
    email: 'toasoan@thucanchannuoi.vn',
    editorInChief: 'Ban Biên Tập VFA',
    license: 'Số 123/GP-BTTTT cấp ngày 01/01/2024',
    socialLinks: { facebook: '#', twitter: '#', youtube: '#' }
  };

  useEffect(() => {
    const saved = localStorage.getItem('vfa_checkpoints');
    if (saved) {
      setSavedArticles(JSON.parse(saved));
    }
  }, []);

  const performTranslation = useCallback(async (targetLang: 'vi' | 'en') => {
    if (targetLang === 'vi') {
      setTranslatedConfig(null);
      setTranslatedCategories(CATEGORIES);
      setTranslatedArticles([]);
      return;
    }

    setIsTranslating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const translationPrompt = `Translate the following Vietnamese data to English. Return ONLY JSON: ${JSON.stringify(defaultConfig)} and categories: ${JSON.stringify(CATEGORIES)}`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: translationPrompt,
        config: { responseMimeType: "application/json" }
      });
      const result = JSON.parse(response.text || '{}');
      if (result.config) setTranslatedConfig({ ...defaultConfig, ...result.config });
      if (result.categories) setTranslatedCategories(result.categories);
    } catch (error) {
      console.error('Translation failed:', error);
      setLanguage('vi');
    } finally {
      setIsTranslating(false);
    }
  }, []);

  const handleLanguageChange = (lang: 'vi' | 'en') => {
    if (lang === language) return;
    setLanguage(lang);
    performTranslation(lang);
  };

  const toggleSaveArticle = (e: React.MouseEvent | null, article: NewsItem) => {
    if (e) e.stopPropagation();
    const isSaved = savedArticles.some(a => a.id === article.id);
    const newSaved = isSaved ? savedArticles.filter(a => a.id !== article.id) : [article, ...savedArticles];
    setSavedArticles(newSaved);
    localStorage.setItem('vfa_checkpoints', JSON.stringify(newSaved));
  };

  const handleBackToHome = () => {
    setSelectedArticle(null);
    setIsAdminView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentConfig = translatedConfig || defaultConfig;
  const currentCategories = translatedCategories;
  const currentAllArticles = language === 'en' && translatedArticles.length > 0 ? translatedArticles : defaultAllArticles;

  const mainFeatured = currentAllArticles[0];
  const middleFeatured = currentAllArticles.slice(1, 6);
  const instructionDocs = currentAllArticles.slice(1, 5);

  // CMS View Logic
  if (isAdminView) {
    if (isLoggedIn) {
      return (
        <AdminDashboard 
          onLogout={() => { setIsLoggedIn(false); setIsAdminView(false); }} 
          onDataChange={() => { /* Data handling is local in this demo */ }} 
        />
      );
    }
    return (
      <AdminLogin 
        onLoginSuccess={() => setIsLoggedIn(true)} 
        onBackToMagazine={() => setIsAdminView(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f5f9]">
      <div className="relative z-40 bg-white">
        <Header 
          config={currentConfig} 
          currentLanguage={language} 
          onLanguageChange={handleLanguageChange}
          isTranslating={isTranslating}
        />
      </div>
      
      <Navbar categories={currentCategories} onHomeClick={handleBackToHome} />
      
      <div className="fixed bottom-8 right-8 z-[100]">
        <button 
          onClick={() => setIsCheckpointOpen(!isCheckpointOpen)}
          className={`relative w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-90 ${
            isCheckpointOpen ? 'bg-red-500 text-white' : 'bg-blue-900 text-white hover:bg-amber-400 hover:text-blue-900'
          }`}
        >
          {isCheckpointOpen ? <X size={24} /> : <Bookmark size={24} />}
          {savedArticles.length > 0 && !isCheckpointOpen && (
            <span className="absolute -top-1 -right-1 bg-amber-400 text-blue-900 text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-bounce">
              {savedArticles.length}
            </span>
          )}
        </button>
      </div>

      {selectedArticle ? (
        <div className="relative z-30 bg-white shadow-2xl animate-in fade-in slide-in-from-bottom-10 duration-700">
          <ArticleDetail 
            article={selectedArticle} 
            onBack={handleBackToHome}
            onNavigateToArticle={setSelectedArticle}
            allArticles={currentAllArticles}
            isSaved={savedArticles.some(a => a.id === selectedArticle.id)}
            onToggleSave={(art) => toggleSaveArticle(null, art)}
          />
        </div>
      ) : (
        <>
          <div className="relative">
            <ScrollReveal>
              <main className="relative z-10 container mx-auto px-4 py-12 max-w-7xl bg-white shadow-xl mt-8 rounded-2xl border border-gray-100">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
                  <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="md:col-span-2 group cursor-pointer relative">
                      <NewsCard 
                        item={mainFeatured} 
                        isPriority={true}
                        onClick={() => setSelectedArticle(mainFeatured)}
                        onToggleSave={toggleSaveArticle}
                        isSaved={savedArticles.some(a => a.id === mainFeatured.id)}
                      />
                    </div>
                    <div className="space-y-0 divide-y divide-gray-50 border-l border-gray-100 pl-8 hidden md:block">
                      {middleFeatured.map(art => (
                        <NewsCard 
                          key={art.id}
                          item={art}
                          horizontal
                          onClick={() => setSelectedArticle(art)}
                          onToggleSave={toggleSaveArticle}
                          isSaved={savedArticles.some(a => a.id === art.id)}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-3">
                    <div className="bg-blue-50/50 rounded-2xl p-6 border-t-4 border-blue-900 shadow-sm h-full">
                      <h3 className="text-blue-900 font-black text-[13px] uppercase tracking-tight mb-8 flex items-center justify-between border-b border-blue-100 pb-4">
                        {language === 'vi' ? 'Tài liệu hướng dẫn' : 'Guideline Documents'}
                      </h3>
                      <div className="space-y-5">
                        {instructionDocs.map(doc => (
                          <div key={doc.id} className="flex gap-4 group cursor-pointer relative" onClick={() => setSelectedArticle(doc)}>
                            <div className="w-16 h-12 shrink-0 overflow-hidden bg-gray-200 rounded-lg relative">
                               <img 
                                src={doc.imageUrl} 
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                               />
                            </div>
                            <h4 className="text-[11px] font-bold text-gray-800 group-hover:text-blue-900 leading-tight line-clamp-2">{doc.title}</h4>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <GeminiSummarizer articles={currentAllArticles.slice(0, 8)} />
              </main>
            </ScrollReveal>

            <div className="mt-16 space-y-16">
              {currentCategories.map((cat) => {
                const catArts = currentAllArticles.filter(a => 
                  a.category === cat.name || (cat.subItems && cat.subItems.includes(a.category))
                );
                if (catArts.length === 0) return null;

                return (
                  <ScrollReveal key={cat.id}>
                    {cat.id === 'market' ? (
                      <div className="relative z-10 container mx-auto px-4 max-w-7xl bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
                        <MarketSection articles={catArts} onArticleClick={setSelectedArticle} />
                      </div>
                    ) : cat.id === 'media' ? (
                      <div className="relative z-30 w-full group py-8">
                        <MediaSlider articles={catArts} onArticleClick={setSelectedArticle} title={cat.name} />
                      </div>
                    ) : (
                      <>
                        {cat.id === 'feed-movement' && (
                          <div className="relative z-10 container mx-auto px-4 max-w-7xl mb-16">
                            <AdBanner 
                              imageUrl="https://images.unsplash.com/photo-1558444458-5f75bc20916c?q=80&w=1200&auto=format&fit=crop" 
                              title={language === 'vi' ? "Feedtech 4.0 - Chuyển đổi số" : "Feedtech 4.0 - Digital"}
                              subtitle={language === 'vi' ? "Giải pháp ERP chuyên dụng." : "Specialized ERP solutions."}
                              ctaText={language === 'vi' ? "Khám phá ngay" : "Explore now"}
                            />
                          </div>
                        )}
                        <section className="relative z-10 container mx-auto px-4 max-w-7xl bg-white p-12 rounded-2xl shadow-xl border border-gray-100">
                          <SectionHeader title={cat.name} onViewAll={() => {}} />
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8">
                            <NewsCard item={catArts[0]} onClick={() => setSelectedArticle(catArts[0])} onToggleSave={toggleSaveArticle} isSaved={savedArticles.some(a => a.id === catArts[0].id)} />
                            <div className="space-y-0 divide-y divide-gray-100">
                              {catArts.slice(1, 5).map(art => (
                                <NewsCard key={art.id} item={art} horizontal onClick={() => setSelectedArticle(art)} onToggleSave={toggleSaveArticle} isSaved={savedArticles.some(a => a.id === art.id)} />
                              ))}
                            </div>
                          </div>
                        </section>
                      </>
                    )}
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal className="relative z-10 container mx-auto px-4 max-w-7xl mt-16 mb-16">
              <AdBanner 
                imageUrl="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=1200&auto=format&fit=crop" 
                title={language === 'vi' ? "Dinh dưỡng Toàn diện" : "Full Nutrition"}
                subtitle={language === 'vi' ? "Nâng cao năng suất chăn nuôi." : "Enhancing productivity."}
                ctaText={language === 'vi' ? "Tìm hiểu thêm" : "Learn more"}
              />
            </ScrollReveal>
            
            <div className="mt-16 mb-0">
              <AssociationMembers />
            </div>
          </div>
        </>
      )}

      <div className="relative z-40">
        <Footer 
          config={currentConfig} 
          categories={currentCategories} 
          onAdminClick={() => setIsAdminView(true)}
        />
      </div>
    </div>
  );
};

export default App;
