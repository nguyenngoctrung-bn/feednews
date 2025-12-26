
import React from 'react';

interface SectionHeaderProps {
  title: string;
  onViewAll?: () => void;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, onViewAll }) => {
  return (
    <div className="flex justify-between items-center border-b border-blue-900 mb-6 pb-2">
      <h2 className="text-blue-900 font-black text-sm md:text-base uppercase flex items-center tracking-tight">
        {title}
      </h2>
      {onViewAll && (
        <button 
          onClick={onViewAll}
          className="text-gray-400 text-[10px] font-bold uppercase hover:text-blue-900 transition-colors flex items-center tracking-widest"
        >
          Xem tất cả <span className="ml-1 text-xs">→</span>
        </button>
      )}
    </div>
  );
};

export default SectionHeader;
