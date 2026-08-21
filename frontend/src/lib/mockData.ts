import type {
  User,
  Collection,
  Document,
  Conversation,
  Message,
  SystemLog,
  AdminStats,
} from '../types';

export const MOCK_CURRENT_USER: User = {
  id: 1,
  email: 'admin@company.com',
  full_name: 'Alex Morgan',
  role: 'admin',
  is_active: true,
  created_at: '2024-01-15T08:30:00Z',
};

export const MOCK_USERS: User[] = [
  MOCK_CURRENT_USER,
  {
    id: 2,
    email: 'sarah.connor@enterprise.ai',
    full_name: 'Sarah Connor',
    role: 'user',
    is_active: true,
    created_at: '2024-02-10T10:15:00Z',
  },
  {
    id: 3,
    email: 'marcus.vance@enterprise.ai',
    full_name: 'Marcus Vance',
    role: 'user',
    is_active: false,
    created_at: '2024-03-01T14:20:00Z',
  },
  {
    id: 4,
    email: 'elena.rostova@enterprise.ai',
    full_name: 'Elena Rostova',
    role: 'admin',
    is_active: true,
    created_at: '2024-03-12T16:45:00Z',
  },
];

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 1,
    name: 'RH & Subventions 2024',
    description: 'Directives RH, avantages sociaux, politiques de congés et règles de subventions.',
    created_at: '2024-01-20T09:00:00Z',
    document_count: 4,
  },
  {
    id: 2,
    name: 'Architecture Technique & API',
    description: 'Documentation des API REST, schémas de bases de données et règles de déploiement.',
    created_at: '2024-02-05T11:30:00Z',
    document_count: 6,
  },
  {
    id: 3,
    name: 'Juridique & Conformité RGPD',
    description: 'Contrats types, clauses de confidentialité, audit de conformité et gestion des données.',
    created_at: '2024-02-18T14:10:00Z',
    document_count: 3,
  },
];

export const MOCK_DOCUMENTS: Document[] = [
  {
    id: 101,
    filename: 'Politique_Conge_et_Avantages_2024.pdf',
    file_type: 'pdf',
    status: 'indexed',
    chunk_count: 42,
    collection_id: 1,
    collection_name: 'RH & Subventions 2024',
    uploaded_by_id: 1,
    uploaded_at: '2024-02-01T10:00:00Z',
    indexed_at: '2024-02-01T10:02:15Z',
  },
  {
    id: 102,
    filename: 'Guide_Integation_API_V2.pdf',
    file_type: 'pdf',
    status: 'indexed',
    chunk_count: 88,
    collection_id: 2,
    collection_name: 'Architecture Technique & API',
    uploaded_by_id: 1,
    uploaded_at: '2024-02-10T11:20:00Z',
    indexed_at: '2024-02-10T11:24:30Z',
  },
  {
    id: 103,
    filename: 'Charte_Conformite_RGPD_2024.pdf',
    file_type: 'pdf',
    status: 'processing',
    chunk_count: 0,
    collection_id: 3,
    collection_name: 'Juridique & Conformité RGPD',
    uploaded_by_id: 2,
    uploaded_at: '2024-03-05T15:30:00Z',
    indexed_at: null,
  },
  {
    id: 104,
    filename: 'Rapport_Financier_Q1_Draft.pdf',
    file_type: 'pdf',
    status: 'failed',
    chunk_count: 0,
    collection_id: null,
    collection_name: 'Non classé',
    uploaded_by_id: 2,
    uploaded_at: '2024-03-08T09:12:00Z',
    indexed_at: null,
    error_detail: 'PDF scanné détecté — Le moteur nécessite un OCR qui n\'est pas encore actif.',
  },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    title: 'Modalités de prise des congés payés 2024',
    collection_id: 1,
    created_at: '2024-03-01T10:00:00Z',
    updated_at: '2024-03-01T10:15:00Z',
  },
  {
    id: 2,
    title: 'Spécifications de la recherche vectorielle Qdrant',
    collection_id: 2,
    created_at: '2024-03-03T14:30:00Z',
    updated_at: '2024-03-03T14:45:00Z',
  },
  {
    id: 3,
    title: 'Politique de rétention des logs RGPD',
    collection_id: 3,
    created_at: '2024-03-05T09:00:00Z',
    updated_at: '2024-03-05T09:10:00Z',
  },
];

