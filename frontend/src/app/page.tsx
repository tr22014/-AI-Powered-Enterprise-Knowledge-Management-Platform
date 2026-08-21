'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { TopBar } from '../components/layout/TopBar';
import { ProtectedRoute } from '../components/auth/ProtectedRoute';
import { useAuth } from '../lib/authContext';
import { api } from '../lib/api';
import {
  FileText,
  FolderKanban,
  MessageSquare,
  Bot,
  Layers,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Activity,
  CheckCircle2,
  Clock,
  AlertCircle,
} from 'lucide-react';
import {
  PageHeader,
  StatCard,
  Card,
  Badge,
  Btn,
  ProgressBar,
} from '../components/ui/UIComponents';
import Link from 'next/link';
import type { Document, Collection } from '../types';

export default function Home() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [docs, cols] = await Promise.all([
        api.listDocuments().catch(() => []),
        api.listCollections().catch(() => []),
      ]);
      setDocuments(docs);
      setCollections(cols);
    } catch {
      // Graceful fallback
    } finally {
      setLoading(false);
    }
  };

  const indexedDocs = documents.filter((d) => d.status === 'indexed');
  const totalChunks = documents.reduce((acc, curr) => acc + (curr.chunk_count || 0), 0);
  const pendingDocs = documents.filter((d) => d.status === 'pending' || d.status === 'processing');

  return (
    <ProtectedRoute>
      <div className="flex h-screen overflow-hidden bg-[#F5F7FA]">
        <Sidebar
          collapsed={collapsed}
          onCollapse={() => setCollapsed(!collapsed)}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <TopBar title="Tableau de Bord & Aperçu RAG" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            {/* Header */}
            <PageHeader
              badge="Vue D'ensemble"
              title={`Bonjour ${user?.full_name || user?.email?.split('@')[0] || ''} 👋`}
              subtitle="Bienvenue sur la plateforme IA d'Entreprise. Voici l'état de votre base de connaissances RAG."
            >
              <Link href="/chat">
                <Btn variant="accent" size="md" icon={<MessageSquare className="w-4 h-4" />}>
                  Poser une Question IA
                </Btn>
              </Link>
            </PageHeader>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                label="Documents Indexés"
                value={indexedDocs.length}
                trend={`${documents.length} au total`}
                trendUp={true}
                icon={<FileText className="w-5 h-5" />}
              />
              <StatCard
                label="Vecteurs Qdrant (Chunks)"
                value={totalChunks}
                trend="+100% vectorisé"
                trendUp={true}
                icon={<Layers className="w-5 h-5" />}
              />
              <StatCard
                label="Collections de Savoir"
                value={collections.length}
                trend="Base structurée"
                trendUp={true}
                icon={<FolderKanban className="w-5 h-5" />}
              />
              <StatCard
                label="Traitements en cours"
                value={pendingDocs.length}
                trend={pendingDocs.length > 0 ? 'En cours' : 'À jour'}
                trendUp={pendingDocs.length === 0}
                icon={<Activity className="w-5 h-5" />}
              />
            </div>

            {/* Quick Actions & System Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Feature Highlight */}
              <div className="lg:col-span-2 bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-[#0F2749]/5 rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge color="navy">Assistant RAG Hybride</Badge>
                    <Badge color="orange">Qdrant + Ollama</Badge>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#0F2749] mb-2">
                    Posez vos questions à vos documents d'entreprise
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed max-w-xl mb-6">
                    Bénéficiez de la puissance de la recherche sémantique vectorielle combinée au ré-ordonnancement par Cross-Encoder et au modèle local Ollama. Vos données restent sécurisées et confidentielles.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    <div className="bg-[#F5F7FA] p-3 rounded-[10px] border border-[#E2E8F0]">
                      <div className="text-[11px] text-[#64748B] mb-1">Vector DB</div>
                      <div className="font-display font-bold text-xs text-[#0F2749]">Qdrant Storage</div>
                    </div>
                    <div className="bg-[#F5F7FA] p-3 rounded-[10px] border border-[#E2E8F0]">
                      <div className="text-[11px] text-[#64748B] mb-1">OCR Engine</div>
                      <div className="font-display font-bold text-xs text-[#0F2749]">Tesseract & Vision LLM</div>
                    </div>
                    <div className="bg-[#F5F7FA] p-3 rounded-[10px] border border-[#E2E8F0]">
                      <div className="text-[11px] text-[#64748B] mb-1">LLM Local</div>
                      <div className="font-display font-bold text-xs text-[#0F2749]">Ollama Execution</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <Link href="/chat">
                    <Btn variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                      Ouvrir le Chat RAG
                    </Btn>
                  </Link>
                  <Link href="/documents">
                    <Btn variant="secondary" size="md" icon={<FileText className="w-4 h-4" />}>
                      Gérer mes Documents
                    </Btn>
                  </Link>
                </div>
              </div>

              {/* Collections Summary Card */}
              <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display font-bold text-base text-[#0F2749]">
                      Collections Actives
                    </h3>
                    <Link href="/collections">
                      <span className="text-xs font-semibold text-[#F19A40] hover:underline cursor-pointer">
                        Voir tout →
                      </span>
                    </Link>
                  </div>

                  {collections.length === 0 ? (
                    <div className="py-8 text-center text-xs text-[#94a3b8]">
                      Aucune collection créée pour le moment.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {collections.slice(0, 4).map((c) => (
                        <div
                          key={c.id}
                          className="p-3 rounded-[10px] bg-[#F5F7FA] border border-[#E2E8F0] flex items-center justify-between"
                        >
                          <div>
                            <div className="font-semibold text-xs text-[#1E293B]">{c.name}</div>
                            <div className="text-[10px] text-[#64748B]">
                              {c.document_count || 0} document(s)
                            </div>
                          </div>
                          <Badge color="navy">Active</Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#f1f5f9]">
                  <Link href="/collections">
                    <Btn variant="secondary" size="sm" className="w-full">
                      + Nouvelle Collection
                    </Btn>
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Documents Table Preview */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] overflow-hidden shadow-sm">
              <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#fafbfc]">
                <div>
                  <h3 className="font-display font-bold text-sm text-[#0F2749]">
                    Derniers Documents Téléversés
                  </h3>
                  <p className="text-[11px] text-[#64748B]">
                    Statut d'ingestion et découpage en chunks sémantiques
                  </p>
                </div>
                <Link href="/documents">
                  <Btn variant="ghost" size="sm">
                    Bibliothèque complète →
                  </Btn>
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#1E293B]">
                  <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-6 py-3">Fichier</th>
                      <th className="px-6 py-3">Statut RAG</th>
                      <th className="px-6 py-3">Chunks</th>
                      <th className="px-6 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {documents.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-[#94a3b8]">
                          Aucun document disponible dans la base.
                        </td>
                      </tr>
                    ) : (
                      documents.slice(0, 5).map((doc) => (
                        <tr key={doc.id} className="hover:bg-[#F5F7FA]/50 transition-colors">
                          <td className="px-6 py-3.5 font-medium">
                            <div className="flex items-center gap-2.5">
                              <FileText className="w-4 h-4 text-[#0F2749]" />
                              <div>
                                <div className="font-semibold text-[#0F2749]">{doc.filename}</div>
                                <div className="text-[10px] text-[#94a3b8] uppercase">
                                  {doc.file_type || 'pdf'}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-3.5">
                            {doc.status === 'indexed' ? (
                              <Badge color="success" dot>
                                Indexé
                              </Badge>
                            ) : doc.status === 'processing' ? (
                              <Badge color="warning" dot>
                                Traitement
                              </Badge>
                            ) : doc.status === 'failed' ? (
                              <Badge color="error" dot>
                                Échec
                              </Badge>
                            ) : (
                              <Badge color="neutral" dot>
                                En attente
                              </Badge>
                            )}
                          </td>
                          <td className="px-6 py-3.5 font-semibold text-[#0F2749]">
                            {doc.chunk_count || 0}
                          </td>
                          <td className="px-6 py-3.5 text-[#64748B]">
                            {new Date(doc.uploaded_at).toLocaleDateString('fr-FR')}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
