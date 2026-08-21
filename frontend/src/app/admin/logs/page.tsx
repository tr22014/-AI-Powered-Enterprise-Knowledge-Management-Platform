'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopBar } from '../../../components/layout/TopBar';
import { ProtectedRoute } from '../../../components/auth/ProtectedRoute';
import { api } from '../../../lib/api';
import { useToast } from '../../../components/ui/Toast';
import type { SystemLog } from '../../../types';
import { ShieldCheck, Search, Trash2, Clock, User as UserIcon, RefreshCw, AlertTriangle, Inbox } from 'lucide-react';
import { PageHeader, Badge, Btn, Input } from '../../../components/ui/UIComponents';

export default function LogsAuditPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    loadLogs(search);
  }, []);

  const loadLogs = async (queryParam?: string) => {
    setLoading(true);
    setError(false);
    try {
      const data = await api.listLogs(queryParam);
      setLogs(data);
    } catch {
      setError(true);
      showToast("Impossible de charger les journaux d'audit.", 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    loadLogs(val);
  };

  const handleDeleteLog = async (id: number) => {
    try {
      await api.deleteLog(id);
      setLogs((prev) => prev.filter((l) => l.id !== id));
      showToast('Événement d\'audit supprimé', 'info');
    } catch {
      showToast('Erreur de suppression du log', 'error');
    }
  };

  const getActionBadge = (action: string) => {
    const act = action.toUpperCase();
    if (act.includes('LOGIN') && !act.includes('FAILED')) return <Badge color="success"><ShieldCheck className="w-3 h-3 inline mr-1" />{action}</Badge>;
    if (act.includes('FAILED') || act.includes('DELETE')) return <Badge color="error"><ShieldCheck className="w-3 h-3 inline mr-1" />{action}</Badge>;
    if (act.includes('UPLOAD') || act.includes('CREATE')) return <Badge color="navy"><ShieldCheck className="w-3 h-3 inline mr-1" />{action}</Badge>;
    if (act.includes('UPDATE') || act.includes('ROLE')) return <Badge color="orange"><ShieldCheck className="w-3 h-3 inline mr-1" />{action}</Badge>;
    return <Badge color="neutral"><ShieldCheck className="w-3 h-3 inline mr-1" />{action}</Badge>;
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
          <TopBar title="Journal d'Audit Système & Logs" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            <PageHeader
              badge="Sécurité"
              title="Journaux d'Audit Système"
              subtitle="Historique en temps réel de toutes les actions, connexions, modifications et événements de la plateforme RAG."
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-[14px] border border-[#E2E8F0] shadow-xs">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Rechercher par action, utilisateur ou détail..."
                  value={search}
                  onChange={handleSearchChange}
                  iconLeft={<Search className="w-4 h-4 text-[#94a3b8]" />}
                />
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <Btn
                  variant="secondary"
                  size="sm"
                  onClick={() => loadLogs(search)}
                  disabled={loading}
                  icon={<RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />}
                >
                  Actualiser
                </Btn>

                <div className="text-xs text-[#64748B] font-medium">
                  Total Logs : <span className="text-[#0F2749] font-bold">{logs.length}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[14px] border border-[#E2E8F0] overflow-hidden shadow-sm">
              {error ? (
                <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                  <AlertTriangle className="w-10 h-10 text-[#ef4444]" />
                  <p className="text-sm text-[#1E293B] font-medium">Impossible de charger les journaux d'audit.</p>
                  <Btn variant="primary" size="sm" onClick={() => loadLogs(search)}>
                    Réessayer
                  </Btn>
                </div>
              ) : loading && logs.length === 0 ? (
                <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-[#0F2749] animate-spin" />
                  <p className="text-xs text-[#64748B]">Chargement du journal d'audit...</p>
                </div>
              ) : logs.length === 0 ? (
                <div className="p-12 text-center flex flex-col items-center justify-center space-y-3">
                  <Inbox className="w-10 h-10 text-[#94a3b8]" />
                  <p className="text-sm text-[#64748B] font-medium">Aucun événement d'audit enregistré.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[#1E293B]">
                    <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="px-6 py-4">Action Système</th>
                        <th className="px-6 py-4">Détails de l'événement</th>
                        <th className="px-6 py-4">Utilisateur</th>
                        <th className="px-6 py-4">Horodatage</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#f1f5f9]">
                      {logs.map((log) => (
                        <tr key={log.id} className="hover:bg-[#F5F7FA]/60 transition-colors">
                          <td className="px-6 py-4 font-semibold">
                            {getActionBadge(log.action)}
                          </td>
                          <td className="px-6 py-4 text-[#1E293B] max-w-xs md:max-w-md truncate">
                            {log.detail || '—'}
                          </td>
                          <td className="px-6 py-4 text-[#64748B]">
                            <div className="flex items-center gap-1.5">
                              <UserIcon className="w-3.5 h-3.5 text-[#94a3b8]" />
                              <span>{log.user_email || (log.user_id ? `User #${log.user_id}` : 'Système')}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-[#64748B]">
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#94a3b8]" />
                              <span>{new Date(log.created_at).toLocaleString('fr-FR')}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleDeleteLog(log.id)}
                              className="p-2 text-[#94a3b8] hover:text-[#ef4444] hover:bg-[#ef4444]/10 rounded-lg transition-colors cursor-pointer"
                              title="Supprimer le log"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
