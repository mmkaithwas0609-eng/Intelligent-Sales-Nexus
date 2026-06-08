import React, { useState } from 'react';
import { Prospect } from '../types';

interface DashboardViewProps {
  prospects: Prospect[];
  setActiveTab: (tab: string) => void;
  setSelectedProspectId: (id: string) => void;
  triggerDraftEmail: (prospect: Prospect, memoryTitle: string, context: string, actionName: string) => void;
}

export default function DashboardView({
  prospects,
  setActiveTab,
  setSelectedProspectId,
  triggerDraftEmail
}: DashboardViewProps) {
  const [isRoutingScan, setIsRoutingScan] = useState(false);
  const [routedLeadsCount, setRoutedLeadsCount] = useState(412);

  const runRouterSimulation = () => {
    setIsRoutingScan(true);
    setTimeout(() => {
      setIsRoutingScan(false);
      setRoutedLeadsCount((prev) => prev + 1);
      alert("Hindsight Routing Table fully synced. Lead distributed to Sarah Chen.");
    }, 1200);
  };

  return (
    <div id="dashboard-view" className="space-y-6 relative">
      {/* Title & Top stats */}
      <div className="pb-2">
        <h1 className="text-3xl font-black text-white tracking-tight">Intelligent Sales Nexus</h1>
        <p className="text-sm text-gray-400 mt-1">
          Welcome back, Senior Analyst. AI identifies <span className="font-bold text-blue-400">3 high-priority deal movements</span> today.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Pipeline Routing Map Card- Widget (8 Cols) */}
        <div className="md:col-span-8 bg-[#0B111E] border border-white/5 rounded-2xl p-6 flex flex-col justify-between select-none shadow-2xl relative overflow-hidden">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 tracking-wide uppercase">
                <span className="material-symbols-outlined text-blue-500 text-lg">lan</span>
                Pipeline Routing Map
              </h3>
              <span className="bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider">
                +14% Growth
              </span>
            </div>

            {/* Stages Grid with progress lines */}
            <div className="grid grid-cols-5 gap-4 pb-6 border-b border-white/5">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-450 tracking-wider">QUALIFIED</p>
                <div className="h-1 bg-emerald-500 rounded-full w-full"></div>
                <p className="text-lg font-black text-white">$2.4M</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-450 tracking-wider">DISCOVERY</p>
                <div className="h-1 bg-emerald-500 rounded-full w-full"></div>
                <p className="text-lg font-black text-white">$1.8M</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-blue-400 tracking-wider">PROPOSAL</p>
                <div className="h-1 bg-blue-500 rounded-full w-full"></div>
                <p className="text-lg font-black text-white">$4.2M</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-500 tracking-wider">NEGOTIATION</p>
                <div className="h-1 bg-white/10 rounded-full w-full"></div>
                <p className="text-lg font-black text-gray-500">$940K</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-500 tracking-wider">CLOSING</p>
                <div className="h-1 bg-white/10 rounded-full w-full"></div>
                <p className="text-lg font-black text-gray-500">$1.1M</p>
              </div>
            </div>
          </div>

          {/* Routing flow diagram matching Screenshot 3 */}
          <div className="mt-6 bg-[#060a12] rounded-xl border border-white/5 p-8 flex flex-col md:flex-row items-center justify-center gap-8 min-h-[140px]">
            <div className="flex items-center gap-4 relative">
              <button
                onClick={runRouterSimulation}
                disabled={isRoutingScan}
                className={`w-14 h-14 rounded-xl bg-blue-600/10 border-2 ${
                  isRoutingScan ? 'border-amber-400 animate-spin' : 'border-blue-500'
                } flex items-center justify-center transition-all cursor-pointer hover:bg-blue-600/20`}
              >
                <span className="material-symbols-outlined text-blue-400 text-3xl">smart_toy</span>
              </button>
              <span className="absolute -bottom-2 right-1/2 translate-x-1/2 bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full border border-[#060a12]">
                L-3.1
              </span>
            </div>

            {/* Connecting routing text line */}
            <div className="flex-grow flex items-center justify-center px-4 relative">
              <div className="w-full h-px bg-blue-500/30"></div>
              <span className="absolute bg-[#060a12] px-4 text-[10px] font-mono tracking-widest text-[#5d85c4] uppercase font-bold">
                ROUTING
              </span>
            </div>

            {/* Target nodes on right */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gray-800/40 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">person</span>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gray-800/40 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-xl">group</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Bento Cards Column (4 Cols) */}
        <div className="md:col-span-4 flex flex-col gap-6">
          {/* DEAL HEALTH INDEX Card */}
          <div className="bg-[#0B111E] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-gray-450 tracking-wider uppercase">DEAL HEALTH INDEX</p>
                <h3 className="text-4xl font-black text-white mt-2">
                  84<span className="text-lg font-bold text-gray-500">/100</span>
                </h3>
              </div>
              <span className="material-symbols-outlined text-emerald-400 text-2xl" style={{ fontVariationSettings: "'FILL' 0" }}>
                favorite
              </span>
            </div>

            <div className="mt-8 space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-450">Engagement</span>
                <span className="text-emerald-400 font-bold">92%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div className="bg-[#10b981] h-full w-[92%]"></div>
              </div>
            </div>
          </div>

          {/* PIPELINE VELOCITY Card */}
          <div className="bg-[#0B111E] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-gray-450 tracking-wider uppercase">PIPELINE VELOCITY</p>
                <h3 className="text-4xl font-black text-[#60a5fa] mt-2">12.4 <span className="text-lg font-bold text-[#60a5fa]/60">Days</span></h3>
              </div>
              <span className="material-symbols-outlined text-blue-400 text-2xl">
                speed
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-6 mt-auto">
              2.3 days faster than Q3 average.
            </p>
          </div>
        </div>

      </div>

      {/* Feed Area */}
      <div className="bg-[#0B111E] border border-white/5 rounded-2xl p-6 mt-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wide">
            <span className="material-symbols-outlined text-blue-500">campaign</span>
            High-Value Hindsight Feed
          </h3>
          <button onClick={() => setActiveTab('pipeline')} className="text-xs font-bold text-blue-400 hover:underline">
            View All Priority Accounts
          </button>
        </div>

        <div className="space-y-4">
          {prospects.slice(0, 2).map((deal) => {
            const hasRisk = deal.healthScore < 50;
            return (
              <div 
                key={deal.id} 
                className="bg-white/[0.01] border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 shrink-0">
                    <img src={deal.avatar} alt={deal.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{deal.company} — {deal.stakeholder}</h4>
                    <p className="text-xs text-gray-400">{deal.title} · Score: <span className={hasRisk ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>{deal.healthScore}%</span></p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedProspectId(deal.id);
                    setActiveTab('chat');
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors cursor-pointer"
                >
                  Analyze OBJECTION
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Button (Screenshot 3 style representation with lightning bolt symbol) */}
      <button 
        onClick={() => {
          setSelectedProspectId('acme-corp');
          setActiveTab('chat');
        }}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 hover:scale-105 active:scale-95 text-white flex items-center justify-center shadow-2xl z-50 cursor-pointer shadow-blue-500/40"
        title="Quick intelligence advisories"
      >
        <span className="material-symbols-outlined text-2xl">bolt</span>
      </button>
    </div>
  );
}
