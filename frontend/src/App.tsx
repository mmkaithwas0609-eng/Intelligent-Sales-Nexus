import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import PipelineView from './components/PipelineView';
import AuditView from './components/AuditView';
import DealIntelligenceChat from './components/DealIntelligenceChat';
import EmailDraftModal from './components/EmailDraftModal';
import { PROSPECTS } from './data';
import { Prospect, ChatMessage } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedProspectId, setSelectedProspectId] = useState<string>('acme-corp');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Custom draft email triggers
  const [draftModalOpen, setDraftModalOpen] = useState(false);
  const [draftProspect, setDraftProspect] = useState<Prospect | null>(null);
  const [draftMemoryTitle, setDraftMemoryTitle] = useState('');
  const [draftContext, setDraftContext] = useState('');
  const [draftActionName, setDraftActionName] = useState('');

  // Pre-initialize custom strategic intro messages from Hindsight AI for each account
  const [chatHistories, setChatHistories] = useState<Record<string, ChatMessage[]>>({
    'acme-corp': [
      {
        id: 'intro-acme',
        sender: 'hindsight',
        text: "Marcus Chen, I have fully indexed Sarah Chen's historical touchpoints.\n\nAcme Corp is stalling due to General Q4 budget freeze directives. Ask me how to draft a phased-allocation pilot or resolve their team capacity concern.",
        timestamp: '10:15 AM',
        modelDetails: "Hindsight Core",
        cost: "$0.00"
      }
    ],
    'nexus-systems': [
      {
        id: 'intro-nexus',
        sender: 'hindsight',
        text: "Technical clearing achieved. David Miller requested security credentials 2 weeks ahead of scheduled timelines.\n\nOur historical models report an 88% closing probability. Ask me to formulate early-pricing scripts or draft a master contract summary.",
        timestamp: '11:20 AM',
        modelDetails: "Hindsight Core",
        cost: "$0.00"
      }
    ],
    'zion-cloud': [
      {
        id: 'intro-zion',
        sender: 'hindsight',
        text: "Developers at Zion Cloud just triggered 1,240 API requests to verify model latency performance.\n\nAsk me how to pre-format their testing roadmap summaries for Elena's secure review.",
        timestamp: '11:58 AM',
        modelDetails: "Hindsight Core",
        cost: "$0.00"
      }
    ],
    'wayne-enterprises': [
      {
        id: 'intro-wayne',
        sender: 'hindsight',
        text: "Lucius Fox returned signed mutual terms from Wayne legal counsel with zero critical SLA modifications.\n\nI recommend sending our quick proposal review to finalize closing loops. Ask me to draft their next correspondence.",
        timestamp: '12:02 PM',
        modelDetails: "Hindsight Core",
        cost: "$0.00"
      }
    ]
  });

  const triggerDraftEmail = (
    prospect: Prospect, 
    memoryTitle: string, 
    context: string, 
    actionName: string
  ) => {
    setDraftProspect(prospect);
    setDraftMemoryTitle(memoryTitle);
    setDraftContext(context);
    setDraftActionName(actionName);
    setDraftModalOpen(true);
  };

  const handleOpenNewAnalysis = () => {
    const topic = prompt("Enter a company domain name to triage:", "stark-industries.com");
    if (!topic) return;
    
    alert(`CascadeFlow triggered evaluation on "${topic}".\nTriage completed.\nHindsight routed active stakeholder profile to Discovery queue.`);
    setActiveTab('pipeline');
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            prospects={PROSPECTS}
            setActiveTab={setActiveTab}
            setSelectedProspectId={setSelectedProspectId}
            triggerDraftEmail={triggerDraftEmail}
          />
        );
      case 'pipeline':
        return (
          <PipelineView
            prospects={PROSPECTS}
            setSelectedProspectId={setSelectedProspectId}
            setActiveTab={setActiveTab}
            triggerDraftEmail={triggerDraftEmail}
          />
        );
      case 'audit':
        return (
          <AuditView />
        );
      case 'chat':
        return (
          <DealIntelligenceChat
            prospects={PROSPECTS}
            selectedProspectId={selectedProspectId}
            setSelectedProspectId={setSelectedProspectId}
            chatHistories={chatHistories}
            setChatHistories={setChatHistories}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#101415] text-[#e0e3e5]">
      {/* Side Navigation Anchor */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        openNewAnalysis={handleOpenNewAnalysis} 
      />

      {/* Global Header Bar */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeAgentsCount={8}
      />

      {/* Main viewport area */}
      <main className="lg:ml-64 pt-20 px-4 sm:px-6 pb-20 lg:pb-8 max-w-[1600px] mx-auto min-h-screen">
        {renderActiveView()}
      </main>

      {/* Mobile Sticky Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#0f172a] border-t border-white/10 flex lg:hidden items-center justify-around px-4 z-40 select-none">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center gap-1 ${
            activeTab === 'dashboard' ? 'text-[#3b82f6]' : 'text-[#c6c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">dashboard</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Nexus</span>
        </button>
        <button
          onClick={() => setActiveTab('pipeline')}
          className={`flex flex-col items-center justify-center gap-1 ${
            activeTab === 'pipeline' ? 'text-[#3b82f6]' : 'text-[#c6c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">analytics</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Pipeline</span>
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`flex flex-col items-center justify-center gap-1 ${
            activeTab === 'audit' ? 'text-[#3b82f6]' : 'text-[#c6c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">history</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Logs</span>
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center justify-center gap-1 ${
            activeTab === 'chat' ? 'text-[#3b82f6]' : 'text-[#c6c6cd]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">forum</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">Advisory</span>
        </button>
      </div>

      {/* Persistent Smart drafting modal */}
      <EmailDraftModal
        isOpen={draftModalOpen}
        onClose={() => setDraftModalOpen(false)}
        prospect={draftProspect}
        memoryTitle={draftMemoryTitle}
        context={draftContext}
        actionName={draftActionName}
      />
    </div>
  );
}
