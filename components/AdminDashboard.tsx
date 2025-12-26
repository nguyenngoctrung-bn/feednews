
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, FileText, Menu as MenuIcon, Image as ImageIcon, Settings, 
  LogOut, Plus, Trash2, CheckCircle2, X, Loader2, Save, Globe, Info
} from 'lucide-react';
import { NewsItem, Category, AdItem, SiteConfig } from '../types';
import { ArticleService, MenuService, AdService, ConfigService } from '../api';

interface AdminDashboardProps {
  onLogout: () => void;
  onDataChange: () => void;
}

type Tab = 'articles' | 'menu' | 'ads' | 'config';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout, onDataChange }) => {
  const [activeTab, setActiveTab] = useState<Tab>('articles');
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Data States
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [menu, setMenu] = useState<Category[]>([]);
  const [ads, setAds] = useState<AdItem[]>([]);
  const [config, setConfig] = useState<SiteConfig | null>(null);

  // Form States
  const [articleForm, setArticleForm] = useState({ title: '', category: '', imageUrl: '', excerpt: '', content: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadAllData = async () => {
    setLoading(true);
    const [arts, mnu, advert, cfg] = await Promise.all([
      ArticleService.getAll(),
      MenuService.get(),
      AdService.getAll(),
      ConfigService.get()
    ]);
    setArticles(arts);
    setMenu(mnu);
    setAds(advert);
    setConfig(cfg);
    if (mnu.length > 0) setArticleForm(prev => ({ ...prev, category: mnu[0].name }));
    setLoading(false);
  };

  useEffect(() => { loadAllData(); }, []);

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config) return;
    setIsSubmitting(true);
    await ConfigService.update(config);
    setIsSubmitting(false);
    alert('Cập nhật cấu hình thành công!');
    onDataChange();
  };

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await ArticleService.create(articleForm);
    setIsModalOpen(false);
    await loadAllData();
    onDataChange();
    setIsSubmitting(false);
  };

  const handleDeleteArticle = async (id: string) => {
    if (confirm('Xóa bài viết này?')) {
      await ArticleService.delete(id);
      await loadAllData();
      onDataChange();
    }
  };

  const updateMenuItem = (index: number, field: string, value: any) => {
    const newMenu = [...menu];
    newMenu[index] = { ...newMenu[index], [field]: value };
    setMenu(newMenu);
  };

  const handleSaveMenu = async () => {
    setIsSubmitting(true);
    await MenuService.update(menu);
    setIsSubmitting(false);
    alert('Cập nhật menu thành công!');
    onDataChange();
  };

  const renderTabContent = () => {
    if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-900" size={40} /></div>;

    switch (activeTab) {
      case 'articles':
        return (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead><tr className="bg-gray-50 text-left"><th className="p-6 text-[10px] font-black text-gray-400 uppercase">Tiêu đề</th><th className="p-6 text-[10px] font-black text-gray-400 uppercase">Chuyên mục</th><th className="p-6 text-[10px] font-black text-gray-400 uppercase text-right">Thao tác</th></tr></thead>
              <tbody className="divide-y divide-gray-50">
                {articles.map((art) => (
                  <tr key={art.id} className="hover:bg-gray-50/30">
                    <td className="p-6 flex items-center gap-4"><img src={art.imageUrl} className="w-10 h-10 rounded object-cover" /><span className="text-sm font-bold text-gray-800 line-clamp-1">{art.title}</span></td>
                    <td className="p-6"><span className="text-[10px] font-black text-blue-900 bg-blue-50 px-3 py-1 rounded-full uppercase">{art.category}</span></td>
                    <td className="p-6 text-right"><button onClick={() => handleDeleteArticle(art.id)} className="text-gray-400 hover:text-red-600"><Trash2 size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'menu':
        return (
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-black text-blue-900 uppercase text-xs">Cấu trúc Menu chính</h3>
                <button onClick={handleSaveMenu} className="bg-blue-900 text-white px-6 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                  {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Lưu thay đổi
                </button>
              </div>
              <div className="space-y-4">
                {menu.map((item, idx) => (
                  <div key={item.id} className="p-4 border border-gray-100 rounded-2xl flex gap-4 items-center">
                    <input value={item.name} onChange={e => updateMenuItem(idx, 'name', e.target.value)} className="flex-grow font-bold text-sm bg-gray-50 p-3 rounded-xl focus:ring-1 ring-blue-900 outline-none" />
                    <div className="text-[10px] text-gray-400 uppercase font-black">{item.subItems?.length || 0} Tiểu mục</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'ads':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ads.map(ad => (
              <div key={ad.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 group">
                <div className="aspect-[3/1] rounded-2xl overflow-hidden mb-4 border border-gray-100">
                  <img src={ad.imageUrl} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-bold text-blue-900 mb-1">{ad.title}</h4>
                <p className="text-xs text-gray-500 mb-4">{ad.subtitle}</p>
                <div className="flex gap-2">
                  <button className="flex-grow bg-blue-50 text-blue-900 py-2 rounded-xl text-xs font-bold">Chỉnh sửa</button>
                  <button className="px-4 bg-gray-50 text-gray-400 py-2 rounded-xl"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
            <button className="border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center p-8 text-gray-400 hover:border-blue-900 hover:text-blue-900 transition-all">
              <Plus size={32} className="mb-2" />
              <span className="font-bold text-xs uppercase">Thêm Banner Quảng cáo</span>
            </button>
          </div>
        );
      case 'config':
        return config && (
          <form onSubmit={handleSaveConfig} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-black text-[10px] text-amber-500 uppercase tracking-widest border-b pb-2">Thông tin Header</h4>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Tên website</label>
                  <input value={config.siteName} onChange={e => setConfig({...config, siteName: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Slogan / Cơ quan chủ quản</label>
                  <input value={config.slogan} onChange={e => setConfig({...config, slogan: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Link Logo</label>
                  <input value={config.logoUrl} onChange={e => setConfig({...config, logoUrl: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="font-black text-[10px] text-amber-500 uppercase tracking-widest border-b pb-2">Thông tin Footer & Liên hệ</h4>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Địa chỉ trụ sở</label>
                  <input value={config.address} onChange={e => setConfig({...config, address: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Điện thoại</label>
                    <input value={config.phone} onChange={e => setConfig({...config, phone: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase">Email</label>
                    <input value={config.email} onChange={e => setConfig({...config, email: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase">Giấy phép hoạt động</label>
                  <input value={config.license} onChange={e => setConfig({...config, license: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl text-sm border border-transparent focus:border-blue-900 outline-none" />
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button type="submit" className="bg-blue-900 text-white px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-amber-500 transition-all flex items-center gap-2">
                {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Lưu toàn bộ cấu hình
              </button>
            </div>
          </form>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-64 bg-blue-900 text-white flex flex-col fixed h-full z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl p-1.5 shadow-lg"><img src={config?.logoUrl || ""} className="w-full h-full object-contain" /></div>
          <div><h1 className="font-black text-sm uppercase leading-none tracking-tighter">CMS VFA</h1><p className="text-[9px] text-blue-300 font-bold uppercase mt-1">Administrator</p></div>
        </div>
        <nav className="flex-grow px-4 mt-6">
          <ul className="space-y-2">
            {[
              { id: 'articles', icon: FileText, label: 'Bài viết' },
              { id: 'menu', icon: MenuIcon, label: 'Menu & Danh mục' },
              { id: 'ads', icon: ImageIcon, label: 'Quảng cáo' },
              { id: 'config', icon: Settings, label: 'Cấu hình Website' }
            ].map(item => (
              <li key={item.id} onClick={() => setActiveTab(item.id as Tab)} className={`p-4 rounded-xl flex items-center gap-3 font-bold text-sm cursor-pointer transition-all ${activeTab === item.id ? 'bg-amber-400 text-blue-900 shadow-lg' : 'text-blue-100 hover:bg-blue-800'}`}>
                <item.icon size={18} /> {item.label}
              </li>
            ))}
          </ul>
        </nav>
        <div className="p-4 mt-auto"><button onClick={onLogout} className="w-full bg-red-600/10 hover:bg-red-600 text-red-400 hover:text-white p-4 rounded-xl flex items-center justify-center gap-3 font-bold text-sm transition-all border border-red-600/20"><LogOut size={18} /> Đăng xuất</button></div>
      </aside>

      <main className="flex-grow ml-64 p-8">
        <header className="flex justify-between items-center mb-10">
          <div><h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">{activeTab === 'articles' ? 'Quản lý Bài viết' : activeTab === 'menu' ? 'Quản lý Điều hướng' : activeTab === 'ads' ? 'Quản lý Banner' : 'Cấu hình Hệ thống'}</h2><p className="text-gray-500 text-sm mt-1">Vận hành và tối ưu hóa trải nghiệm tạp chí điện tử.</p></div>
          {activeTab === 'articles' && <button onClick={() => setIsModalOpen(true)} className="bg-blue-900 text-white font-black text-xs uppercase px-8 py-4 rounded-xl shadow-lg hover:bg-amber-500 flex items-center gap-2"><Plus size={18} /> Đăng bài mới</button>}
        </header>
        {renderTabContent()}
      </main>

      {/* Article Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <form onSubmit={handleAddArticle} className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl relative z-10 overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center"><h3 className="font-black text-blue-900 uppercase text-sm">Soạn thảo bài viết</h3><button type="button" onClick={() => setIsModalOpen(false)}><X /></button></div>
            <div className="p-8 max-h-[70vh] overflow-y-auto space-y-6">
              <input required placeholder="Tiêu đề..." value={articleForm.title} onChange={e => setArticleForm({...articleForm, title: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl border-none outline-none focus:ring-1 ring-blue-900 font-bold text-lg" />
              <div className="grid grid-cols-2 gap-4">
                <select value={articleForm.category} onChange={e => setArticleForm({...articleForm, category: e.target.value})} className="bg-gray-50 p-4 rounded-xl border-none outline-none">
                  {menu.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
                </select>
                <input placeholder="Link ảnh..." value={articleForm.imageUrl} onChange={e => setArticleForm({...articleForm, imageUrl: e.target.value})} className="bg-gray-50 p-4 rounded-xl border-none outline-none" />
              </div>
              <textarea placeholder="Tóm tắt..." rows={2} value={articleForm.excerpt} onChange={e => setArticleForm({...articleForm, excerpt: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl border-none outline-none" />
              <textarea required placeholder="Nội dung chi tiết..." rows={6} value={articleForm.content} onChange={e => setArticleForm({...articleForm, content: e.target.value})} className="w-full bg-gray-50 p-4 rounded-xl border-none outline-none" />
            </div>
            <div className="p-6 bg-gray-50 flex gap-4">
              <button type="button" onClick={() => setIsModalOpen(false)} className="flex-grow py-4 font-black uppercase text-xs text-gray-400">Hủy</button>
              <button type="submit" disabled={isSubmitting} className="flex-[2] bg-blue-900 text-white py-4 rounded-xl font-black uppercase text-xs flex items-center justify-center gap-2">{isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />} Đăng bài</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
