
import React from 'react';
import { SiteConfig, Category } from '../types';

interface FooterProps {
  config: SiteConfig;
  categories: Category[];
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ config, categories, onAdminClick }) => {
  // Ngắt dòng theo yêu cầu: Tạp chí điện tử / Thức ăn chăn nuôi Việt Nam
  const firstPart = "Tạp chí điện tử";
  const secondPart = "Thức ăn chăn nuôi Việt Nam";

  return (
    <footer className="bg-white border-t-4 border-blue-900 pt-10 pb-12 relative z-30">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-start gap-5 mb-8">
              <div className="w-20 h-20 shrink-0">
                <img 
                  src={config.logoUrl} 
                  alt="Logo VFA" 
                  width="80"
                  height="80"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain" 
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-blue-900 font-black text-xl md:text-2xl leading-[1.1] uppercase tracking-tighter">
                  {firstPart}
                </h2>
                <h2 className="text-amber-500 font-black text-xl md:text-2xl leading-[1.1] uppercase tracking-tighter mt-1">
                  {secondPart}
                </h2>
              </div>
            </div>
            
            <div className="space-y-3 text-[13px] text-gray-600 border-l-2 border-gray-100 pl-6">
              <p className="font-extrabold text-blue-900 tracking-tight">{config.slogan}</p>
              <div className="grid grid-cols-1 gap-1">
                <p><span className="font-bold text-gray-400 uppercase text-[10px] mr-2">Giấy phép:</span> {config.license}</p>
                <p><span className="font-bold text-gray-400 uppercase text-[10px] mr-2">Tổng biên tập:</span> <span className="font-bold text-gray-800">{config.editorInChief}</span></p>
                <p><span className="font-bold text-gray-400 uppercase text-[10px] mr-2">Địa chỉ:</span> {config.address}</p>
                <p><span className="font-bold text-gray-400 uppercase text-[10px] mr-2">Liên hệ:</span> {config.phone} — <span className="text-blue-800 font-semibold">{config.email}</span></p>
              </div>
            </div>
          </div>
          
          <div className="md:pl-8">
            <h3 className="font-black text-blue-900 mb-8 uppercase text-[11px] tracking-[0.2em] border-b-2 border-amber-400 inline-block pb-1">Chuyên mục</h3>
            <ul className="text-[13px] text-gray-600 space-y-4 font-bold uppercase tracking-tight">
              {categories.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <a href="#" className="hover:text-amber-500 transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-blue-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-black text-blue-900 mb-8 uppercase text-[11px] tracking-[0.2em] border-b-2 border-amber-400 inline-block pb-1">Kết nối</h3>
            <div className="flex gap-3 mb-10">
              <a href={config.socialLinks.facebook} className="w-10 h-10 bg-blue-900 text-white rounded-xl flex items-center justify-center hover:bg-amber-500 hover:scale-110 transition-all font-bold shadow-sm">f</a>
              <a href={config.socialLinks.twitter} className="w-10 h-10 bg-blue-400 text-white rounded-xl flex items-center justify-center hover:bg-amber-500 hover:scale-110 transition-all font-bold shadow-sm">t</a>
              <a href={config.socialLinks.youtube} className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center hover:bg-amber-500 hover:scale-110 transition-all font-bold shadow-sm">y</a>
            </div>
            
            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100">
              <p className="text-[10px] text-blue-900 uppercase font-black mb-4 tracking-widest">Đăng ký bản tin</p>
              <div className="flex bg-white rounded-2xl p-1.5 shadow-sm border border-blue-100 overflow-hidden focus-within:ring-2 ring-amber-400 transition-all">
                <input type="email" placeholder="Email của bạn..." className="text-xs px-3 w-full focus:outline-none font-medium" />
                <button className="bg-blue-900 text-white text-[10px] px-5 py-2.5 rounded-xl font-black uppercase hover:bg-amber-500 transition-colors">Gửi</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] text-gray-400 uppercase font-black tracking-widest flex items-center gap-4">
            Bản quyền © 2024 {config.siteName}
            <span className="text-gray-200">|</span>
            <button 
              onClick={onAdminClick}
              className="text-gray-300 hover:text-blue-900 transition-colors uppercase tracking-[0.2em] text-[9px]"
            >
              Quản trị
            </button>
          </div>
          <div className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">
            Phát triển bởi VFA Tech Team • Ghi rõ nguồn khi phát hành lại thông tin.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
