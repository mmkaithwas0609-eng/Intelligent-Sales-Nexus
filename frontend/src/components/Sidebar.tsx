import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openNewAnalysis: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, openNewAnalysis }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid_view' },
    { id: 'pipeline', label: 'Pipeline', icon: 'analytics' },
    { id: 'audit', label: 'Audit', icon: 'history' },
    { id: 'chat', label: 'Intelligence Chat', icon: 'forum' },
  ];

  return (
    <aside id="sidebar-panel" className="fixed left-0 top-0 h-full w-64 z-50 bg-[#0B111E] border-r border-white/5 flex flex-col py-6 hidden lg:flex select-none">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#3b82f6] rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="material-symbols-outlined text-white text-xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>
              bolt
            </span>
          </div>
          <div>
            <h1 className="text-xl font-black text-white leading-tight tracking-tight font-sans">Hindsight AI</h1>
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Senior Intelligence</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-200 text-left ${
                isActive
                  ? 'bg-blue-600/10 text-blue-400 font-bold border-l-4 border-l-blue-500'
                  : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              <span className={`material-symbols-outlined text-[20px] ${isActive ? 'text-blue-400' : 'text-gray-400'}`}>{item.icon}</span>
              <span className="text-sm tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-4 mt-auto">
        <button
          onClick={openNewAnalysis}
          className="w-full bg-[#1e6091] hover:bg-blue-600 active:scale-[0.98] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-500/25 bg-gradient-to-r from-blue-600 to-blue-500"
        >
          New Analysis
        </button>
        <div className="mt-6 pt-4 border-t border-white/5 space-y-2">
          <a
            href="#support"
            className="flex items-center gap-4 text-gray-450 hover:text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">help</span>
            Support
          </a>
          <button
            onClick={() => alert("Simulation operational. Session secured.")}
            className="w-full flex items-center gap-4 text-red-400 hover:text-red-300 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors text-left"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}
