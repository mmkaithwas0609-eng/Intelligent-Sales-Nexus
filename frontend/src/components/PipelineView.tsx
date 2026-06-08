import React, { useState } from 'react';
import { Prospect } from '../types';

interface PipelineViewProps {
  prospects: Prospect[];
  setSelectedProspectId: (id: string) => void;
  setActiveTab: (tab: string) => void;
  triggerDraftEmail: (prospect: Prospect, memoryTitle: string, context: string, actionName: string) => void;
}

export default function PipelineView({
  prospects,
  setSelectedProspectId,
  setActiveTab,
  triggerDraftEmail
}: PipelineViewProps) {
  const [filterView, setFilterView] = useState<'list' | 'kanban'>('list');
  const [activeFilter, setActiveFilter] = useState<'all' | 'risk' | 'healthy'>('all');

  const filteredProspects = prospects.filter((p) => {
    if (activeFilter === 'risk') return p.healthScore < 50;
    if (activeFilter === 'healthy') return p.healthScore >= 50;
    return true;
  });

  return (
    <div id="pipeline-view" className="space-y-6">
      {/* 1. Horizontal Pipeline Stage Map Banner */}
      <section className="bg-[#0B111E] border border-white/5 rounded-2xl p-6 select-none shadow-2xl">
        <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 overflow-x-auto">
          {/* Phase: Lead */}
          <div className="flex-1 min-w-[100px] border-r border-white/5 pr-4">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="material-symbols-outlined text-[13px] text-emerald-400">check_circle</span>
              <span className="text-[11px] font-bold tracking-wider text-emerald-400 uppercase">Lead Sync</span>
            </div>
            <div className="h-1 bg-emerald-500 rounded-full w-full"></div>
          </div>
          {/* Phase: Qualified */}
          <div className="flex-1 min-w-[100px] border-r border-white/5 pr-4">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="material-symbols-outlined text-[13px] text-emerald-400">check_circle</span>
              <span className="text-[11px] font-bold tracking-wider text-emerald-400 uppercase">Qualified</span>
            </div>
            <div className="h-1 bg-emerald-500 rounded-full w-full"></div>
          </div>
          {/* Phase: Discovery */}
          <div className="flex-1 min-w-[100px] border-r border-white/5 pr-4">
            <div className="flex items-center gap-1.5 mb-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-indigo-400 bg-[#050505] inline-block"></span>
              <span className="text-[11px] font-bold tracking-wider text-indigo-400 uppercase">Discovery</span>
            </div>
            <div className="h-1 bg-indigo-600 rounded-full w-full signal-glow"></div>
          </div>
          {/* Phase: Proposal */}
          <div className="flex-1 min-w-[100px] border-r border-white/5 pr-4">
            <div className="flex items-center gap-1.5 mb-1.5 opacity-60">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-white/10 bg-[#050505] inline-block"></span>
              <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">Proposal</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full w-full"></div>
          </div>
          {/* Phase: Negotiation */}
          <div className="flex-1 min-w-[100px] border-r border-white/5 pr-4">
            <div className="flex items-center gap-1.5 mb-1.5 opacity-60">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-white/10 bg-[#050505] inline-block"></span>
              <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">Negotiating</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full w-full"></div>
          </div>
          {/* Phase: Closing */}
          <div className="flex-1 min-w-[100px]">
            <div className="flex items-center gap-1.5 mb-1.5 opacity-60">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-white/10 bg-[#050505] inline-block"></span>
              <span className="text-[11px] font-bold tracking-wider text-neutral-400 uppercase">Closed Won</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full w-full"></div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left column: Deal Board */}
        <section className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Priority Active Accounts
              <span className="text-[11px] font-medium text-gray-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                {filteredProspects.length} deals shown
              </span>
            </h3>

            <div className="flex gap-2 text-xs">
              {/* Quick filter pill buttons */}
              <div className="bg-[#050811] p-0.5 rounded-lg border border-white/5 flex">
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    activeFilter === 'all' ? 'bg-[#0B111E] text-white border border-white/5' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('risk')}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    activeFilter === 'risk' ? 'bg-[#0B111E] text-red-400 border border-white/5' : 'text-neutral-400 hover:text-red-400'
                  }`}
                >
                  At Risk
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('healthy')}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    activeFilter === 'healthy' ? 'bg-[#0B111E] text-emerald-400 border border-white/5' : 'text-neutral-400 hover:text-emerald-400'
                  }`}
                >
                  Healthy
                </button>
              </div>

              {/* View Selector (List vs Kanban Style) */}
              <div className="bg-[#050811] p-0.5 rounded-lg border border-white/5 flex">
                <button
                  type="button"
                  onClick={() => setFilterView('list')}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    filterView === 'list' ? 'bg-blue-600 text-white font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  List
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFilterView('kanban');
                    alert("Switching pipeline configuration viewport view model. Simulated Kanban active.");
                  }}
                  className={`px-3 py-1 rounded-md font-semibold ${
                    filterView === 'kanban' ? 'bg-blue-600 text-white font-bold' : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  Kanban
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredProspects.map((deal) => {
              const hasRisk = deal.healthScore < 50;
              const isExcellent = deal.healthScore >= 80;

              return (
                <div
                  key={deal.id}
                  className={`bg-[#0B111E] rounded-2xl p-6 border-l-4 ${
                    hasRisk 
                      ? 'border-l-red-500 critical-glow' 
                      : isExcellent 
                        ? 'border-l-emerald-500' 
                        : 'border-l-blue-600'
                  } border-y border-r border-white/5 hover:bg-white/[0.02] transition-all duration-200 shadow-2xl`}
                >
                  {/* Top segment block */}
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#050505] border border-white/5 flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={deal.avatar}
                          alt={deal.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white hover:text-blue-405 transition-colors cursor-pointer"
                          onClick={() => {
                            setSelectedProspectId(deal.id);
                            setActiveTab('chat');
                          }}
                        >
                          {deal.company} — {deal.title} Alignment
                        </h4>
                        <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider mt-1">
                          Opp-{deal.id} • {deal.stage}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex sm:flex-col justify-between w-full sm:w-auto items-center sm:items-end border-t border-white/5 sm:border-none pt-2 sm:pt-0">
                      <p className="text-base font-extrabold text-white">
                        ${deal.value.toLocaleString()}
                      </p>
                      <p className={`text-[10px] font-bold uppercase tracking-wider ${hasRisk ? 'text-red-400' : 'text-emerald-400'} mt-0.5`}>
                        {hasRisk ? `Critical Delay: ${deal.delayDays} Days` : `On Track: ${deal.delayDays} Days in Stage`}
                      </p>
                    </div>
                  </div>

                  {/* Mid-spec segment grid */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-3 border-t border-white/5 text-xs text-[#c6c6cd] leading-tight">
                    <div>
                      <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">STAKEHOLDER</p>
                      <p className="font-semibold text-white">{deal.stakeholder} ({deal.title})</p>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">AI HEALTH SCORE</p>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-[100px] h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${hasRisk ? 'bg-red-500' : 'bg-emerald-400'}`} 
                            style={{ width: `${deal.healthScore}%` }}
                          ></div>
                        </div>
                        <span className={`font-mono font-bold ${hasRisk ? 'text-red-400' : 'text-emerald-400'}`}>
                          {deal.healthScore}%
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-1">RECOMMENDED NEXT ACTION</p>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProspectId(deal.id);
                            setActiveTab('chat');
                          }}
                          className="font-semibold text-blue-400 hover:underline cursor-pointer flex items-center gap-1 text-left"
                        >
                          {deal.nextAction}
                        </button>
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProspectId(deal.id);
                            setActiveTab('chat');
                          }}
                          className="w-10 h-10 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 flex items-center justify-center text-blue-400 transition-colors cursor-pointer"
                          title="Open strategic conversation"
                        >
                          <span className="material-symbols-outlined text-[18px]">forum</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Collateral Sidebar: Hindsight Memos */}
        <aside className="xl:col-span-4 space-y-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-400">psychology</span>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Hindsight Memos</h3>
          </div>

          <div className="space-y-4">
            {/* Intel Card 1: Budget Spying */}
            <div className="bg-[#0B111E] border border-white/5 rounded-2xl p-5 relative overflow-hidden shadow-2xl">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-red-500/10 text-red-300 text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wide uppercase">
                  Objection Detection
                </span>
                <span className="text-[10px] font-mono text-neutral-500">14m ago</span>
              </div>
              <h5 className="text-xs font-bold text-white mb-1 uppercase tracking-wider font-sans">Competitive Budget Lockout</h5>
              <p className="text-xs text-neutral-300 leading-normal mb-4">
                During the call with Acme Corp, Sarah Chen verified a Corporate paused allocation. AI pattern matching cross-references this with a regional contract rival win.
              </p>
              
              <div className="bg-[#050811] p-4 rounded-xl border border-white/5">
                <p className="text-[9px] font-bold text-blue-400 uppercase">Executive Suggestion</p>
                <p className="text-xs text-[#c6c6cd]/90 leading-normal mt-0.5 mb-3">
                  Offer a deferred phased-scoping agreement utilizing pre-approved capital limits first to bypass board freeze loops.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const acme = prospects.find(p => p.id === 'acme-corp');
                    if (acme) triggerDraftEmail(acme, 'Bypassing Q4 Budget Freeze', 'Bypassing paused spending limits block', 'Review Deferred Scopes');
                  }}
                  className="w-full text-center bg-blue-600/15 hover:bg-blue-600/25 text-blue-400 text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Draft Partner Strategy Email
                </button>
              </div>
            </div>

            {/* Intel Card 2: Procurement Speedup */}
            <div className="bg-[#0B111E] border border-white/5 rounded-2xl p-5 relative overflow-hidden shadow-2xl">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
              <div className="flex items-center justify-between mb-3">
                <span className="bg-indigo-500/10 text-indigo-400 text-[10px] font-extrabold px-2 py-0.5 rounded tracking-wide uppercase">
                  Buying Signal
                </span>
                <span className="text-[10px] font-mono text-neutral-500">2h ago</span>
              </div>
              <h5 className="text-xs font-bold text-white mb-1 uppercase tracking-wider font-sans">Security Clear Procurement</h5>
              <p className="text-xs text-neutral-300 leading-normal mb-4">
                David Miller at Nexus Systems requested security certificate credentials earlier than schedules. This correlates with early procurement closure values.
              </p>

              <div className="bg-[#050811] p-4 rounded-xl border border-white/5">
                <p className="text-[9px] font-bold text-blue-400 uppercase">Executive Suggestion</p>
                <p className="text-xs text-[#c6c6cd]/90 leading-normal mt-0.5 mb-3">
                  Pre-fill the executive master service contract draft and request David Miller's procurement team validation.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const nexus = prospects.find(p => p.id === 'nexus-systems');
                    if (nexus) {
                      setSelectedProspectId('nexus-systems');
                      setActiveTab('chat');
                    }
                  }}
                  className="w-full text-center bg-blue-600/15 hover:bg-blue-600/25 text-blue-400 text-[10px] font-bold py-2 rounded-lg uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Execute Early Signature
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
