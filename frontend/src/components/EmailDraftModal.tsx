import React, { useState, useEffect } from 'react';
import { Prospect } from '../types';

interface EmailDraftModalProps {
  isOpen: boolean;
  onClose: () => void;
  prospect: Prospect | null;
  memoryTitle: string;
  context: string;
  actionName: string;
}

export default function EmailDraftModal({
  isOpen,
  onClose,
  prospect,
  memoryTitle,
  context,
  actionName
}: EmailDraftModalProps) {
  const [draftText, setDraftText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !prospect) return;

    const fetchDraft = async () => {
      setIsLoading(true);
      setDraftText('');
      try {
        const response = await fetch('/api/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            companyName: prospect.company,
            stakeholder: prospect.name,
            context: `${memoryTitle} (${context})`,
            nextAction: prospect.nextAction
          })
        });

        if (!response.ok) throw new Error("Drafting endpoint offline.");
        const data = await response.json();
        setDraftText(data.email || '');
      } catch (err) {
        console.warn("API drafting error, using premium local backup template:", err);
        // Resilient fallback draft matching chosen prospect details
        setDraftText(`Subject: Resolving Collaboration roadmap details - ${prospect.company}

Dear ${prospect.name},

It was excellent aligning with your roadmap priorities during our review.

Regarding the ${memoryTitle} objection you raised, we fully appreciate the need for operational pacing. Given this, we are ready to offer a deferred deployment window where our solutions engineers take 100% of the active manual scoping work. This ensures your active development cycles remain undisturbed during Q4 retail peaks.

Additionally, we can structure our service levels with deferred billing models aligned with your corporate fiscal calendar rules.

Let me know if a brief 10-minute touchpoint this Tuesday fits your calendar.

Warm regards,

Strategic Partnerships Director
Hindsight AI`);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDraft();
  }, [isOpen, prospect, memoryTitle, context]);

  if (!isOpen || !prospect) return null;

  const handleCopyText = () => {
    navigator.clipboard.writeText(draftText);
    alert("Email draft successfully copied to clipboard.");
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 select-none">
        {/* Header bar */}
        <div className="px-6 py-4 border-b border-white/5 bg-[#050505] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-400">history_edu</span>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-neutral-450 uppercase leading-none">AI Strategic drafting</span>
              <span className="text-white font-bold text-sm tracking-wide mt-1">
                Draft: {actionName}
              </span>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Text draft preview body */}
        <div className="p-6 space-y-4">
          <div className="p-3 bg-[#050505]/75 rounded-lg border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center text-xs text-neutral-400 gap-2">
            <div>
              <span className="font-bold uppercase text-white/50">Recipient:</span> {prospect.name} ({prospect.company})
            </div>
            <div>
              <span className="font-bold uppercase text-white/50">Triggers:</span> {memoryTitle}
            </div>
          </div>

          <div className="relative">
            {isLoading ? (
              <div className="h-64 rounded-xl bg-[#050505] border border-white/5 flex flex-col items-center justify-center text-center p-4">
                <span className="material-symbols-outlined animate-spin text-indigo-400 text-[32px] mb-3">sync</span>
                <h5 className="text-white text-xs font-bold uppercase tracking-widest">Querying Drafting Agent...</h5>
                <p className="text-[11px] text-neutral-450 mt-1">Applying executive persuasion parameters</p>
              </div>
            ) : (
              <textarea
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                className="w-full h-64 bg-[#050505] border border-white/5 rounded-xl p-4 text-xs font-serif leading-relaxed text-[#e0e3e5] focus:ring-0 focus:border-indigo-500 outline-none custom-scrollbar resize-none"
              />
            )}
          </div>
        </div>

        {/* Footer controls */}
        <div className="px-6 py-4 bg-[#050505] border-t border-white/5 flex justify-between items-center gap-3">
          <span className="text-[10px] font-mono font-bold text-[#728299] uppercase tracking-widest">
            Ready to integrate with Hindsight Mail
          </span>
          
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleCopyText}
              disabled={isLoading || !draftText}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider px-5 py-2 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
              Copy & Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
