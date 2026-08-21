'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Sidebar } from '../../components/layout/Sidebar';
import { TopBar } from '../../components/layout/TopBar';
import { MessageBubble } from '../../components/chat/MessageBubble';
import { ProtectedRoute } from '../../components/auth/ProtectedRoute';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import type { Conversation, Message } from '../../types';
import {
  Plus,
  Send,
  Trash2,
  MessageSquare,
  Sparkles,
  Search,
  Bot,
  Layers,
} from 'lucide-react';
import { Badge, Btn, Input } from '../../components/ui/UIComponents';

export default function ChatPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConvId, setCurrentConvId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputQuestion, setInputQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const activeWsRef = useRef<WebSocket | null>(null);

  const { showToast } = useToast();
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    loadConversations();
    return () => {
      if (activeWsRef.current) {
        activeWsRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    if (activeWsRef.current) {
      activeWsRef.current.close();
      activeWsRef.current = null;
    }
    if (params?.id) {
      const id = Number(params.id);
      setCurrentConvId(id);
      loadMessages(id);
    }
  }, [params?.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadConversations = async () => {
    try {
      const convs = await api.listConversations();
      setConversations(convs);
      
      // On ne charge la première conversation par défaut que s'il n'y a pas d'ID spécifique dans l'URL
      if (convs.length > 0 && !params?.id && !currentConvId) {
        setCurrentConvId(convs[0].id);
        loadMessages(convs[0].id);
      }
    } catch {
      showToast('Impossible de charger les conversations', 'error');
    }
  };

  const loadMessages = async (convId: number) => {
    try {
      const msgs = await api.getMessages(convId);
      setMessages(msgs);
    } catch {
      showToast('Impossible de charger l\'historique', 'error');
    }
  };

  const handleNewConversation = () => {
    setCurrentConvId(null);
    setMessages([]);
    router.push('/chat');
    showToast('Nouvelle conversation démarrée', 'success');
  };

  const handleDeleteConversation = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    try {
      await api.deleteConversation(id);
      const remaining = conversations.filter((c) => c.id !== id);
      setConversations(remaining);
      if (currentConvId === id) {
        if (remaining.length > 0) {
          setCurrentConvId(remaining[0].id);
          loadMessages(remaining[0].id);
        } else {
          setCurrentConvId(null);
          setMessages([]);
        }
      }
      showToast('Conversation supprimée', 'info');
    } catch {
      showToast('Erreur lors de la suppression', 'error');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuestion.trim() || loading) return;

    let convId = currentConvId;
    const isNewConversation = !convId;

    const userMsgId = Date.now();
    const assistantMsgId = Date.now() + 1;

    const tempUserMsg: Message = {
      id: userMsgId,
      conversation_id: convId || 0,
      role: 'user',
      content: inputQuestion,
      is_answered: true,
      confidence: null,
      response_time_ms: null,
      created_at: new Date().toISOString(),
      sources: [],
    };

    const tempAssistantMsg: Message = {
      id: assistantMsgId,
      conversation_id: convId || 0,
      role: 'assistant',
      content: '',
      is_answered: true,
      confidence: null,
      response_time_ms: null,
      created_at: new Date().toISOString(),
      sources: [],
    };

    setMessages((prev) => [...prev, tempUserMsg, tempAssistantMsg]);
    const questionText = inputQuestion;
    setInputQuestion('');
    setLoading(true);

    let isStreamingDone = false;

    const runFallback = async () => {
      try {
        let fallbackConvId = convId;
        if (!fallbackConvId) {
          const newConv = await api.createConversation(questionText.substring(0, 30));
          fallbackConvId = newConv.id;
          setConversations([newConv, ...conversations]);
          setCurrentConvId(fallbackConvId);
          router.push(`/chat/${fallbackConvId}`, { scroll: false });
        }
        const res = await api.sendChatMessage(fallbackConvId, questionText);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? {
                  ...msg,
                  conversation_id: fallbackConvId,
                  content: res.answer,
                  sources: res.sources || [],
                  confidence: res.confidence,
                  response_time_ms: res.response_time_ms,
                }
              : msg.id === userMsgId
              ? { ...msg, conversation_id: fallbackConvId }
              : msg
          )
        );
      } catch (err) {
        showToast('Erreur de réponse du serveur RAG', 'error');
      } finally {
        setLoading(false);
      }
    };

    try {
      const ws = api.streamChatMessageWS(convId, questionText, {
        onToken: (token) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? { ...msg, content: msg.content + token }
                : msg
            )
          );
        },
        onDone: (data) => {
          isStreamingDone = true;
          activeWsRef.current = null;
          
          const finalConvId = data.conversation_id || convId;
          
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? {
                    ...msg,
                    conversation_id: finalConvId,
                    content: data.full_answer || msg.content,
                    sources: data.sources || [],
                    confidence: data.confidence,
                    response_time_ms: data.response_time_ms,
                  }
                : msg.id === userMsgId
                ? { ...msg, conversation_id: finalConvId }
                : msg
            )
          );
          
          if (isNewConversation && finalConvId) {
            const newConv: Conversation = {
              id: finalConvId,
              title: questionText.substring(0, 40) + (questionText.length > 40 ? '...' : ''),
              user_id: 0,
              created_at: new Date().toISOString()
            };
            setConversations((prev) => [newConv, ...prev]);
            setCurrentConvId(finalConvId);
            router.push(`/chat/${finalConvId}`, { scroll: false });
          } else {
            setConversations((prev) =>
              prev.map((c) =>
                c.id === finalConvId && (!c.title || c.title === 'Nouvelle discussion' || c.title === 'Nouvelle conversation')
                  ? { ...c, title: questionText.substring(0, 40) + (questionText.length > 40 ? '...' : '') }
                  : c
              )
            );
          }
          setLoading(false);
        },
        onError: async (errDetail) => {
          activeWsRef.current = null;
          if (!isStreamingDone) {
            console.warn('[ChatWS] Fallback HTTP POST:', errDetail);
            await runFallback();
          }
        },
      });
      activeWsRef.current = ws;
    } catch {
      activeWsRef.current = null;
      await runFallback();
    }
  };

  const filteredConversations = conversations.filter((c) =>
    (c.title || 'Discussion').toLowerCase().includes(searchFilter.toLowerCase())
  );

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
          <TopBar title="Assistant IA RAG" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 flex min-h-0 overflow-hidden relative">
            {/* Internal Conversations Panel */}
            <div className="w-72 bg-white border-r border-[#E2E8F0] flex flex-col shrink-0 hidden md:flex">
              {/* New Chat CTA */}
              <div className="p-4 border-b border-[#E2E8F0]">
                <Btn
                  variant="accent"
                  size="md"
                  onClick={handleNewConversation}
                  icon={<Plus className="w-4 h-4" />}
                  className="w-full"
                >
                  Nouvelle Discussion
                </Btn>
              </div>

              {/* Filter Search */}
              <div className="p-3 border-b border-[#E2E8F0]">
                <Input
                  placeholder="Rechercher une discussion..."
                  value={searchFilter}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchFilter(e.target.value)}
                  iconLeft={<Search className="w-3.5 h-3.5" />}
                />
              </div>

              {/* Conversations List */}
              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredConversations.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#94a3b8]">Aucune discussion</div>
                ) : (
                  filteredConversations.map((conv) => {
                    const active = conv.id === currentConvId;
                    return (
                      <div
                        key={conv.id}
                        onClick={() => {
                          setCurrentConvId(conv.id);
                          loadMessages(conv.id);
                        }}
                        className={`group flex items-center justify-between p-2.5 rounded-lg cursor-pointer text-xs transition-all ${
                          active
                            ? 'bg-[#F19A40]/15 text-[#F19A40] font-semibold border-l-2 border-[#F19A40]'
                            : 'text-[#64748B] hover:text-[#0F2749] hover:bg-[#F5F7FA]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <MessageSquare
                            className={`w-4 h-4 shrink-0 ${active ? 'text-[#F19A40]' : 'text-[#94a3b8]'}`}
                          />
                          <span className="truncate">{conv.title || 'Discussion sans titre'}</span>
                        </div>
                        <button
                          onClick={(e) => handleDeleteConversation(e, conv.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-[#94a3b8] hover:text-[#ef4444] rounded transition-all cursor-pointer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Main Chat Thread Canvas */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#F5F7FA] relative">
              {/* Thread Header info */}
              <div className="px-6 py-3 border-b border-[#E2E8F0] bg-white flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <Sparkles className="w-4 h-4 text-[#F19A40] shrink-0" />
                  <span className="font-display font-bold text-[#0F2749] truncate">
                    {conversations.find((c) => c.id === currentConvId)?.title || 'Nouvelle session RAG'}
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <Badge color="navy">
                    <Layers className="w-3 h-3 inline mr-1 text-[#F19A40]" />
                    Qdrant Dense Vector + Hybrid Search
                  </Badge>
                </div>
              </div>

              {/* Messages Scroll Area */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4 max-w-md mx-auto py-12">
                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#0F2749] text-[#F19A40] shadow-md">
                      <Bot className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-[#0F2749]">
                        Posez vos questions à la base de connaissances
                      </h3>
                      <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
                        L'IA interroge en direct vos documents PDF et collections de connaissances pour vous apporter une réponse fiable avec citation exacte des sources.
                      </p>
                    </div>
                  </div>
                ) : (
                  messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
                )}

                {loading && (
                  <div className="flex items-center gap-3 p-4 rounded-[14px] bg-white border border-[#E2E8F0] mr-10 sm:mr-20 text-xs text-[#64748B] shadow-xs">
                    <div className="w-4 h-4 border-2 border-[#0F2749]/30 border-t-[#0F2749] rounded-full animate-spin shrink-0" />
                    <span>Recherche vectorielle et génération de réponse Ollama (`qwen2.5:3b`)...</span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Bar Sticky */}
              <div className="p-3 sm:p-4 border-t border-[#E2E8F0] bg-white">
                <form onSubmit={handleSendMessage} className="relative flex items-center max-w-5xl mx-auto">
                  <input
                    type="text"
                    placeholder="Posez votre question sur vos documents d'entreprise..."
                    value={inputQuestion}
                    onChange={(e) => setInputQuestion(e.target.value)}
                    disabled={loading}
                    className="w-full pl-4 sm:pl-5 pr-14 py-3 border-[1.5px] border-[#E2E8F0] focus:border-[#0F2749] rounded-[14px] text-xs font-body text-[#1E293B] bg-white outline-none transition-all placeholder:text-[#94a3b8] focus:ring-2 focus:ring-[#0F2749]/10"
                  />
                  <div className="absolute right-2">
                    <Btn
                      type="submit"
                      disabled={!inputQuestion.trim() || loading}
                      variant="primary"
                      size="sm"
                      icon={<Send className="w-3.5 h-3.5" />}
                    >
                      <span className="sr-only">Envoyer</span>
                    </Btn>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
