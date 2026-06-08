import React from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeAgentsCount: number;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  searchQuery, 
  setSearchQuery, 
  activeAgentsCount 
}: HeaderProps) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'pipeline', label: 'Pipeline' },
    { id: 'audit', label: 'Audit' },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 z-40 bg-[#0B111E]/75 backdrop-blur-md border-b border-white/5 h-16 flex justify-between items-center px-6 transition-all select-none">
      {/* Left side tabs matching Screenshot 1 & 3 */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 lg:hidden">
          <span className="font-black text-lg text-white">Hindsight AI</span>
        </div>
        
        {/* Top-aligned Flat Tabs */}
        <nav className="flex items-center gap-6 h-full">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-semibold uppercase tracking-wider relative py-5 transition-colors cursor-pointer ${
                  isActive ? 'text-blue-400 font-black' : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full"></span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right side widgets */}
      <div className="flex items-center gap-6">
        {/* Search input from Screenshot 3 */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search accounts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-[#050811] text-xs font-medium text-gray-200 border border-white/5 rounded-xl pl-4 pr-9 py-1.5 focus:outline-none focus:border-blue-500 w-52 transition-all placeholder:text-gray-500"
          />
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-[16px] pointer-events-none">
            search
          </span>
        </div>

        {/* Action Widgets from Screenshots */}
        <div className="flex items-center gap-4">
          <button 
            type="button"
            onClick={() => alert("Hindsight Alert: 3 items require attention.")}
            className="text-gray-400 hover:text-white transition-colors relative"
          >
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
          </button>

          <button 
            type="button"
            onClick={() => alert("CascadeFlow routing logs up-to-date.")}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">responsive_layout</span>
          </button>

          <div className="h-6 w-px bg-white/10"></div>

          {/* User Profile display matching Marcus Chen */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col text-right hidden sm:block">
              <span className="text-xs font-bold text-white block">Marcus Chen</span>
              <span className="text-[10px] font-semibold text-blue-400 block tracking-wide">8 Agents Active</span>
            </div>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-blue-500/30 cursor-pointer hover:border-blue-500 transition-colors">
              <img
                alt="Marcus Chen"
                className="w-full h-full object-cover"
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
