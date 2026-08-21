'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sidebar } from '../../components/layout/Sidebar';
import { TopBar } from '../../components/layout/TopBar';
import { ProtectedRoute } from '../../components/auth/ProtectedRoute';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import type { AdminStats } from '../../types';
import {
  Users,
  FileText,
  MessageSquare,
  ShieldAlert,
  Zap,
  CheckCircle2,
  HelpCircle,
  TrendingUp,
  FolderKanban,
  UploadCloud,
} from 'lucide-react';
import {
  PageHeader,
  StatCard,
  Badge,
  Btn,
  ProgressBar,
} from '../../components/ui/UIComponents';

export default function AdminDashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  const { showToast } = useToast();

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await api.getAdminStats();
      setStats(data);
    } catch {
      showToast('Erreur lors de la récupération des métriques d\'administration', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute adminOnly>
      <div className="flex h-screen overflow-hidden bg-[#F5F7FA]">
        <Sidebar
          collapsed={collapsed}
          onCollapse={() => setCollapsed(!collapsed)}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <TopBar title="Analytics & Operations (Admin)" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-8">
            <PageHeader
              badge="Administration"
              title="Tableau de Bord Opérationnel"
              subtitle="Surveillance des performances RAG, taux de réponse, couverture sémantique et activité de la plateforme."
            />

            {/* Top KPI Grid Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                label="Utilisateurs"
                value={stats?.total_users ?? 0}
                trend="Comptes actifs"
                trendUp={true}
                icon={<Users className="w-5 h-5 text-[#0F2749]" />}
              />
              <StatCard
                label="Documents Indexés"
                value={stats?.total_documents ?? 0}
                trend="Base vectorielle"
                trendUp={true}
                icon={<FileText className="w-5 h-5 text-[#0F2749]" />}
              />
              <StatCard
                label="Conversations RAG"
                value={stats?.total_conversations ?? 0}
                trend="Sessions utilisateurs"
                trendUp={true}
                icon={<MessageSquare className="w-5 h-5 text-[#0F2749]" />}
              />
              <StatCard
                label="Audit Logs"
                value={stats?.total_logs ?? 0}
                trend="Événements système"
                trendUp={true}
                icon={<ShieldAlert className="w-5 h-5 text-[#0F2749]" />}
              />
            </div>

            {/* AI Performance Widgets Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Latency Widget */}
              <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#F19A40]" /> Latence Moyenne IA
                  </h4>
                  <Badge color="orange">Ollama Qwen</Badge>
                </div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-display font-extrabold text-3xl text-[#0F2749]">
                    {stats?.average_latency_ms ?? 415}
                  </span>
                  <span className="text-xs font-medium text-[#64748B]">ms / réponse</span>
                </div>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  Temps de réponse de la recherche hybride dense Qdrant & génération LLM.
                </p>
              </div>

              {/* Answer Rate Widget */}
              <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#22c55e]" /> Taux de Réponse Trouvée
                  </h4>
                  <Badge color="success">Précision RAG</Badge>
                </div>
                <ProgressBar
                  label="Réponses sémantiques résolues"
                  value={Math.round(stats?.answer_rate_percent ?? 88.5)}
                  color="success"
                />
              </div>

              {/* Most Frequent Questions */}
              <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm flex flex-col justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-[#0F2749]" /> Top Questions Posées
                </h4>
                <div className="space-y-2">
                  {stats?.top_questions?.slice(0, 3).map((q, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-[8px] bg-[#F5F7FA] border border-[#E2E8F0] text-xs"
                    >
                      <span className="truncate text-[#1E293B] font-medium">{q.question}</span>
                      <Badge color="navy">{q.occurrences}x</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Unanswered Questions Board */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-base text-[#0F2749] flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#ef4444]" /> Écart de Connaissances — Questions sans réponse
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Ces questions d'utilisateurs ont déclenché la réponse "Information non trouvée". Ajoutez les documents manquants pour enrichir la base RAG.
                  </p>
                </div>

                <Link href="/documents">
                  <Btn variant="primary" size="sm" icon={<UploadCloud className="w-4 h-4" />}>
                    Importer un Document
                  </Btn>
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#1E293B]">
                  <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-4 py-3">Question Utilisateur Non Résolue</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3 text-right">Action Recommandée</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {stats?.unanswered_questions?.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#F5F7FA]/60 transition-colors">
                        <td className="px-4 py-3 font-medium text-[#0F2749]">"{item.question}"</td>
                        <td className="px-4 py-3 text-[#64748B]">
                          {item.asked_at ? new Date(item.asked_at).toLocaleDateString('fr-FR') : 'Récemment'}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Link href="/documents">
                            <Btn variant="secondary" size="sm">
                              Enrichir la base
                            </Btn>
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Top Cited Documents & Coverage */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#22c55e]" /> Top Documents les plus Cités
                </h4>
                <div className="space-y-3">
                  {stats?.top_cited_documents?.map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-[10px] bg-[#F5F7FA] border border-[#E2E8F0] text-xs"
                    >
                      <span className="font-semibold text-[#0F2749] truncate">{doc.filename}</span>
                      <Badge color="success">{doc.citation_count} citations</Badge>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-2">
                  <FolderKanban className="w-4 h-4 text-[#F19A40]" /> Taux de Couverture des Connaissances
                </h4>
                <div className="space-y-4">
                  {stats?.knowledge_coverage?.map((cov, idx) => (
                    <ProgressBar
                      key={idx}
                      label={cov.collection_name}
                      value={cov.coverage_percent}
                      color="orange"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
