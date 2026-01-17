
import React from 'react';

interface LifeGridProps {
  weeksLived: number;
  totalWeeks: number;
}

const LifeGrid: React.FC<LifeGridProps> = ({ weeksLived, totalWeeks }) => {
  const getCellColor = (index: number) => {
    const isLived = index < weeksLived;
    const isCurrent = index === weeksLived;
    
    if (!isLived && !isCurrent) return 'bg-white/[0.08]';
    if (isCurrent) return 'bg-blue-300 shadow-[0_0_20px_rgba(147,197,253,1)] animate-pulse scale-150 z-10 rounded-full';

    // 基于年龄的宇宙渐变
    const year = Math.floor(index / 52);
    if (year < 20) return 'bg-blue-700/80';
    if (year < 40) return 'bg-indigo-700/80';
    if (year < 60) return 'bg-violet-700/80';
    return 'bg-slate-600/80';
  };

  return (
    <div className="mt-8 glass-card p-10 rounded-[3rem] overflow-hidden border-white/20 shadow-2xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6">
        <h3 className="text-xl font-bold text-white flex items-center gap-3 drop-shadow-md">
          人生星图 <span className="text-[12px] font-bold text-white/50 tracking-widest uppercase">(100 年生命档案)</span>
        </h3>
        <div className="flex flex-wrap gap-5 text-[11px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-blue-600 rounded-full shadow-lg"></div>
            <span className="text-white/70">初生</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full shadow-lg"></div>
            <span className="text-white/70">成长</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-violet-600 rounded-full shadow-lg"></div>
            <span className="text-white/70">巅峰</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-slate-500 rounded-full shadow-lg"></div>
            <span className="text-white/70">睿智</span>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto pb-6 custom-scrollbar">
        <div className="grid grid-cols-[repeat(52,minmax(7px,1fr))] gap-[4px] min-w-[650px]">
          {Array.from({ length: totalWeeks }).map((_, idx) => (
            <div
              key={idx}
              className={`
                aspect-square rounded-[1px] transition-all duration-700
                ${getCellColor(idx)}
                hover:scale-150 hover:z-20 hover:bg-blue-300 cursor-pointer shadow-md
              `}
              title={`第 ${Math.floor(idx / 52)} 年, 第 ${(idx % 52) + 1} 周`}
            />
          ))}
        </div>
      </div>
      
      <div className="mt-10 pt-8 border-t border-white/20 flex justify-between text-[11px] text-white/50 font-black uppercase tracking-[0.5em]">
        <span className="hover:text-blue-300 transition-colors">出生</span>
        <span className="hover:text-blue-300 transition-colors">20岁</span>
        <span className="hover:text-blue-300 transition-colors">40岁</span>
        <span className="hover:text-blue-300 transition-colors">60岁</span>
        <span className="hover:text-blue-300 transition-colors">80岁</span>
        <span className="hover:text-blue-300 transition-colors">百年</span>
      </div>
    </div>
  );
};

export default React.memo(LifeGrid);
