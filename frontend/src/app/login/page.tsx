'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/authContext';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { Btn, Input, FormLabel } from '../../components/ui/UIComponents';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { user, loading: authLoading, login } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  React.useEffect(() => {
    if (!authLoading && user) {
      router.replace('/chat');
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append('username', email);
      params.append('password', password);

      const tokenRes = await api.login(params);
      const userObj = await api.me();
      login(tokenRes.access_token, userObj);
      showToast(`Bienvenue, ${userObj.full_name || userObj.email} !`, 'success');
      router.push('/chat');
    } catch (err: any) {
      showToast(err.response?.data?.detail || 'Erreur lors de l\'authentification. Vérifiez vos identifiants.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-[#F5F7FA] relative overflow-hidden">
      {/* Soft Decorative Backdrops */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#0F2749]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#F19A40]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-[20px] p-8 shadow-xl relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-8">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0F2749] text-white shadow-lg shadow-[#0F2749]/20">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#F19A40" />
              <path d="M8 16.5L13.5 22L24 11" stroke="#0F2749" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h2 className="font-display font-extrabold text-2xl text-[#0F2749] tracking-tight">
              Enterprise AI Knowledge
            </h2>
            <p className="text-xs text-[#64748B] mt-1">
              Plateforme RAG d'Entreprise & Assistant Intelligent
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <FormLabel required>Adresse Email</FormLabel>
            <Input
              type="email"
              required
              placeholder="votre.email@entreprise.com"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              iconLeft={<Mail className="w-4 h-4" />}
            />
          </div>

          <div>
            <FormLabel required>Mot de passe</FormLabel>
            <Input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              iconLeft={<Lock className="w-4 h-4" />}
            />
          </div>

          <Btn
            type="submit"
            disabled={loading}
            variant="primary"
            size="lg"
            className="w-full mt-2"
            icon={loading ? undefined : <ArrowRight className="w-4 h-4" />}
          >
            {loading ? 'Connexion en cours...' : 'Se connecter'}
          </Btn>
        </form>

        {/* Footer info */}
        <div className="mt-6 pt-5 border-t border-[#f1f5f9] flex items-center justify-center gap-2 text-[11px] text-[#94a3b8]">
          <ShieldCheck className="w-4 h-4 text-[#22c55e]" />
          <span>Connexion sécurisée par Token JWT & FastAPI</span>
        </div>
      </div>
    </div>
  );
}
