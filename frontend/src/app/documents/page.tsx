'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { TopBar } from '../../components/layout/TopBar';
import { ProtectedRoute } from '../../components/auth/ProtectedRoute';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import type { Document, Collection } from '../../types';
import {
  UploadCloud,
  FileText,
  Trash2,
  Filter,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  FolderKanban,
} from 'lucide-react';
import {
  PageHeader,
  Badge,
  Btn,
  Input,
  Select,
} from '../../components/ui/UIComponents';

export default function DocumentsPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [selectedCollection, setSelectedCollection] = useState<number | undefined>(undefined);
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [collectionFilter, setCollectionFilter] = useState<string>('all');
  const [uploading, setUploading] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  // Polling automatique si des documents sont en cours d'ingestion ('pending' ou 'processing')
  useEffect(() => {
    const hasPendingOrProcessing = documents.some(
      (doc) => doc.status === 'pending' || doc.status === 'processing'
    );
    if (!hasPendingOrProcessing) return;

    const interval = setInterval(() => {
      loadData(true);
    }, 3000);

    return () => clearInterval(interval);
  }, [documents]);

  const loadData = async (forceDocs = false) => {
    try {
      const [docs, cols] = await Promise.all([
        api.listDocuments(forceDocs),
        api.listCollections(),
      ]);
      setDocuments(docs);
      setCollections(cols);
    } catch {
      showToast('Erreur lors du chargement de la bibliothèque', 'error');
    }
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    const allowed = ['pdf', 'docx', 'xlsx', 'pptx', 'txt', 'md', 'png', 'jpg', 'jpeg', 'bmp', 'tiff', 'webp'];
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!ext || !allowed.includes(ext)) {
      showToast(`Format non pris en charge : ${ext}`, 'error');
      return;
    }

    setUploading(true);
    try {
      const newDoc = await api.uploadDocument(file, selectedCollection);
      setDocuments([newDoc, ...documents]);
      showToast(`Document "${file.name}" en cours d'ingestion Celery...`, 'success');
    } catch (err: any) {
      showToast('Échec du téléversement', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = async (id: number) => {
    if (!confirm('Voulez-vous vraiment supprimer ce document ? Cela supprimera également tous ses chunks de Qdrant.')) return;
    try {
      await api.deleteDocument(id);
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      showToast('Document et chunks vectoriels supprimés', 'info');
    } catch (err: any) {
      setDocuments((prev) => prev.filter((d) => d.id !== id));
      if (err.status === 404 || err.response?.status === 404) {
        showToast('Le document avait déjà été supprimé', 'info');
      } else {
        showToast('Erreur de suppression', 'error');
      }
    }
  };

  const getStatusBadge = (doc: Document) => {
    switch (doc.status) {
      case 'indexed':
        return (
          <Badge color="success" dot>
            Indexé ({doc.chunk_count || 0} chunks)
          </Badge>
        );
      case 'processing':
        return (
          <Badge color="warning" dot className="animate-status-pulse">
            Ingestion Celery en cours...
          </Badge>
        );
      case 'pending':
        return (
          <Badge color="neutral" dot>
            En attente
          </Badge>
        );
      case 'failed':
        return (
          <Badge color="error" dot title={doc.error_detail || 'Échec de l\'extraction'}>
            Échec
          </Badge>
        );
      default:
        return <Badge color="neutral">{doc.status}</Badge>;
    }
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.filename.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    const matchesCol =
      collectionFilter === 'all' ||
      (collectionFilter === 'none' ? !doc.collection_id : doc.collection_id === Number(collectionFilter));
    return matchesSearch && matchesStatus && matchesCol;
  });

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
          <TopBar title="Bibliothèque de Documents RAG" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            <PageHeader
              badge="Base de Connaissances"
              title="Gestion des Documents"
              subtitle="Importez des documents ou des images pour alimenter automatiquement le pipeline d'extraction OCR, de découpage sémantique et de vectorisation Qdrant."
            />

            {/* Upload Dropzone Header Card */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] shadow-sm overflow-hidden">
              <div className="h-1 bg-[#F19A40]" />
              <div className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-1 text-center md:text-left">
                  <h2 className="font-display font-bold text-base text-[#0F2749] flex items-center gap-2 justify-center md:justify-start">
                    <UploadCloud className="w-5 h-5 text-[#F19A40]" /> Ajouter de la Connaissance (PDF, Images, DOCX...)
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Formats acceptés : PDF, DOCX, TXT, MD, PNG, JPG, JPEG, WEBP.
                  </p>
                </div>

                {/* Collection Selector + Upload Button */}
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                  <div className="w-full sm:w-60">
                    <Select
                      value={selectedCollection || ''}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setSelectedCollection(e.target.value ? Number(e.target.value) : undefined)
                      }
                    >
                      <option value="">Rattacher à une collection (Optionnel)</option>
                      {collections.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </Select>
                  </div>

                  <div className="w-full sm:w-auto">
                    <Btn
                      variant="primary"
                      size="md"
                      disabled={uploading}
                      onClick={() => fileInputRef.current?.click()}
                      icon={uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
                      className="w-full"
                    >
                      <span>{uploading ? 'Téléverser...' : 'Téléverser Document / Image'}</span>
                    </Btn>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.bmp,.tiff,.webp,.docx,.txt,.md"
                      disabled={uploading}
                      onChange={(e) => handleFileUpload(e.target.files)}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white p-4 rounded-[14px] border border-[#E2E8F0] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="w-full sm:w-72">
                <Input
                  placeholder="Rechercher par nom de fichier..."
                  value={searchFilter}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchFilter(e.target.value)}
                  iconLeft={<Search className="w-4 h-4 text-[#94a3b8]" />}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
                <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                  <Filter className="w-3.5 h-3.5 text-[#0F2749]" /> Statut:
                </div>
                <div className="w-36">
                  <Select value={statusFilter} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStatusFilter(e.target.value)}>
                    <option value="all">Tous les statuts</option>
                    <option value="indexed">Indexé</option>
                    <option value="processing">En cours</option>
                    <option value="pending">En attente</option>
                    <option value="failed">Échec</option>
                  </Select>
                </div>

                <div className="w-44">
                  <Select value={collectionFilter} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCollectionFilter(e.target.value)}>
                    <option value="all">Toutes les collections</option>
                    {collections.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
            </div>

            {/* Data Table Card */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#1E293B]">
                  <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-6 py-4">Nom du Fichier</th>
                      <th className="px-6 py-4">Statut Ingestion</th>
                      <th className="px-6 py-4">Collection Cible</th>
                      <th className="px-6 py-4">Date Téléversement</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {filteredDocuments.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-[#94a3b8]">
                          Aucun document ne correspond à vos filtres.
                        </td>
                      </tr>
                    ) : (
                      filteredDocuments.map((doc) => {
                        const colName =
                          doc.collection_name ||
                          collections.find((c) => c.id === doc.collection_id)?.name ||
                          'Non classé';
                        return (
                          <tr key={doc.id} className="hover:bg-[#F5F7FA]/60 transition-colors">
                            <td className="px-6 py-4 font-medium">
                              <div className="flex items-center gap-3">
                                <div className="p-2 rounded-[10px] bg-[#0F2749]/10 text-[#0F2749]">
                                  <FileText className="w-4 h-4" />
                                </div>
                                <div>
                                  <span className="font-semibold text-[#0F2749]">{doc.filename}</span>
                                  <span className="block text-[10px] text-[#94a3b8] uppercase">
                                    {doc.file_type || 'pdf'}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">{getStatusBadge(doc)}</td>
                            <td className="px-6 py-4">
                              <Badge color="navy">
                                <FolderKanban className="w-3 h-3 inline mr-1 text-[#F19A40]" />
                                {colName}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 text-[#64748B]">
                              {new Date(doc.uploaded_at).toLocaleDateString('fr-FR', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <button
                                onClick={() => handleDeleteDocument(doc.id)}
                                className="p-2 text-[#94a3b8] hover:text-[#ef4444] hover:bg-[#ef4444]/10 rounded-lg transition-colors cursor-pointer"
                                title="Supprimer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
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
