'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { TopBar } from '../../components/layout/TopBar';
import { ProtectedRoute } from '../../components/auth/ProtectedRoute';
import { Modal } from '../../components/ui/Modal';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import type { Collection } from '../../types';
import { FolderKanban, Plus, FileText, Trash2, Calendar } from 'lucide-react';
import {
  PageHeader,
  Card,
  Badge,
  Btn,
  Input,
  FormLabel,
} from '../../components/ui/UIComponents';

export default function CollectionsPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [loading, setLoading] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    loadCollections();
  }, []);

  const loadCollections = async () => {
    try {
      const data = await api.listCollections();
      setCollections(data);
    } catch {
      showToast('Erreur lors du chargement des collections', 'error');
    }
  };

  const handleCreateCollection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;

    setLoading(true);
    try {
      const created = await api.createCollection({
        name: newColName,
        description: newColDesc,
      });
      setCollections([created, ...collections]);
      setIsModalOpen(false);
      setNewColName('');
      setNewColDesc('');
      showToast(`Collection "${created.name}" créée avec succès`, 'success');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Erreur lors de la création de la collection';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCollection = async (id: number, name: string) => {
    if (!confirm(`Supprimer la collection "${name}" ?`)) return;
    try {
      await api.deleteCollection(id);
      setCollections(collections.filter((c) => c.id !== id));
      showToast('Collection supprimée', 'info');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Erreur lors de la suppression';
      showToast(msg, 'error');
    }
  };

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
          <TopBar title="Collections de Connaissances" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            <PageHeader
              badge="Organisation"
              title="Domaines & Collections"
              subtitle="Regroupez vos documents par thématique (RH, Juridique, Technique) pour structurer votre base de données vectorielle."
            >
              <Btn
                variant="accent"
                size="md"
                onClick={() => setIsModalOpen(true)}
                icon={<Plus className="w-4 h-4" />}
              >
                Créer une Collection
              </Btn>
            </PageHeader>

            {/* Top Banner Card */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] shadow-sm overflow-hidden p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="font-display font-bold text-base text-[#0F2749] flex items-center gap-2">
                  <FolderKanban className="w-5 h-5 text-[#F19A40]" /> Domaines de Connaissances Structurés
                </h2>
                <p className="text-xs text-[#64748B]">
                  Les collections vous permettent de cibler précisément les recherches de l'Assistant RAG.
                </p>
              </div>
              <Badge color="orange">
                {collections.length} Collection(s) active(s)
              </Badge>
            </div>

            {/* Collections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.length === 0 ? (
                <div className="col-span-full text-center py-12 text-[#94a3b8] text-xs bg-white rounded-[14px] border border-[#E2E8F0]">
                  Aucune collection créée pour le moment.
                </div>
              ) : (
                collections.map((col) => (
                  <Card
                    key={col.id}
                    accentTop
                    title={col.name}
                    badge={
                      <Badge color="navy">
                        <FileText className="w-3 h-3 inline mr-1 text-[#F19A40]" />
                        {col.document_count || 0} doc(s)
                      </Badge>
                    }
                    desc={col.description || 'Aucune description fournie.'}
                    footer={
                      <div className="w-full flex items-center justify-between">
                        <span className="text-[11px] text-[#94a3b8] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(col.created_at).toLocaleDateString('fr-FR')}
                        </span>
                        <button
                          onClick={() => handleDeleteCollection(col.id, col.name)}
                          className="p-1.5 text-[#94a3b8] hover:text-[#ef4444] hover:bg-[#ef4444]/10 rounded-lg transition-colors cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    }
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Modal Creation */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nouvelle Collection de Connaissances">
          <form onSubmit={handleCreateCollection} className="space-y-4">
            <div>
              <FormLabel required>Nom de la collection</FormLabel>
              <Input
                type="text"
                required
                placeholder="ex: Juridique & Politiques RH"
                value={newColName}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewColName(e.target.value)}
              />
            </div>

            <div>
              <FormLabel>Description (Optionnel)</FormLabel>
              <textarea
                rows={3}
                placeholder="Objectif et périmètre des documents rattachés..."
                value={newColDesc}
                onChange={(e) => setNewColDesc(e.target.value)}
                className="w-full px-3 py-2.5 border-[1.5px] border-[#E2E8F0] focus:border-[#0F2749] rounded-[10px] text-xs font-body text-[#1E293B] bg-white outline-none transition-all resize-none placeholder:text-[#94a3b8]"
              />
            </div>

            <div className="flex justify-end gap-3 pt-3">
              <Btn variant="secondary" size="md" onClick={() => setIsModalOpen(false)}>
                Annuler
              </Btn>
              <Btn type="submit" disabled={loading} variant="primary" size="md">
                {loading ? 'Création...' : 'Créer la collection'}
              </Btn>
            </div>
          </form>
        </Modal>
      </div>
    </ProtectedRoute>
  );
}
