import { Prospect, AuditLog } from './types';

export const PROSPECTS: Prospect[] = [
  {
    id: 'acme-corp',
    name: 'Sarah Chen',
    company: 'Acme Corp',
    title: 'VP Infrastructure',
    value: 850000,
    stage: 'Discovery',
    healthScore: 32,
    confidence: 'MEDIUM',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&auto=format&fit=crop&q=80',
    statusMessage: "Critical budget concerns identified following the CFO's fiscal Q4 guidelines.",
    stakeholder: 'Sarah Chen',
    delayDays: 14,
    nextAction: 'Resolve Budget Objection',
    summary: 'Acme Corp is planning a cloud-native migration to Kubernetes. Although Sarah is an internal champion, general Q4 spending caps imposed by corporate have caused critical delays in finalizing discovery scopes.',
    memories: [
      {
        id: 'acme-m1',
        type: 'BUYING SIGNAL',
        title: 'Tech Stack Alignment',
        description: 'Sarah confirmed that their shift to Kubernetes matches our native container configuration pattern.',
        date: 'Oct 14'
      },
      {
        id: 'acme-m2',
        type: 'OBJECTION',
        title: 'Resource Constraint',
        description: "Expressed severe concern about team capacity to implement integrations during peak retail seasons.",
        date: 'Oct 12'
      },
      {
        id: 'acme-m3',
        type: 'BUDGET',
        title: 'Fiscal Cycle spending caps',
        description: 'CFO imposed general Q4 freezing parameters, decoupling custom cloud deployments from rapid approval routes.',
        date: 'Oct 10'
      },
      {
        id: 'acme-m4',
        type: 'STAGE CHANGE',
        title: 'Qualified Lead',
        description: 'BANT criteria met. Initial discovery calls completed with consensus on operational efficiency gains.',
        date: 'Oct 05'
      }
    ]
  },
  {
    id: 'nexus-systems',
    name: 'David Miller',
    company: 'Nexus Systems',
    title: 'VP Procurement & Security',
    value: 1240000,
    stage: 'Closing',
    healthScore: 88,
    confidence: 'HIGH',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=100&auto=format&fit=crop&q=80',
    statusMessage: 'Security audits cleared. Procurement is actively reviewing the master service agreement.',
    stakeholder: 'David Miller',
    delayDays: 4,
    nextAction: 'Schedule Implementation Call',
    summary: 'Nexus Systems represents our secondary-largest pipeline value. Technical scoping is 100% completed and we have cleared their complex multi-regional GDPR security review.',
    memories: [
      {
        id: 'nexus-m1',
        type: 'BUYING SIGNAL',
        title: 'Procurement Fast-Track',
        description: 'David submitted formal expedited routing document requesting security certificates 2 weeks ahead of schedules.',
        date: '2 hours ago'
      },
      {
        id: 'nexus-m2',
        type: 'STAGE CHANGE',
        title: 'Security Clearance Completed',
        description: 'SecOps team approved the enterprise SOC2 package with zero exclusions of data.',
        date: 'Oct 08'
      }
    ]
  },
  {
    id: 'zion-cloud',
    name: 'Elena Rodriguez',
    company: 'Zion Cloud',
    title: 'Cloud Services Lead',
    value: 450000,
    stage: 'Discovery',
    healthScore: 64,
    confidence: 'HIGH',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&auto=format&fit=crop&q=80',
    statusMessage: 'Technical evaluation of cloud APIs completed with clean execution scopes.',
    stakeholder: 'Elena Rodriguez',
    delayDays: 2,
    nextAction: 'Confirm Technical Requirements',
    summary: 'Elena is verifying multi-cloud routing capabilities. They are currently testing Sandbox APIs to confirm low memory retries.',
    memories: [
      {
        id: 'zion-m1',
        type: 'STAGE CHANGE',
        title: 'Discovery Scopes Parsed',
        description: 'Transcripts analyzed from the call yesterday indicate 100% completion on essential requirements criteria.',
        date: '3 hours ago'
      },
      {
        id: 'zion-m2',
        type: 'BUYING SIGNAL',
        title: 'Sandbox Integration Active',
        description: 'Developers from Zion Cloud triggered 1,240 test requests to verify model distribution parameters.',
        date: 'Yesterday'
      }
    ]
  },
  {
    id: 'wayne-enterprises',
    name: 'Lucius Fox',
    company: 'Wayne Enterprises',
    title: 'Chief of Applied Technology',
    value: 1100000,
    stage: 'Negotiation',
    healthScore: 95,
    confidence: 'HIGH',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&auto=format&fit=crop&q=80',
    statusMessage: 'Wayne Legal team approved MSA draft. Awaiting final pricing execution authorization.',
    stakeholder: 'Lucius Fox',
    delayDays: 1,
    nextAction: 'Final Signature Chase',
    summary: 'Wayne Enterprises is implementing structured core defense networking protocols. Our AI solution matches their rigid isolated node routing standards perfectly.',
    memories: [
      {
        id: 'wayne-m1',
        type: 'STAGE CHANGE',
        title: 'Legal Clearing Done',
        description: 'Received MSA packet copy with minimal adjustments to the SLA limits.',
        date: '1 hour ago'
      },
      {
        id: 'wayne-m2',
        type: 'BUYING SIGNAL',
        title: 'Executive Support Confirmed',
        description: 'Board of Wayne Ent. cleared specific capital deployment allocations for networking upgrades.',
        date: '3 days ago'
      }
    ]
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '14:24:02.11',
    complexity: 'Low (Syntactic)',
    modelChosen: 'Llama-3-8b',
    latency: '142ms',
    cost: 0.0002,
    rationale: 'Routine intent: greeting/setup. Sub-10B parameter sufficient.'
  },
  {
    id: 'log-2',
    timestamp: '14:22:58.45',
    complexity: 'Mid (Logical)',
    modelChosen: 'Qwen-2.5-72b',
    latency: '415ms',
    cost: 0.0042,
    rationale: 'Multi-turn context requires higher reasoning density and semantic alignment.'
  },
  {
    id: 'log-3',
    timestamp: '14:19:12.03',
    complexity: 'Critical (Creative)',
    modelChosen: 'GPT-4o',
    latency: '890ms',
    cost: 0.0310,
    rationale: 'Complex multi-layered objection detected regarding data residency. Frontier model requested.'
  },
  {
    id: 'log-4',
    timestamp: '14:15:44.91',
    complexity: 'Low (Syntactic)',
    modelChosen: 'Llama-3-8b',
    latency: '138ms',
    cost: 0.0002,
    rationale: 'Simple data formatting check. Real-time high-speed routing triggered.'
  },
  {
    id: 'log-5',
    timestamp: '13:58:10.22',
    complexity: 'Mid (Logical)',
    modelChosen: 'Qwen-2.5-72b',
    latency: '390ms',
    cost: 0.0040,
    rationale: 'Pricing breakdown request. Medium-density logical calculation needed.'
  },
  {
    id: 'log-6',
    timestamp: '13:22:15.04',
    complexity: 'Low (Syntactic)',
    modelChosen: 'Llama-3-8b',
    latency: '128ms',
    cost: 0.0002,
    rationale: 'Rep feedback validation. Real-time routing verified nominal.'
  },
  {
    id: 'log-7',
    timestamp: '12:04:11.89',
    complexity: 'Critical (Creative)',
    modelChosen: 'GPT-4o',
    latency: '912ms',
    cost: 0.0305,
    rationale: 'Strategic proposal comparison with legacy vendor contracts.'
  }
];

export const COST_DATA = [
  { week: 'WK 1', cascade: 4000, static: 9000 },
  { week: 'WK 2', cascade: 3500, static: 8500 },
  { week: 'WK 3', cascade: 3000, static: 9500 },
  { week: 'WK 4', cascade: 2500, static: 9200 },
  { week: 'WK 5', cascade: 2200, static: 8800 },
  { week: 'WK 6', cascade: 2800, static: 10000 }
];
