import axios from 'axios';
import type {
  User,
  RoleEnum,
  Collection,
  Document,
  Conversation,
  Message,
  SystemLog,
  AdminStats,
  TokenResponse,
} from '../types';

const API_BASE = typeof window !== 'undefined'
  ? (process.env.NEXT_PUBLIC_API_URL || '/api/backend')
  : (process.env.NEXT_PUBLIC_API_URL || process.env.BACKEND_INTERNAL_URL || 'http://127.0.0.1:8000');

const client = axios.create({
  baseURL: API_BASE,
  timeout: 300000, // 5 minutes pour laisser le temps à l'inférence Ollama & l'embedding
});

// Cache in-memory avec TTL pour eviter les appels repétitifs inutiles
let collectionsCache: { data: Collection[]; timestamp: number } | null = null;
let documentsCache: { data: Document[]; timestamp: number } | null = null;

const COLLECTIONS_TTL = 30000; // 30 secondes
const DOCUMENTS_TTL = 5000;    // 5 secondes

export const invalidateCollectionsCache = () => { collectionsCache = null; };
export const invalidateDocumentsCache = () => { documentsCache = null; };

// Attachement automatique du token JWT s'il existe
client.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Interception des erreurs HTTP 401 (non autorisé) pour forcer la redirection vers /login
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/login')) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Mode démo désactivé par défaut pour garantir que TOUTES les requêtes passent par le backend FastAPI
let isDemoMode = false;
export const setDemoMode = (value: boolean) => { isDemoMode = value; };
export const getDemoMode = () => isDemoMode;

