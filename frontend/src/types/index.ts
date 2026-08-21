export type RoleEnum = 'user' | 'admin';
export type DocumentStatus = 'pending' | 'processing' | 'indexed' | 'failed';
export type MessageRole = 'user' | 'assistant';

export interface User {
  id: number;
  email: string;
  full_name: string | null;
  role: RoleEnum;
  is_active: boolean;
  created_at: string;
}

export interface Collection {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  document_count?: number;
}

export interface Document {
  id: number;
  filename: string;
  file_type: string | null;
  status: DocumentStatus;
  chunk_count: number;
  collection_id: number | null;
  uploaded_by_id: number;
  uploaded_at: string;
  indexed_at: string | null;
  collection_name?: string;
  error_detail?: string;
}

export interface Source {
  id: number;
  message_id?: number;
  document_id: number;
  chunk_text: string | null;
  page_number: number | null;
  relevance_score: number | null;
  filename?: string;
}

export interface Message {
  id: number;
  conversation_id: number;
  role: MessageRole;
  content: string;
  is_answered: boolean | null;
  confidence: number | null;
  response_time_ms: number | null;
  created_at: string;
  sources: Source[];
}

export interface Conversation {
  id: number;
  title: string | null;
  user_id?: number;
  collection_id?: number | null;
  created_at: string;
  updated_at?: string;
}

export interface SystemLog {
  id: number;
  action: string;
  detail: string | null;
  user_id: number | null;
  user_email?: string | null;
  ip_address?: string | null;
  resource_type?: string | null;
  resource_id?: number | null;
  created_at: string;
}

export interface SystemLogResponse {
  items: SystemLog[];
  total: number;
  page: number;
  page_size: number;
}

export interface AdminStats {
  total_users: number;
  total_documents: number;
  total_conversations: number;
  total_logs: number;
  average_latency_ms?: number;
  answer_rate_percent?: number;
  confidence_distribution?: Record<string, number>;
  top_questions?: { question: string; occurrences: number }[];
  unanswered_questions?: { question: string; asked_at?: string; conversation_id?: number }[];
  top_cited_documents?: { document_id?: number; filename: string; citation_count: number }[];
  knowledge_coverage?: { collection_id?: number; collection_name: string; total_documents: number; cited_documents: number; coverage_percent: number }[];
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}
