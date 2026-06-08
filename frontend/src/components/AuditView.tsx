import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_AUDIT_LOGS, COST_DATA } from '../data';
import { AuditLog } from '../types';

export default function AuditView() {
  const [selectedModelFilter, setSelectedModelFilter] = useState<string>('All Models');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(MOCK_AUDIT_LOGS);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Filter logic
  const filteredLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      const matchesModel = 
        selectedModelFilter === 'All Models' || 
        log.modelChosen.toLowerCase().includes(selectedModelFilter.split(' ')[0].toLowerCase());
      
      const matchesSearch = 
        searchFilter === '' ||
        log.modelChosen.toLowerCase().includes(searchFilter.toLowerCase()) ||
        log.rationale.toLowerCase().includes(searchFilter.toLowerCase()) ||
        log.complexity.toLowerCase().includes(searchFilter.toLowerCase());

      return matchesModel && matchesSearch;
    });
  }, [selectedModelFilter, searchFilter]);

  useEffect(() => {
    let mounted = true;

    const pad = (n: number) => String(n).padStart(2, '0');

    const fetchLogs = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('http://localhost:8000/api/routing-logs');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();

        const mapped: AuditLog[] = (Array.isArray(data) ? data : []).map((item: any, idx: number) => {
          const created = item.created_at ? new Date(item.created_at) : new Date();
          const timestamp = `${pad(created.getHours())}:${pad(created.getMinutes())}:${pad(created.getSeconds())}`;

          return {
            id: item.id ?? `${item.model_chosen ?? item.modelChosen}-${idx}-${created.getTime()}`,
            modelChosen: item.model_chosen ?? item.modelChosen ?? 'Unknown',
            latency: item.latency_ms != null ? `${item.latency_ms}ms` : (item.latency ?? '0ms'),
            timestamp,
            complexity: item.complexity ?? 'Unknown',
            cost: typeof item.cost === 'number' ? item.cost : parseFloat(item.cost) || 0,
            rationale: item.rationale ?? '',
          } as AuditLog;
        });

        if (mounted && mapped.length > 0) {
          setAuditLogs(mapped);
        }
      } catch (err) {
        // keep using MOCK_AUDIT_LOGS as a fallback
        console.error('Failed to fetch routing logs:', err);
        if (mounted && (!auditLogs || auditLogs.length === 0)) setAuditLogs(MOCK_AUDIT_LOGS);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };

    fetchLogs();
    const intervalId = setInterval(fetchLogs, 10000);
    return () => {
      mounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div id="audit-view" className="space-y-6">
      {/* Visualizations Section */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Cost Savings SVG Chart (8 Cols) */}
        <div className="xl:col-span-8 bg-[#0B111E] border border-white/5 rounded-2xl p-6 flex flex-col justify-between select-none min-h-[300px] shadow-2xl">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-500">bar_chart</span>
                Cost Efficiency Analysis
              </h3>
              <p className="text-[11px] font-medium text-neutral-400">30-Day Cascade Routing vs. GPT-4o Frontier Baseline</p>
            </div>
            
            <div className="flex items-center gap-4 text-xs font-semibold mr-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
                <span className="text-white font-medium">CascadeFlow</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-500"></span>
                <span className="text-white font-medium">Static Baseline</span>
              </div>
            </div>
          </div>

          {/* Interactive CSS SVG Bar Plot */}
          <div className="flex-1 flex items-end gap-3 border-b border-white/5 pb-2 min-h-[160px] relative px-2">
            {COST_DATA.map((d, index) => {
              // Convert values into percentages of high budget $10,000 baseline
              const staticPercent = (d.static / 10000) * 100;
              const cascadePercent = (d.cascade / 10000) * 100;

              return (
                <div key={d.week} className="flex-grow flex flex-col items-center group cursor-pointer relative">
                  {/* Outer baseline bar */}
                  <div className="w-full relative h-[140px] flex items-end justify-center gap-1">
                    {/* Static Baseline Bar */}
                    <div 
                      className="w-4 bg-slate-650/25 group-hover:bg-slate-600/35 rounded-t transition-all"
                      style={{ height: `${staticPercent}%` }}
                      title={`Static standard cost: $${d.static.toLocaleString()}`}
                    ></div>

                    {/* CascadeFlow Bar */}
                    <div 
                      className="w-4 bg-blue-600 group-hover:bg-blue-500 rounded-t transition-all relative"
                      style={{ height: `${cascadePercent}%` }}
                    >
                      {/* Floating tooltip on hover */}
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-[#050811] text-[9px] font-mono text-blue-400 px-1.5 py-0.5 border border-white/10 rounded pointer-events-none whitespace-nowrap transition-opacity shadow-lg">
                        ${d.cascade.toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] text-neutral-400 mt-2 font-mono">{d.week}</span>
                </div>
              );
            })}

            <div className="absolute right-2 top-2 text-right">
              <div className="text-emerald-400 text-3xl font-black">64.2%</div>
              <div className="text-[9px] font-bold text-neutral-450 uppercase tracking-widest mt-0.5">Total Savings</div>
            </div>
          </div>
        </div>

        {/* Latency and Model distribution (4 Cols) */}
        <div className="xl:col-span-4 flex flex-col gap-6">
          <div className="flex-1 bg-[#0B111E] border border-white/5 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden select-none shadow-2xl">
            <div className="z-10">
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Average Cascade Latency</p>
              <h4 className="text-3xl font-extrabold text-white mt-1 font-mono">242ms</h4>
              <div className="text-emerald-400 flex items-center gap-1 text-[11px] font-bold mt-2">
                <span className="material-symbols-outlined text-[13px]">arrow_downward</span>
                Down 18% vs last week
              </div>
            </div>
            <div className="absolute bottom-1 right-2 opacity-10">
              <span className="material-symbols-outlined !text-[80px]">bolt</span>
            </div>
          </div>

          <div className="flex-1 bg-[#0B111E] border border-white/5 rounded-2xl p-6 flex flex-col justify-between select-none shadow-2xl">
            <div>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Active Model Distribution</p>
              
              {/* Distribution Horizontal bar */}
              <div className="flex gap-1 h-3 rounded-full mt-4 overflow-hidden bg-white/5">
                <div className="bg-blue-600 h-full" style={{ width: '62%' }} title="Llama-3-8b (62%)"></div>
                <div className="bg-slate-400 h-full" style={{ width: '28%' }} title="Qwen-2.5-72b (28%)"></div>
                <div className="bg-emerald-400 h-full" style={{ width: '10%' }} title="GPT-4o (10%)"></div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 text-xs font-semibold">
                <div>
                  <div className="text-[10px] opacity-75 text-neutral-400">Llama-3</div>
                  <div className="font-bold text-white">62%</div>
                </div>
                <div>
                  <div className="text-[10px] opacity-75 text-neutral-400">Qwen-2.5</div>
                  <div className="font-bold text-neutral-400">28%</div>
                </div>
                <div>
                  <div className="text-[10px] opacity-75 text-neutral-400">GPT-4o</div>
                  <div className="font-bold text-emerald-400">10%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Audit Table Grid */}
      <section className="bg-[#0B111E] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0a0f1b]/50">
          <h3 className="text-base font-bold text-white uppercase tracking-wide">Routing Audit Trail</h3>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search filter within logs */}
            <input
              type="text"
              placeholder="Search traces..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="bg-[#050811] text-xs border border-white/10 rounded-lg px-3 py-1.5 focus:border-blue-500 outline-none placeholder:text-neutral-500 text-white"
            />

            {/* Model select filter dropdown */}
            <select
              value={selectedModelFilter}
              onChange={(e) => setSelectedModelFilter(e.target.value)}
              className="bg-[#050811] text-xs border border-white/10 rounded-lg px-3 py-1.5 text-white/90 focus:ring-0 outline-none"
            >
              <option>All Models</option>
              <option>Llama-3</option>
              <option>Qwen-2.5</option>
              <option>GPT-4o</option>
            </select>
          </div>
        </div>

        {/* Complete Decision Audit Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#050811] text-neutral-400 font-semibold text-xs border-b border-white/5 select-none uppercase tracking-wider">
                <th className="px-6 py-3.5">Timestamp</th>
                <th className="px-6 py-3.5">Complexity</th>
                <th className="px-6 py-3.5">Model Selected</th>
                <th className="px-6 py-3.5">Latency</th>
                <th className="px-6 py-3.5">Routing Cost</th>
                <th className="px-6 py-3.5">Executive Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-[#c6c6cd]">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => {
                  const isCritical = log.complexity.includes('Critical');
                  const isMid = log.complexity.includes('Mid');

                  return (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className={`hover:bg-white/[0.02] transition-colors cursor-pointer ${
                        selectedLog?.id === log.id ? 'bg-blue-500/5 text-white border-l-2 border-l-blue-500' : ''
                      }`}
                    >
                      <td className="px-6 py-4 font-mono">{log.timestamp}</td>
                      <td className="px-6 py-4 font-semibold">
                        <span className={`inline-flex items-center gap-1.5 ${isCritical ? 'text-red-400' : isMid ? 'text-amber-400' : 'text-blue-400'}`}>
                          <span className={`w-1.5 h-3 rounded-full ${isCritical ? 'bg-red-500' : isMid ? 'bg-amber-400' : 'bg-blue-600'}`}></span>
                          {log.complexity}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-white">
                        {log.modelChosen}
                      </td>
                      <td className="px-6 py-4 font-mono">{log.latency}</td>
                      <td className="px-6 py-4 font-mono font-semibold text-emerald-400">
                        ${log.cost.toFixed(4)}
                      </td>
                      <td className="px-6 py-4 font-medium italic text-neutral-400 select-none">
                        {log.rationale}
                      </td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                   <td colSpan={6} className="px-6 py-12 text-center text-neutral-400">
                    No routing audit logs match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Dialog Details of Selected Router Trace */}
        {selectedLog && (
          <div className="bg-[#050811] p-5 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <p className="text-[10px] font-bold text-neutral-500 uppercase">Triage Diagnostics Panel</p>
              <h5 className="text-white font-bold text-sm mt-1 uppercase tracking-wider">
                Model Choice: {selectedLog.modelChosen} ({selectedLog.complexity})
              </h5>
              <p className="text-xs text-neutral-300 mt-1 italic">
                Sufficient rationale logic: "{selectedLog.rationale}"
              </p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => alert(`Diagnostics code: HO-${selectedLog.id.toUpperCase()}-NOMINAL`)}
                className="bg-white/5 hover:bg-white/10 text-white text-[11px] font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Inspect Token Vector
              </button>
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="bg-red-500/10 hover:bg-red-500/25 text-red-400 text-[11px] font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Close Trace details
              </button>
            </div>
          </div>
        )}

        <div className="px-6 py-4 bg-[#050811]/50 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[#c6c6cd]">
            Showing 1-{filteredLogs.length} of {filteredLogs.length} traces synced
          </span>
          <div className="flex gap-1">
            <button className="w-8 h-8 rounded border border-white/10 flex items-center justify-center hover:bg-white/5 bg-[#050811]">
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
            </button>
            <button className="w-8 h-8 rounded bg-blue-600 text-white font-mono text-xs">1</button>
            <button className="w-8 h-8 rounded border border-white/10 flex items-center justify-center hover:bg-white/5 bg-[#050811]">
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