export const api = {
  // ==================== AUTHENTIFICATION ====================
  async login(data: FormData | URLSearchParams): Promise<TokenResponse> {
    const res = await client.post<TokenResponse>('/auth/login', data, {
      headers: {
        'Content-Type': data instanceof URLSearchParams ? 'application/x-www-form-urlencoded' : undefined,
      },
    });
    if (res.data?.access_token && typeof window !== 'undefined') {
      localStorage.setItem('token', res.data.access_token);
    }
    return res.data;
  },

  async register(data: { email: string; password: string; full_name?: string }): Promise<User> {
    const res = await client.post<User>('/auth/register', data);
    return res.data;
  },

  async me(): Promise<User> {
    const res = await client.get<User>('/auth/me');
    return res.data;
  },

  // ==================== UTILISATEURS & PROFIL ====================
  async getProfile(): Promise<User> {
    return this.me();
  },

  async updateProfile(data: { full_name?: string }): Promise<User> {
    const res = await client.put<User>('/users/profile', data);
    return res.data;
  },

  async changePassword(data: { old_password: string; new_password: string }): Promise<{ message: string }> {
    const res = await client.put('/users/profile/password', data);
    return res.data;
  },

  async listUsers(): Promise<User[]> {
    const res = await client.get<User[]>('/users/');
    return res.data;
  },

  async updateUser(
    userId: number,
    data: { full_name?: string; email?: string; password?: string; role?: 'user' | 'admin'; is_active?: boolean }
  ): Promise<User> {
    const res = await client.put<User>(`/users/${userId}`, data);
    return res.data;
  },

  async createUser(data: { email: string; password: string; full_name?: string; role?: RoleEnum }): Promise<User> {
    const res = await client.post<User>('/users/', data);
    return res.data;
  },

  async deleteUser(userId: number): Promise<void> {
    await client.delete(`/users/${userId}`);
  },

  // ==================== COLLECTIONS ====================
  async listCollections(forceRefresh = false): Promise<Collection[]> {
    const now = Date.now();
    if (!forceRefresh && collectionsCache && (now - collectionsCache.timestamp < COLLECTIONS_TTL)) {
      return collectionsCache.data;
    }
    const res = await client.get<Collection[]>('/collections/');
    collectionsCache = { data: res.data, timestamp: now };
    return res.data;
  },

  async createCollection(data: { name: string; description?: string }): Promise<Collection> {
    const res = await client.post<Collection>('/collections/', data);
    invalidateCollectionsCache();
    return res.data;
  },

  async deleteCollection(id: number): Promise<void> {
    await client.delete(`/collections/${id}`);
    invalidateCollectionsCache();
  },

  // ==================== DOCUMENTS & INGESTION RAG ====================
  async listDocuments(forceRefresh = false): Promise<Document[]> {
    const now = Date.now();
    if (!forceRefresh && documentsCache && (now - documentsCache.timestamp < DOCUMENTS_TTL)) {
      return documentsCache.data;
    }
    const res = await client.get<Document[]>('/documents/');
    documentsCache = { data: res.data, timestamp: now };
    return res.data;
  },

  async uploadDocument(file: File, collectionId?: number): Promise<Document> {
    const formData = new FormData();
    formData.append('file', file);
    if (collectionId) {
      formData.append('collection_id', collectionId.toString());
    }

    const res = await client.post<Document>('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    invalidateDocumentsCache();
    return res.data;
  },

  async deleteDocument(id: number): Promise<void> {
    await client.delete(`/documents/${id}`);
    invalidateDocumentsCache();
  },

  // ==================== CONVERSATIONS & RECHERCHE CHAT RAG ====================
  async listConversations(): Promise<Conversation[]> {
    const res = await client.get<Conversation[]>('/conversations/');
    return res.data;
  },

  async createConversation(title?: string): Promise<Conversation> {
    const res = await client.post<Conversation>('/conversations/', { title: title || 'Nouvelle conversation' });
    return res.data;
  },

  async getMessages(conversationId: number): Promise<Message[]> {
    const res = await client.get<Message[]>(`/conversations/${conversationId}/messages`);
    return res.data;
  },

  async sendChatMessage(conversationId: number, question: string): Promise<any> {
    const res = await client.post('/chat', { conversation_id: conversationId, question });
    return res.data;
  },

  /**
   * Envoie une question via WebSocket pour le streaming en temps réel token par token
   */
  streamChatMessageWS(
    conversationId: number | null,
    question: string,
    callbacks: {
      onStatus?: (stage: string, message: string, sources?: any[], confidence?: number, confidence_label?: string) => void;
      onToken?: (token: string) => void;
      onDone?: (data: any) => void;
      onError?: (errorDetail: string) => void;
    }
  ): WebSocket {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    
    let wsUrl: string;
    if (API_BASE.startsWith('http')) {
      wsUrl = API_BASE.replace(/^http/, 'ws') + '/ws/chat';
    } else {
      // Relative URL, use same hostname but default backend port 8000 (standard for development)
      const loc = window.location;
      const protocol = loc.protocol === 'https:' ? 'wss:' : 'ws:';
      wsUrl = `${protocol}//${loc.hostname}:8000/ws/chat`;
    }
    
    const ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      ws.send(JSON.stringify({ token, conversation_id: conversationId, question }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'status' && callbacks.onStatus) {
          callbacks.onStatus(data.stage, data.message, data.sources, data.confidence, data.confidence_label);
        } else if (data.type === 'token' && callbacks.onToken) {
          callbacks.onToken(data.content);
        } else if (data.type === 'done' && callbacks.onDone) {
          callbacks.onDone(data);
        } else if (data.type === 'error' && callbacks.onError) {
          callbacks.onError(data.detail || 'Erreur lors du streaming');
        }
      } catch (err) {
        console.error('[WebSocket] Erreur d\'analyse du message:', err);
      }
    };

    ws.onerror = () => {
      if (callbacks.onError) callbacks.onError('Erreur de connexion WebSocket');
    };

    return ws;
  },

  async deleteConversation(id: number): Promise<void> {
    await client.delete(`/conversations/${id}`);
  },

  // ==================== ADMIN & ANALYTICS ====================
  async getAdminStats(): Promise<AdminStats> {
    const [dash, stats, mostConsulted, unanswered, coverage, topQuestions] = await Promise.all([
      client.get('/admin/dashboard').then(r => r.data).catch((err) => { console.error("dash error:", err); return {}; }),
      client.get('/analytics/response-stats').then(r => r.data).catch((err) => { console.error("stats error:", err); return {}; }),
      client.get('/analytics/most-consulted-documents').then(r => r.data).catch((err) => { console.error("mostConsulted error:", err); return []; }),
      client.get('/analytics/unanswered-questions').then(r => r.data).catch((err) => { console.error("unanswered error:", err); return []; }),
      client.get('/analytics/coverage-by-collection').then(r => r.data).catch((err) => { console.error("coverage error:", err); return []; }),
      client.get('/analytics/most-frequent-questions').then(r => r.data).catch((err) => { console.error("topQuestions error:", err); return []; }),
    ]);

    return {
      total_users: dash.total_users ?? 0,
      total_documents: dash.total_documents ?? 0,
      total_conversations: dash.total_conversations ?? 0,
      total_logs: dash.total_logs ?? 0,
      average_latency_ms: stats.average_latency_ms ?? 0,
      answer_rate_percent: stats.answer_rate_percent ?? 0,
      confidence_distribution: stats.confidence_distribution || { high: 0, medium: 0, low: 0 },
      top_questions: topQuestions,
      unanswered_questions: unanswered,
      top_cited_documents: mostConsulted,
      knowledge_coverage: coverage,
    };
  },

  async listLogs(search?: string): Promise<SystemLog[]> {
    const params = search ? { search } : {};
    const res = await client.get<SystemLog[]>('/logs/', { params });
    return res.data;
  },

  async deleteLog(id: number): Promise<void> {
    await client.delete(`/logs/${id}`);
  },

  async logout(): Promise<void> {
    try {
      await client.post('/auth/logout');
    } catch {
      // Ignore if session already cleared
    }
  },
};
