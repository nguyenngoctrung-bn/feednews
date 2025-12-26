
export interface NewsItem {
  id: string;
  title: string;
  excerpt?: string;
  content?: string;
  imageUrl: string;
  date: string;
  category: string;
  author?: string;
}

export interface Category {
  id: string;
  name: string;
  subItems?: string[];
}

export interface AdItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  link: string;
  position: 'top' | 'middle' | 'bottom';
  active: boolean;
}

export interface SiteConfig {
  siteName: string;
  slogan: string;
  logoUrl: string;
  address: string;
  phone: string;
  email: string;
  editorInChief: string;
  license: string;
  socialLinks: {
    facebook: string;
    twitter: string;
    youtube: string;
  };
}
