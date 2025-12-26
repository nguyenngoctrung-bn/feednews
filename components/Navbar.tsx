
import React, { useState } from 'react';
import { Home, ChevronDown, Menu, X } from 'lucide-react';
import { Category } from '../types';

interface NavbarProps {
  categories: Category[];
  onHomeClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ categories, onHomeClick }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-900 sticky top-0 z-[9999] shadow-lg border-b border-blue-800 w-full">
      <div className="container mx-auto px-0 md:px-4 flex items-center justify-between h-full">
        <div className="flex items-center flex-grow h-full overflow-visible">
          <button onClick={onHomeClick} className="bg-blue-800 p-4 text-white hover:bg-amber-400 hover:text-blue-900 transition-all"><Home size={20} /></button>
          
          <ul className="hidden lg:flex flex-grow items-center h-full">
            {categories.map((cat) => (
              <li key={cat.id} className="relative h-full group" onMouseEnter={() => setActiveMenu(cat.id)} onMouseLeave={() => setActiveMenu(null)}>
                <button className="h-full px-4 py-4 text-white font-bold text-[12px] uppercase hover:bg-amber-400 hover:text-blue-900 transition-all flex items-center gap-1 whitespace-nowrap">
                  {cat.name}
                  {cat.subItems && cat.subItems.length > 0 && <ChevronDown size={12} className="opacity-70 group-hover:rotate-180 transition-transform" />}
                </button>
                {activeMenu === cat.id && cat.subItems && cat.subItems.length > 0 && (
                  <div className="absolute top-full left-0 bg-blue-900 text-white min-w-[240px] shadow-2xl border-t-4 border-amber-400 animate-in fade-in zoom-in-95 duration-200">
                    <ul className="py-2">
                      {cat.subItems.map((sub, idx) => (
                        <li key={idx}><a href="#" className="block px-6 py-3 hover:bg-amber-400 hover:text-blue-900 text-[12px] font-bold border-b border-blue-800/30 last:border-0 transition-colors">/ {sub}</a></li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-4 text-white border-l border-blue-800">{isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}</button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[52px] bottom-0 bg-blue-900 overflow-y-auto z-[9998]">
          <ul className="flex flex-col">
            {categories.map((cat) => (
              <li key={cat.id} className="border-b border-blue-800/50">
                <div className="flex justify-between items-center px-6 py-5 text-white font-bold text-xs uppercase" onClick={() => setActiveMenu(activeMenu === cat.id ? null : cat.id)}>
                  {cat.name}
                  {cat.subItems && <ChevronDown size={18} className={activeMenu === cat.id ? 'rotate-180 text-amber-400' : ''} />}
                </div>
                {activeMenu === cat.id && cat.subItems && (
                  <ul className="bg-blue-950 py-2 border-l-4 border-amber-400">
                    {cat.subItems.map((sub, idx) => (<li key={idx}><a href="#" className="block px-10 py-4 text-white/90 text-[12px] font-semibold">{sub}</a></li>))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
