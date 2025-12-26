
import { NewsItem, Category, AdItem, SiteConfig } from './types';
import { 
  MAIN_FEATURED, 
  MARKET_NEWS, 
  SIDEBAR_NEWS, 
  MARKET_NEWS as MARKET_NEWS_DATA, 
  INT_COOP_NEWS,
  SOCIAL_SECURITY_NEWS,
  CONFERENCE_NEWS,
  GREEN_BUSINESS_NEWS,
  FEED_DIGITAL_NEWS,
  SCIENCE_NEWS,
  VIDEO_NEWS,
  CATEGORIES
} from './data';

const KEYS = {
  ARTICLES: 'vfa_articles',
  MENU: 'vfa_menu',
  ADS: 'vfa_ads',
  CONFIG: 'vfa_config'
};

// Initial Config Data
const DEFAULT_CONFIG: SiteConfig = {
  siteName: 'Tạp chí điện tử Thức ăn chăn nuôi Việt Nam',
  slogan: 'CƠ QUAN CỦA HIỆP HỘI THỨC ĂN CHĂN NUÔI VIỆT NAM (VFA)',
  logoUrl: 'https://hiephoithucanchannuoi.vn/upload/ICON/HH%20X%20Duong.png',
  address: 'Trụ sở văn phòng đại diện tại Tỉnh Bắc Ninh',
  phone: '(024) 1234 5678',
  email: 'toasoan@thucanchannuoi.vn',
  editorInChief: 'Ban Biên Tập VFA',
  license: 'Số 123/GP-BTTTT cấp ngày 01/01/2024',
  socialLinks: {
    facebook: '#',
    twitter: '#',
    youtube: '#'
  }
};

const DEFAULT_ADS: AdItem[] = [
  {
    id: 'ad-1',
    title: 'Giải pháp Dinh dưỡng Toàn diện',
    subtitle: 'Nâng cao năng suất chăn nuôi với công nghệ chuẩn quốc tế từ Châu Âu.',
    imageUrl: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=1200&auto=format&fit=crop',
    ctaText: 'Tìm hiểu thêm',
    link: '#',
    position: 'middle',
    active: true
  }
];

export const ArticleService = {
  getAll: async (): Promise<NewsItem[]> => {
    const stored = localStorage.getItem(KEYS.ARTICLES);
    if (!stored) {
      const initial = [MAIN_FEATURED, ...MARKET_NEWS_DATA, ...SIDEBAR_NEWS, ...INT_COOP_NEWS, ...SOCIAL_SECURITY_NEWS, ...CONFERENCE_NEWS, ...GREEN_BUSINESS_NEWS, ...FEED_DIGITAL_NEWS, ...SCIENCE_NEWS, ...VIDEO_NEWS];
      localStorage.setItem(KEYS.ARTICLES, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(stored);
  },
  create: async (article: Omit<NewsItem, 'id' | 'date'>): Promise<NewsItem> => {
    const articles = await ArticleService.getAll();
    const newArticle = { ...article, id: `art-${Date.now()}`, date: new Date().toLocaleString('vi-VN') };
    localStorage.setItem(KEYS.ARTICLES, JSON.stringify([newArticle, ...articles]));
    return newArticle;
  },
  delete: async (id: string) => {
    const articles = await ArticleService.getAll();
    localStorage.setItem(KEYS.ARTICLES, JSON.stringify(articles.filter(a => a.id !== id)));
  }
};

export const MenuService = {
  get: async (): Promise<Category[]> => {
    const stored = localStorage.getItem(KEYS.MENU);
    if (!stored) {
      localStorage.setItem(KEYS.MENU, JSON.stringify(CATEGORIES));
      return CATEGORIES;
    }
    return JSON.parse(stored);
  },
  update: async (menu: Category[]) => {
    localStorage.setItem(KEYS.MENU, JSON.stringify(menu));
  }
};

export const AdService = {
  getAll: async (): Promise<AdItem[]> => {
    const stored = localStorage.getItem(KEYS.ADS);
    if (!stored) {
      localStorage.setItem(KEYS.ADS, JSON.stringify(DEFAULT_ADS));
      return DEFAULT_ADS;
    }
    return JSON.parse(stored);
  },
  update: async (ads: AdItem[]) => {
    localStorage.setItem(KEYS.ADS, JSON.stringify(ads));
  }
};

export const ConfigService = {
  get: async (): Promise<SiteConfig> => {
    const stored = localStorage.getItem(KEYS.CONFIG);
    if (!stored) {
      localStorage.setItem(KEYS.CONFIG, JSON.stringify(DEFAULT_CONFIG));
      return DEFAULT_CONFIG;
    }
    return JSON.parse(stored);
  },
  update: async (config: SiteConfig) => {
    localStorage.setItem(KEYS.CONFIG, JSON.stringify(config));
  }
};
