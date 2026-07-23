export type Sentiment = 'positivo' | 'neutro' | 'negativo';
export type RiskLevel = 'basso' | 'medio' | 'alto';
export type VersionType = 'empatica' | 'assertiva' | 'manageriale' | 'peer';

export interface Versions {
  empatica: string;
  assertiva: string;
  manageriale: string;
  peer: string;
}

export interface Analysis {
  id: string;
  sender_id: string;
  raw_input: string;
  rewritten_text: string;
  sbi_situation: string;
  sbi_behavior: string;
  sbi_impact: string;
  sentiment: Sentiment;
  risk_level: RiskLevel;
  suggestions: string;
  versions: Versions;
  created_at: string;
}

export interface SentRecord {
  id: string;
  sender_id: string;
  recipient_name: string;
  recipient_email: string;
  version_type: VersionType;
  content: string;
  created_at: string;
}

export interface Notification {
  id: string;
  recipient_user_id: string | null;
  sent_record_id: string;
  read: boolean;
  created_at: string;
}
