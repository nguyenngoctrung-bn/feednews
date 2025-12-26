
import React from 'react';
import { Users } from 'lucide-react';
import { ASSOCIATION_MEMBERS } from '../data';

const AssociationMembers: React.FC = () => {
  return (
    <section className="w-full bg-white relative">
      {/* FULL WIDTH PREMIUM BANNER - COLORS LIGHTENED FROM DARK NAVY TO A LIGHTER PROFESSIONAL BLUE */}
      <div className="w-full bg-gradient-to-r from-[#2b4c8c] via-[#3d5fa6] to-[#2b4c8c] text-white overflow-hidden flex items-center shadow-[0_4px_20px_rgba(0,0,0,0.1)] border-y border-blue-300/20 h-11 md:h-14">
        
        {/* Amber Title Block */}
        <div className="bg-[#ffc107] text-[#1a3673] h-full flex items-center px-6 md:px-10 shrink-0 z-20 shadow-[8px_0_15px_rgba(0,0,0,0.2)] relative">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-[#1a3673]/10 rounded-lg">
              <Users size={15} className="text-[#1a3673]" strokeWidth={2.5} />
            </div>
            <span className="font-black text-[10px] md:text-[11px] uppercase tracking-tighter leading-tight">
              Thành viên <br className="hidden md:block"/> Hiệp hội
            </span>
          </div>
          {/* Subtle Decorative Edge */}
          <div className="absolute right-0 top-0 bottom-0 w-px bg-white/20"></div>
        </div>
        
        {/* Ticker Content - Moving */}
        <div className="flex-grow overflow-hidden relative h-full">
          {/* Subtle inner shadows - Adjusted to match lighter blue */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#2b4c8c] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#2b4c8c] to-transparent z-10 pointer-events-none"></div>

          <div className="flex animate-marquee-fast whitespace-nowrap items-center h-full">
            {[...ASSOCIATION_MEMBERS, ...ASSOCIATION_MEMBERS, ...ASSOCIATION_MEMBERS].map((member, idx) => (
              <div 
                key={idx} 
                className="inline-flex items-center gap-4 px-8 border-r border-white/5 last:border-0 h-full group cursor-pointer transition-all hover:bg-white/5"
              >
                {/* Logo Container */}
                <div className="relative">
                  <div className="w-7 h-7 md:w-9 md:h-9 bg-white rounded-full p-1.5 flex items-center justify-center shadow-[0_0_10px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_15px_rgba(255,193,7,0.4)] group-hover:scale-105 transition-all duration-500">
                    <img 
                      src={member.logo} 
                      alt={member.name} 
                      className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://placehold.co/40x40/ffffff/1a3673?text=VFA`;
                      }}
                    />
                  </div>
                  {/* Active indicator dot */}
                  <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-[#ffc107] rounded-full border border-[#2b4c8c] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>

                <div className="flex flex-col">
                  <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-tight text-white/80 group-hover:text-white transition-colors">
                    {member.name}
                  </span>
                  <span className="text-[8px] font-black text-[#ffc107]/50 uppercase tracking-widest mt-0.5 opacity-0 group-hover:opacity-100 transition-all transform translate-y-1 group-hover:translate-y-0 hidden md:block">
                    Hội viên chính thức
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee-fast {
          display: inline-flex;
          animation: marquee-fast 80s linear infinite;
        }
        .animate-marquee-fast:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default AssociationMembers;