export const MOCK_MESSAGES: Record<number, Message[]> = {
  1: [
    {
      id: 1001,
      conversation_id: 1,
      role: 'user',
      content: 'Combien de jours de congés payés sont attribués par an et quelle est la date limite pour les poser ?',
      is_answered: true,
      confidence: 0.94,
      response_time_ms: 380,
      created_at: '2024-03-01T10:01:00Z',
      sources: [],
    },
    {
      id: 1002,
      conversation_id: 1,
      role: 'assistant',
      content: 'D\'après la **Politique de Congés 2024** (Section 3.1) :\n\n- **Nombre de jours** : Chaque salarié bénéficie de **25 jours ouvrés** de congés payés par an (soit 2.08 jours par mois de travail effectif).\n- **Date limite** : Les congés acquis au cours de la période N-1 doivent être posés obligatoirement avant le **31 mai 2024**.\n- **Report** : Un report maximal de 5 jours est autorisé sur demande motivée validée par la Direction RH avant le 30 avril.',
      is_answered: true,
      confidence: 0.94,
      response_time_ms: 380,
      created_at: '2024-03-01T10:01:03Z',
      sources: [
        {
          id: 501,
          document_id: 101,
          filename: 'Politique_Conge_et_Avantages_2024.pdf',
          page_number: 14,
          relevance_score: 0.942,
          chunk_text: 'Article 3.1 - Attribution et solde des congés payés. Tout collaborateur en CDI ou CDD accumule 2.08 jours ouvrés par mois complet. Les reliquats au 31 mai ne pourront pas faire l\'objet d\'une indemnisation financière sauf cas d\'accord de rupture.',
        },
        {
          id: 502,
          document_id: 101,
          filename: 'Politique_Conge_et_Avantages_2024.pdf',
          page_number: 15,
          relevance_score: 0.881,
          chunk_text: 'Article 3.4 - Procédure de dérogation pour report exceptionnel de congés au-delà de la date limite du 31 mai.',
        },
      ],
    },
  ],
  2: [
    {
      id: 2001,
      conversation_id: 2,
      role: 'user',
      content: 'Quel modèle d\'embedding est utilisé pour générer les vecteurs dans Qdrant ?',
      is_answered: true,
      confidence: 0.89,
      response_time_ms: 450,
      created_at: '2024-03-03T14:31:00Z',
      sources: [],
    },
    {
      id: 2002,
      conversation_id: 2,
      role: 'assistant',
      content: 'Le système s\'appuie sur le modèle dense multilingue **`sentence-transformers/paraphrase-multilingual-mpnet-base-v2`**.\n\n### Caractéristiques clés :\n- **Dimension des vecteurs** : 768 dimensions.\n- **Métrique de distance** : Cosine Similarity.\n- **Collection Qdrant** : `knowledge_base`.\n- **Re-ranker** : CrossEncoder `cross-encoder/ms-marco-MiniLM-L-6-v2` pour affiner les scores de pertinence.',
      is_answered: true,
      confidence: 0.89,
      response_time_ms: 450,
      created_at: '2024-03-03T14:31:02Z',
      sources: [
        {
          id: 601,
          document_id: 102,
          filename: 'Guide_Integation_API_V2.pdf',
          page_number: 8,
          relevance_score: 0.895,
          chunk_text: 'Embedding Configuration: sentence-transformers/paraphrase-multilingual-mpnet-base-v2 with vector dimension 768. Cross-encoder reranking enabled.',
        },
      ],
    },
  ],
};

export const MOCK_LOGS: SystemLog[] = [
  {
    id: 1,
    action: 'DOCUMENT_UPLOAD',
    detail: 'Document Politique_Conge_et_Avantages_2024.pdf téléversé par Alex Morgan',
    user_id: 1,
    user_email: 'admin@company.com',
    created_at: '2024-03-01T10:00:00Z',
  },
  {
    id: 2,
    action: 'INGESTION_COMPLETED',
    detail: 'Document #101 indexé avec succès (42 chunks créés dans Qdrant)',
    user_id: 1,
    user_email: 'admin@company.com',
    created_at: '2024-03-01T10:02:15Z',
  },
  {
    id: 3,
    action: 'USER_REGISTERED',
    detail: 'Nouvel utilisateur inscrit : Sarah Connor',
    user_id: 2,
    user_email: 'sarah.connor@enterprise.ai',
    created_at: '2024-03-02T11:00:00Z',
  },
  {
    id: 4,
    action: 'RAG_QUERY_UNANSWERED',
    detail: 'Question "Quelle est la procédure en cas d\'accident de travail ?" sans réponse pertinente.',
    user_id: 2,
    user_email: 'sarah.connor@enterprise.ai',
    created_at: '2024-03-04T16:30:00Z',
  },
];

export const MOCK_ADMIN_STATS: AdminStats = {
  total_users: 14,
  total_documents: 28,
  total_conversations: 156,
  total_logs: 412,
  average_latency_ms: 415,
  answer_rate_percent: 88.5,
  confidence_distribution: {
    'Élevée (>= 0.75)': 128,
    'Moyenne (0.5 - 0.75)': 22,
    'Faible (< 0.5)': 6,
  },
  top_questions: [
    { question: 'Comment faire une demande de congés ?', occurrences: 48 },
    { question: 'Quelle est la procédure de déploiement API ?', occurrences: 34 },
    { question: 'Où se trouve la grille des rémunérations ?', occurrences: 22 },
    { question: 'Quelles sont les règles du télétravail ?', occurrences: 19 },
  ],
  unanswered_questions: [
    { question: 'Quelle est la procédure d\'accident de travail et de déclaration CPAM ?', asked_at: '2024-03-04T16:30:00Z', conversation_id: 3 },
    { question: 'Quel est le remboursement kilométrique pour les déplacements personnels ?', asked_at: '2024-03-05T11:14:00Z', conversation_id: 5 },
  ],
  top_cited_documents: [
    { document_id: 101, filename: 'Politique_Conge_et_Avantages_2024.pdf', citation_count: 89 },
    { document_id: 102, filename: 'Guide_Integation_API_V2.pdf', citation_count: 64 },
    { document_id: 103, filename: 'Charte_Conformite_RGPD_2024.pdf', citation_count: 31 },
  ],
  knowledge_coverage: [
    { collection_id: 1, collection_name: 'RH & Subventions 2024', total_documents: 4, cited_documents: 4, coverage_percent: 100.0 },
    { collection_id: 2, collection_name: 'Architecture Technique & API', total_documents: 6, cited_documents: 5, coverage_percent: 83.3 },
    { collection_id: 3, collection_name: 'Juridique & Conformité RGPD', total_documents: 3, cited_documents: 2, coverage_percent: 66.7 },
  ],
};
