import React, { useState, useEffect, useRef } from 'react';
import { Prospect, ChatMessage } from '../types';

interface DealIntelligenceChatProps {
  prospects: Prospect[];
  selectedProspectId: string;
  setSelectedProspectId: (id: string) => void;
  chatHistories: Record<string, ChatMessage[]>;
  setChatHistories: React.Dispatch<React.SetStateAction<Record<string, ChatMessage[]>>>;
}

export default function DealIntelligenceChat({
  prospects,
  selectedProspectId,
  setSelectedProspectId,
  chatHistories,
  setChatHistories
}: DealIntelligenceChatProps) {
  const activeProspect = prospects.find((p) => p.id === selectedProspectId) || prospects[0];
  const messages = chatHistories[activeProspect.id] || [];

  const [inputMsg, setInputMsg] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingText, setLoadingText] = useState('Hindsight retrieving memories...');
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new message arrivals
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isGenerating]);

  // Handle send message logic using our full-stack Express API route
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMsg.trim() || isGenerating) return;

    const userMessageText = inputMsg;
    setInputMsg('');

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: userMessageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Append user message immediately
    const updatedHistory = [...messages, userMsg];
    setChatHistories({
      ...chatHistories,
      [activeProspect.id]: updatedHistory
    });

    setIsGenerating(true);
    
    // Cycle helpful loading messages to align with 'veo' or long retrieval designs
    const loadIntervs = [
      'Pinpointing active transcripts...',
      'Retrieving Hindsight memory maps...',
      'Structuring proposal response vectors...'
    ];
    let intervalIdx = 0;
    const intervalId = setInterval(() => {
      setLoadingText(loadIntervs[intervalIdx % loadIntervs.length]);
      intervalIdx++;
    }, 1100);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory,
          companyName: activeProspect.company,
          stakeholder: activeProspect.name,
          stage: activeProspect.stage,
          value: activeProspect.value,
          summary: activeProspect.summary,
          memoryList: activeProspect.memories
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with routing gateway.");
      }

      const reply: ChatMessage = await response.json();
      
      clearInterval(intervalId);
      setChatHistories((prev) => ({
        ...prev,
        [activeProspect.id]: [...(prev[activeProspect.id] || []), reply]
      }));

    } catch (err: any) {
      console.error(err);
      clearInterval(intervalId);
      // Fail gracefully with resilient executive-level static advice
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'hindsight',
        text: `### Memory Stream Alignment Error\n\nI encountered a timeout connecting to the AI synthesis gateway. However, based on our **Local Memories records**, here is my executive advisory:\n\n* **Stakeholder:** ${activeProspect.name}\n* **Target deal:** ${activeProspect.company} ($${activeProspect.value.toLocaleString()})\n* **Recommended Next Action:** *${activeProspect.nextAction}*\n\nPlease configure your **GEMINI_API_KEY** in the secrets settings panel of Google AI Studio for active real-time synthesis.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelDetails: "Local Heuristics Engine (Key Offline)",
        cost: "$0.00"
      };
      setChatHistories((prev) => ({
        ...prev,
        [activeProspect.id]: [...(prev[activeProspect.id] || []), errorMsg]
      }));
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Draft text copied to your clipboard.");
  };

  return (
    <div id="deal-intelligence-panel" className="h-[calc(100vh-10rem)] flex flex-col xl:flex-row bg-[#0B111E] rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
      
      {/* COLUMN 1: Dynamic Chat & Prospect Triage selection */}
      <section className="flex-grow flex flex-col bg-[#050811] border-r border-white/5">
        
        {/* Deal Navigation Switcher Applets bar */}
        <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center bg-[#0a0f1b]/60 gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="material-symbols-outlined text-blue-400">forum</span>
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-neutral-400 uppercase leading-none mb-1">Active Deal Stream</label>
              <select
                value={activeProspect.id}
                onChange={(e) => setSelectedProspectId(e.target.value)}
                className="bg-[#0B111E] text-xs font-bold text-white border border-white/10 rounded-lg px-2.5 py-1 focus:ring-0 focus:outline-none"
              >
                {prospects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.company} · {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              Memory-Linked Core
            </span>
          </div>
        </div>

        {/* Message Feeds Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar text-xs">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center max-w-sm mx-auto opacity-70 border border-none">
              <div className="w-12 h-12 rounded-full bg-[#0B111E] flex items-center justify-center text-blue-400 mb-4 shadow-xl">
                <span className="material-symbols-outlined text-[24px]">psychology</span>
              </div>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase">Executive Assistant Inactive</h4>
              <p className="text-xs text-[#c6c6cd] mt-2 leading-relaxed">
                Connect and sync historical objections. Ask Hindsight about her budget blockers or request an optimized draft email.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-xl border ${
                      isUser
                        ? 'border-white/5 bg-[#0B111E] text-white shadow-lg'
                        : 'bg-white/[0.02] border-white/[0.03] text-[#e0e3e5] relative pl-5 signal-glow bg-gradient-to-r from-blue-500/5 to-transparent'
                    }`}
                  >
                    {/* Visual left accent bar for AI signals */}
                    {!isUser && (
                      <div className="absolute top-0 left-0 bottom-0 w-1 bg-blue-600"></div>
                    )}

                    {!isUser && (
                      <div className="flex items-center gap-1 text-[9px] font-bold text-blue-400 uppercase tracking-widest mb-2 select-none">
                        <span className="material-symbols-outlined text-[12px] font-extrabold" style={{ fontVariationSettings: "'FILL' 1" }}>
                          history
                        </span>
                        Hindsight Memory Recall
                      </div>
                    )}

                    {/* Renders main prompt text (with robust formatting) */}
                    <p className="whitespace-pre-wrap leading-relaxed prose prose-invert prose-xs text-[12px]">
                      {msg.text}
                    </p>

                    {/* Metadata indicators */}
                    {!isUser && (
                      <div className="mt-4 pt-2 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-[#c6c6cd]">
                        <span>
                          {msg.modelDetails || "gemini-2.5-flash"} · {msg.cost || "$0.0004"}
                        </span>
                        <button
                          onClick={() => copyToClipboard(msg.text)}
                          className="text-[#c6c6cd] hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
                          title="Copy Draft text"
                        >
                          <span className="material-symbols-outlined text-[13px]">content_copy</span>
                          Copy
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="mt-1 text-[10px] font-bold text-neutral-500 px-1 uppercase tracking-wider">
                    {isUser ? 'You' : 'Hindsight AI'} · {msg.timestamp}
                  </span>
                </div>
              );
            })
          )}

          {/* Thinking dynamic state layout */}
          {isGenerating && (
            <div className="flex flex-col items-start">
              <div className="bg-[#0B111E]/45 max-w-[80%] p-4 rounded-xl border border-white/5 text-[#c6c6cd] italic leading-normal flex items-center gap-3">
                <span className="material-symbols-outlined animate-spin text-blue-400 text-[18px]">sync</span>
                <span>{loadingText}</span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Dynamic User Text Area chat utility */}
        <div className="p-4 bg-[#0a0f1b]/50 border-t border-white/5">
          <form onSubmit={handleSendMessage} className="relative flex gap-2 w-full">
            <textarea
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={`Query Hindsight regarding ${activeProspect.name}'s timelines...`}
              className="w-full bg-[#020408] border border-white/10 rounded-xl p-3 pr-16 text-xs text-white focus:border-blue-500 focus:ring-0 outline-none transition-all resize-none h-16 placeholder:text-[#c6c6cd]/40"
            />
            <button
              type="submit"
              disabled={isGenerating || !inputMsg.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/30 text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 disabled:scale-100 transition-all cursor-pointer shadow-lg shadow-blue-500/20"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </form>
          <div className="flex justify-between text-[10px] text-neutral-500 mt-2 select-none tracking-wider font-semibold">
            <span>Shift+Enter for newline</span>
            <span>Gemini Engine Link Connected</span>
          </div>
        </div>
      </section>

      {/* COLUMN 2: Prospect Profile Metadata */}
      <section className="w-full xl:w-72 bg-[#0C1527] border-r border-white/5 overflow-y-auto p-5 select-none custom-scrollbar">
        <div className="text-center mb-6">
          <div className="w-20 h-20 rounded-full mx-auto p-0.5 border-2 border-blue-600 mb-3 overflow-hidden">
            <img
              src={activeProspect.avatar}
              alt={activeProspect.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <h2 className="text-base font-black text-white leading-tight">{activeProspect.name}</h2>
          <p className="text-[11px] font-semibold text-neutral-400 mt-0.5">{activeProspect.title} at {activeProspect.company}</p>

          <div className="mt-4 p-3 bg-[#050811] rounded-xl border border-white/5 flex flex-col items-center">
            <span className="text-[9px] font-bold text-[#c6c6cd] uppercase tracking-wider mb-1">Opportunity Score</span>
            <div className="text-3xl font-black text-blue-400 tracking-tight">
              {activeProspect.healthScore}
              <span className="text-xs font-semibold text-[#c6c6cd] opacity-50 ml-0.5">/100</span>
            </div>
            {/* Health slider */}
            <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
              <div 
                className={`h-full ${activeProspect.healthScore < 50 ? 'bg-red-500' : 'bg-blue-600'}`} 
                style={{ width: `${activeProspect.healthScore}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Strategic Grid */}
        <div className="space-y-6">
          <div>
            <h4 className="text-[10px] font-bold text-[#c6c6cd] uppercase tracking-widest mb-3 border-b border-white/5 pb-1 select-none">
              Deal Parameters
            </h4>
            
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-[#c6c6cd]/55 uppercase">Value (yr)</span>
                <span className="font-mono font-bold text-white mt-0.5">${activeProspect.value.toLocaleString()}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-[#c6c6cd]/55 uppercase">Deal Level</span>
                <span className={`font-bold mt-0.5 ${activeProspect.confidence === 'HIGH' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {activeProspect.confidence}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-[#c6c6cd]/55 uppercase">Active stage</span>
                <span className="font-semibold text-white mt-0.5">{activeProspect.stage}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-[#c6c6cd]/55 uppercase">Decision Maker</span>
                <span className="font-semibold text-emerald-400 mt-0.5 uppercase">VERIFIED</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-[#c6c6cd] uppercase tracking-widest mb-3 border-b border-white/5 pb-1 select-none">
              Governance sequence
            </h4>
            <div className="flex flex-col gap-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span className="font-medium">Lead Discovery</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span className="font-medium">Technical Scoping</span>
              </div>
              <div className="flex items-center gap-2 text-blue-400 bg-blue-500/5 py-1 px-2 rounded border border-blue-500/10">
                <span className="material-symbols-outlined text-[16px] animate-pulse">radio_button_checked</span>
                <span className="font-bold">Active Contract Clearance</span>
              </div>
              <div className="flex items-center gap-2 opacity-35">
                <span className="material-symbols-outlined text-[16px]">radio_button_unchecked</span>
                <span className="font-medium">Sign-off chasing</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
            <div className="flex items-center gap-1 text-[10px] font-bold text-blue-400 uppercase tracking-wider mb-1 select-none">
              <span className="material-symbols-outlined text-[12px]">lightbulb</span>
              Executive Habit
            </div>
            <p className="text-[11px] text-[#c6c6cd] leading-normal font-medium">
              Sarah typically answers email structures around Tuesday morning. Propose next meeting in that segment.
            </p>
          </div>
        </div>
      </section>

      {/* COLUMN 3: Memory Timeline */}
      <section className="w-full xl:w-72 bg-[#0B111E] overflow-y-auto p-5 custom-scrollbar">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Hindsight Timeline</h3>
          <span className="material-symbols-outlined text-neutral-400 hover:text-blue-400 cursor-pointer text-[18px]">
            filter_list
          </span>
        </div>

        <div className="relative pl-3">
          {/* Main timeline line */}
          <div className="absolute left-[13px] top-2 bottom-2 w-px bg-white/10"></div>

          <div className="space-y-6">
            {activeProspect.memories.map((m) => {
              const buySig = m.type === 'BUYING SIGNAL';
              const objection = m.type === 'OBJECTION';
              const budget = m.type === 'BUDGET';

              return (
                <div key={m.id} className="relative pl-6">
                  {/* Indicator bullet */}
                  <div className={`absolute left-0 top-1.5 w-7 h-7 -translate-x-[15px] rounded-full bg-[#050811] border-2 ${
                    buySig ? 'border-blue-500 shadow-sm shadow-blue-500/35' : objection ? 'border-red-500' : budget ? 'border-amber-400' : 'border-emerald-400'
                  } flex items-center justify-center z-10`}>
                    <span className={`material-symbols-outlined text-[14px] ${
                      buySig ? 'text-blue-400' : objection ? 'text-red-400' : budget ? 'text-amber-400' : 'text-emerald-400'
                    }`} style={{ fontVariationSettings: "'FILL' 1" }}>
                      {buySig ? 'trending_up' : objection ? 'warning' : budget ? 'payments' : 'task_alt'}
                    </span>
                  </div>

                  {/* Card wrapper */}
                  <button
                    onClick={() => {
                      setInputMsg(`Query hindsight: regarding memory "${m.title}" (${m.date}). What is our active approach to resolve this objection or maximize this buying signal?`);
                    }}
                    className="w-full text-left bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 rounded-lg p-3 transition-colors cursor-pointer block group outline-none animate-fade-in"
                    title="Click to paste trigger request"
                  >
                    <div className="flex justify-between items-start mb-1 select-none">
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded leading-none ${
                        buySig 
                          ? 'bg-blue-500/10 text-blue-400' 
                          : objection 
                            ? 'bg-red-500/10 text-red-300' 
                            : budget 
                              ? 'bg-amber-400/10 text-amber-300' 
                              : 'bg-emerald-500/10 text-emerald-300'
                      }`}>
                        {m.type}
                      </span>
                      <span className="text-[9px] font-mono text-[#c6c6cd]">{m.date}</span>
                    </div>
                    <h5 className="text-[11px] font-bold text-white group-hover:text-blue-400 transition-colors">{m.title}</h5>
                    <p className="text-[11px] text-neutral-400 leading-normal mt-0.5">{m.description}</p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
