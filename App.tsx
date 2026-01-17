
import React, { useState, useEffect, useMemo } from 'react';
import { calculateLifeStats } from './utils/dateUtils';
import { getLifeInsights } from './services/geminiService';
import { LifeStats, AIWisdom } from './types';
import LifeGrid from './components/LifeGrid';

// 实时计时器组件
const LifePulse: React.FC<{ birthDate: Date }> = ({ birthDate }) => {
  const [percent, setPercent] = useState<string>('0.00000000');

  useEffect(() => {
    const deathDate = new Date(birthDate.getTime());
    deathDate.setFullYear(birthDate.getFullYear() + 100);
    const totalMs = deathDate.getTime() - birthDate.getTime();

    const timer = setInterval(() => {
      const now = new Date();
      const elapsed = now.getTime() - birthDate.getTime();
      const currentPercent = (elapsed / totalMs) * 100;
      setPercent(currentPercent.toFixed(8));
    }, 50);
    return () => clearInterval(timer);
  }, [birthDate]);

  return (
    <div className="flex flex-col items-center justify-center py-8">
      <span className="text-[10px] text-blue-300 uppercase tracking-[0.6em] mb-2 font-bold shadow-sm">生命于永恒中的回响</span>
      <div className="text-3xl md:text-5xl font-extralight tracking-[0.15em] text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
        {percent}<span className="text-blue-400/80 ml-1 text-sm font-bold">%</span>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [birthDate, setBirthDate] = useState<string>('');
  const [stats, setStats] = useState<LifeStats | null>(null);
  const [wisdom, setWisdom] = useState<AIWisdom | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!birthDate) return;

    setLoading(true);
    const calculatedStats = calculateLifeStats(birthDate);
    setStats(calculatedStats);

    const aiData = await getLifeInsights(calculatedStats.currentAge, calculatedStats.daysPassed);
    setWisdom(aiData);
    
    setLoading(false);
    setShowResult(true);
  };

  const handleReset = () => {
    setShowResult(false);
    setBirthDate('');
  };

  const milestones = [
    { age: 0, label: "始" },
    { age: 18, label: "礼" },
    { age: 30, label: "立" },
    { age: 40, label: "不惑" },
    { age: 50, label: "命" },
    { age: 60, label: "顺" },
    { age: 80, label: "耄耋" },
    { age: 100, label: "圆" },
  ];

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-12 transition-all duration-1000 z-10">
      {!showResult ? (
        <div className="max-w-xl w-full space-y-16 text-center animate-fadeIn">
          <div className="space-y-6">
            <h1 className="text-8xl font-serif font-bold tracking-tighter text-white drop-shadow-[0_0_30px_rgba(147,197,253,0.5)]">
              Chronos
            </h1>
            <p className="text-slate-200 text-xl font-light leading-relaxed max-w-md mx-auto">
              星尘聚集，化而为人。<br/>
              在寂静的虚空中，你是一抹短暂的流光。
              <br />
              <span className="text-[12px] italic mt-8 block tracking-[0.4em] uppercase font-bold text-blue-300 drop-shadow-sm">
                A Speck in the Void
              </span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="glass-card p-12 rounded-[4rem] space-y-10 max-w-sm mx-auto border-white/20">
            <div className="space-y-4 text-left">
              <label htmlFor="birthday" className="block text-[11px] font-black uppercase tracking-[0.3em] text-blue-200 ml-1">
                光年起点 (出生日期)
              </label>
              <input
                type="date"
                id="birthday"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full bg-white/10 border border-white/30 rounded-2xl px-6 py-4 text-white text-lg focus:ring-2 focus:ring-blue-400 outline-none transition-all placeholder-white/30"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-bold text-lg transition-all duration-700 transform active:scale-95 flex items-center justify-center gap-3 overflow-hidden relative group
                ${loading 
                  ? 'bg-white/5 text-slate-400 cursor-not-allowed border border-white/10' 
                  : 'bg-white text-slate-900 hover:bg-blue-50'
                }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  正在推演...
                </span>
              ) : (
                <>
                  <span className="relative z-10 tracking-widest">开启观测</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <span className="relative z-10 group-hover:text-white transition-colors">开启观测</span>
                </>
              )}
            </button>
          </form>
        </div>
      ) : (
        <div className="max-w-6xl w-full space-y-12 animate-slideUp pb-20">
          {stats && <LifePulse birthDate={stats.birthDate} />}

          <header className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-3">
              <button 
                onClick={handleReset}
                className="group flex items-center gap-2 text-white/60 hover:text-blue-300 transition-colors text-[11px] font-black uppercase tracking-widest"
              >
                <span className="group-hover:-translate-x-1 transition-transform">←</span> 返回重置
              </button>
              <h2 className="text-6xl font-serif font-bold text-white tracking-tight drop-shadow-md">
                生命镜像
              </h2>
            </div>
            <div className="px-6 py-2 rounded-full glass-card border-white/20 text-blue-200 text-[11px] font-black tracking-[0.4em] uppercase bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              当前阶段 · {wisdom?.stageName || '虚空'}
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard label="已历经" value={stats?.daysPassed.toLocaleString() || '0'} unit="天" theme="blue" />
            <StatCard label="尚余" value={stats?.daysRemaining.toLocaleString() || '0'} unit="天" theme="indigo" />
            <StatCard label="总进程" value={stats?.percentLived.toFixed(2) || '0'} unit="%" progress={stats?.percentLived || 0} theme="violet" />
          </div>

          {/* 生命里程碑时间轴 */}
          <div className="relative glass-card p-12 rounded-[3rem] overflow-hidden border-white/20 shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20"></div>
            <div 
              className="absolute top-0 left-0 h-[1.5px] bg-gradient-to-r from-blue-400 via-indigo-400 to-transparent transition-all duration-1000 shadow-[0_0_20px_rgba(59,130,246,0.8)]"
              style={{ width: `${stats?.percentLived}%` }}
            ></div>
            
            <div className="flex justify-between items-start relative">
              {milestones.map((m, idx) => {
                const isActive = (stats?.currentAge || 0) >= m.age;
                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className={`w-2.5 h-2.5 rounded-full mb-4 transition-all duration-1000 ${isActive ? 'bg-blue-300 shadow-[0_0_12px_#60a5fa]' : 'bg-white/10'}`}></div>
                    <span className={`text-[12px] font-black uppercase tracking-widest ${isActive ? 'text-white' : 'text-white/40'}`}>{m.label}</span>
                    <span className={`text-[10px] font-bold mt-1 ${isActive ? 'text-blue-300' : 'text-white/20'}`}>{m.age}岁</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-3">
              <LifeGrid weeksLived={stats?.weeksLived || 0} totalWeeks={stats?.totalWeeks || 5200} />
            </div>
            
            <div className="lg:col-span-1">
              <div className="glass-card p-10 rounded-[3rem] border-t border-white/20 flex flex-col justify-between h-full group hover:bg-white/[0.08] transition-all duration-500 shadow-2xl">
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">☄️</span>
                    <span className="text-[11px] font-black text-blue-300 tracking-[0.3em] uppercase drop-shadow-sm">生命洞见</span>
                  </div>
                  <p className="text-white italic leading-relaxed font-serif text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                    "{wisdom?.insight}"
                  </p>
                  <div className="h-[1px] bg-white/20"></div>
                  <div className="space-y-4">
                    <h4 className="text-[12px] font-black text-blue-200 uppercase tracking-widest shadow-sm">致此时的你</h4>
                    <p className="text-slate-100 text-sm leading-relaxed font-medium drop-shadow-sm">
                      {wisdom?.advice}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="text-center pt-16">
            <p className="text-[11px] text-white/20 uppercase tracking-[1.5em] hover:text-blue-400/60 transition-colors cursor-default font-bold">
              Chronos · 宇宙是生命的觉醒
            </p>
          </footer>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(50px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-slideUp { animation: slideUp 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  unit: string;
  theme: 'blue' | 'indigo' | 'violet';
  progress?: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, theme, progress }) => {
  const colors = {
    blue: 'text-blue-200',
    indigo: 'text-indigo-200',
    violet: 'text-violet-200',
  };

  return (
    <div className={`glass-card p-10 rounded-[3rem] border-white/20 transition-all duration-700 group hover:-translate-y-2 hover:bg-white/[0.1] shadow-2xl`}>
      <p className="text-white/60 text-[11px] font-black uppercase tracking-[0.5em] mb-4 drop-shadow-sm">{label}</p>
      <div className="flex items-baseline gap-2">
        <span className={`text-6xl font-serif font-bold tracking-tighter ${colors[theme]} drop-shadow-[0_4px_15px_rgba(0,0,0,0.4)]`}>{value}</span>
        <span className="text-white/60 text-[12px] font-black tracking-widest uppercase">{unit}</span>
      </div>
      {progress !== undefined && (
        <div className="mt-8">
          <div className="w-full bg-white/20 h-[3px] rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r from-blue-300 via-indigo-400 to-violet-400 transition-all duration-2000 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]`} 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
