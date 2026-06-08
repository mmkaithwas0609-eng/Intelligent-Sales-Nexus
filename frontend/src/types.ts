export type DealStage = 'Lead' | 'Qualified' | 'Discovery' | 'Proposal' | 'Negotiation' | 'Closing';

export interface Memory {
  id: string;
  type: 'BUYING SIGNAL' | 'OBJECTION' | 'BUDGET' | 'STAGE CHANGE';
  title: string;
  description: string;
  date: string;
}

export interface Prospect {
  id: string;
  name: string;
  company: string;
  title: string;
  value: number;
  stage: DealStage;
  healthScore: number;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  avatar: string;
  logoUrl: string;
  statusMessage: string;
  stakeholder: string;
  delayDays: number;
  nextAction: string;
  summary: string;
  memories: Memory[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  complexity: 'Low (Syntactic)' | 'Mid (Logical)' | 'Critical (Creative)';
  modelChosen: string;
  latency: string;
  cost: number;
  rationale: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'hindsight';
  text: string;
  timestamp: string;
  modelDetails?: string;
  cost?: string;
}
