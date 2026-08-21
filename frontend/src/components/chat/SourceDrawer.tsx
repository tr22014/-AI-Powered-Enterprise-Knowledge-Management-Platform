'use client';

import React, { useState } from 'react';
import type { Source } from '../../types';
import { BookOpen, FileText, ChevronDown, ChevronUp, X, Sparkles, Eye, ExternalLink } from 'lucide-react';
import { Badge, Btn } from '../ui/UIComponents';

interface SourceDrawerProps {
  sources: Source[];
}

export const SourceDrawer = ({ sources }: SourceDrawerProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);

  const handleOpenPdf = (src: Source) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const cleanBaseUrl = baseUrl.replace(/\/$/, '');
    
    // Format page number anchor for modern browser PDF viewing
    const pageAnchor = src.page_number ? `#page=${src.page_number}` : '';
    const url = `${cleanBaseUrl}/documents/${src.document_id}/download?token=${encodeURIComponent(token || '')}${pageAnchor}`;
    
    window.open(url, '_blank');
  };

  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-3 pt-3 border-t border-[#E2E8F0]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-3.5 py-2 rounded-[10px] bg-[#F5F7FA] hover:bg-[#E2E8F0] border border-[#E2E8F0] text-xs font-semibold text-[#0F2749] transition-all shadow-xs group cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-[#F19A40] group-hover:scale-110 transition-transform" />
          <span className="text-[#0F2749]">
            {sources.length} source{sources.length > 1 ? 's' : ''} documentaire{sources.length > 1 ? 's' : ''} citée{sources.length > 1 ? 's' : ''}
          </span>
          <Badge color="orange">Inspecter</Badge>
        </div>
        {isOpen ? <ChevronUp className="w-4 h-4 text-[#64748B]" /> : <ChevronDown className="w-4 h-4 text-[#64748B]" />}
      </button>

      {isOpen && (
        <div className="mt-2.5 space-y-2 animate-fade-in">
          {sources.map((src, idx) => {
            const scorePercent = src.relevance_score
              ? Math.round(src.relevance_score * 100)
              : null;
            return (
              <div
                key={src.id || idx}
                onClick={() => setSelectedSource(src)}
                className="group cursor-pointer p-3 rounded-[10px] bg-white hover:bg-[#F5F7FA] border border-[#E2E8F0] hover:border-[#0F2749]/40 text-xs space-y-1.5 transition-all shadow-xs"
              >
                <div className="flex items-center justify-between font-semibold text-[#1E293B]">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 text-[#0F2749] shrink-0" />
                    <span className="truncate text-[#0F2749]">
                      {src.filename || `Document #${src.document_id}`}
                    </span>
                    {src.page_number && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0F2749]/10 text-[#0F2749]">
                        Page {src.page_number}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {scorePercent !== null && (
                      <Badge color={scorePercent >= 75 ? 'success' : 'warning'}>
                        {scorePercent}% match
                      </Badge>
                    )}
                    <Eye className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#0F2749] transition-colors" />
                  </div>
                </div>

                {src.chunk_text && (
                  <p className="text-[#64748B] text-[11px] line-clamp-2 bg-[#F5F7FA] p-2 rounded-md border border-[#E2E8F0] leading-relaxed font-body">
                    "{src.chunk_text}"
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal / Inspection détaillée de la source */}
      {selectedSource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2749]/50 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedSource(null)}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-2xl space-y-4 relative z-10 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-start justify-between border-b border-[#E2E8F0] pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#0F2749]/10 text-[#0F2749]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#0F2749] truncate max-w-md">
                    {selectedSource.filename || `Document #${selectedSource.document_id}`}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    {selectedSource.page_number && (
                      <Badge color="navy">
                        Page {selectedSource.page_number} du PDF
                      </Badge>
                    )}
                    {selectedSource.relevance_score && (
                      <Badge color="success">
                        <Sparkles className="w-3 h-3 inline mr-1" /> Score RAG: {Math.round(selectedSource.relevance_score * 100)}%
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSource(null)}
                className="p-1 rounded-lg text-[#94a3b8] hover:text-[#0F2749] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Corps du passage extrait du PDF */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#64748B] uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#F19A40]" /> Extrait sémantique analysé :
              </label>
              <div className="p-4 rounded-[10px] bg-[#F5F7FA] border border-[#E2E8F0] text-xs text-[#1E293B] leading-relaxed max-h-80 overflow-y-auto whitespace-pre-wrap font-body">
                {selectedSource.chunk_text || "Aucun extrait textuel disponible."}
              </div>
            </div>

            {/* Footer Modal */}
            <div className="pt-2 flex justify-between gap-3">
              <Btn 
                variant="outline" 
                size="md" 
                onClick={() => handleOpenPdf(selectedSource)}
                className="flex items-center gap-1.5 cursor-pointer"
              >
                <ExternalLink className="w-4 h-4 text-[#F19A40]" />
                Ouvrir le PDF (Page {selectedSource.page_number || 1})
              </Btn>
              <Btn variant="primary" size="md" onClick={() => setSelectedSource(null)}>
                Fermer l'inspection
              </Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
