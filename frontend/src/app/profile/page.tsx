'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '../../components/layout/Sidebar';
import { TopBar } from '../../components/layout/TopBar';
import { ProtectedRoute } from '../../components/auth/ProtectedRoute';
import { useAuth } from '../../lib/authContext';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import {
  User as UserIcon,
  Mail,
  Shield,
  Calendar,
  LogOut,
  Save,
  MessageSquare,
  FileText,
  BadgeCheck,
  Fingerprint,
  Lock,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';
import {
  PageHeader,
  StatCard,
  Badge,
  Btn,
  Input,
  FormLabel,
} from '../../components/ui/UIComponents';

export default function ProfilePage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, updateUser, logout } = useAuth();
  const [fullName, setFullName] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [stats, setStats] = useState({ convCount: 0, docCount: 0 });

  // Changement de mot de passe
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [changingPassword, setChangingPassword] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      setFetching(true);
      try {
        const [userData, convs, docs] = await Promise.all([
          api.me(),
          api.listConversations().catch(() => []),
          api.listDocuments().catch(() => []),
        ]);
        if (userData) {
          updateUser(userData);
          setFullName(userData.full_name || '');
        }
        setStats({
          convCount: convs.length,
          docCount: docs.length,
        });
      } catch {
        showToast('Impossible de charger les informations complètes du profil', 'error');
      } flexily: {
        setFetching(false);
      }
    };

    loadData();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await api.updateProfile({ full_name: fullName });
      updateUser(updated);
      showToast('Profil mis à jour avec succès', 'success');
    } catch {
      showToast('Erreur lors de la mise à jour du profil', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      showToast('Veuillez renseigner le mot de passe actuel et le nouveau mot de passe', 'error');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Les nouveaux mots de passe ne correspondent pas', 'error');
      return;
    }
    if (newPassword.length < 4) {
      showToast('Le mot de passe doit contenir au moins 4 caractères', 'error');
      return;
    }

    setChangingPassword(true);
    try {
      await api.changePassword({ old_password: oldPassword, new_password: newPassword });
      showToast('Mot de passe mis à jour avec succès !', 'success');
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      const msg = err.response?.data?.detail || 'Erreur lors du changement de mot de passe';
      showToast(msg, 'error');
    } finally {
      setChangingPassword(false);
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
          <TopBar title="Profil & Compte" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 max-w-5xl mx-auto w-full space-y-6">
            <PageHeader
              badge="Mon Compte"
              title="Profil Utilisateur"
              subtitle="Gérez vos informations personnelles, vos paramètres de sécurité et consultez vos activités."
            />

            {/* Header User Card */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] shadow-sm p-6 sm:p-8 relative overflow-hidden">
              <div className="h-1 bg-[#F19A40] absolute top-0 left-0 right-0" />

              <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-[#0F2749] text-[#F19A40] font-display font-extrabold text-2xl shadow-md shrink-0">
                  {user?.full_name ? user.full_name.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() || 'U'}
                </div>

                <div className="space-y-1.5 text-center sm:text-left flex-1">
                  <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
                    <h2 className="font-display font-extrabold text-xl text-[#0F2749]">
                      {user?.full_name || 'Utilisateur'}
                    </h2>
                    <Badge color={user?.role === 'admin' ? 'orange' : 'navy'}>
                      <Shield className="w-3 h-3 inline mr-1" />
                      {user?.role === 'admin' ? 'Administrateur' : 'Utilisateur RAG'}
                    </Badge>
                    <Badge color="success" dot>
                      Compte Actif
                    </Badge>
                  </div>

                  <p className="text-xs text-[#64748B]">{user?.email}</p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-[#94a3b8] pt-1 justify-center sm:justify-start">
                    <span className="flex items-center gap-1">
                      <Fingerprint className="w-3.5 h-3.5 text-[#0F2749]" /> ID: #{user?.id}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#0F2749]" />
                      Inscrit le {user?.created_at ? new Date(user.created_at).toLocaleDateString('fr-FR') : 'N/A'}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 pt-2 sm:pt-0">
                  <Btn
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    icon={<LogOut className="w-3.5 h-3.5 text-[#ef4444]" />}
                    className="hover:bg-[#ef4444]/10 text-[#ef4444]"
                  >
                    Déconnexion
                  </Btn>
                </div>
              </div>
            </div>

            {/* Quick Activity Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <StatCard
                label="Conversations RAG"
                value={stats.convCount}
                trend="Historique personnel"
                trendUp={true}
                icon={<MessageSquare className="w-5 h-5 text-[#0F2749]" />}
              />
              <StatCard
                label="Documents Accessibles"
                value={stats.docCount}
                trend="Base de connaissances"
                trendUp={true}
                icon={<FileText className="w-5 h-5 text-[#0F2749]" />}
              />
              <StatCard
                label="Authentification JWT"
                value="Actif"
                trend="Session sécurisée"
                trendUp={true}
                icon={<BadgeCheck className="w-5 h-5 text-[#0F2749]" />}
              />
            </div>

            {/* Edit Profile Form */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <h3 className="font-display font-bold text-base text-[#0F2749] flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-[#F19A40]" /> Informations Personnelles
                </h3>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FormLabel>ID Compte</FormLabel>
                    <Input disabled value={`#${user?.id || ''}`} />
                  </div>
                  <div>
                    <FormLabel>Rôle Système</FormLabel>
                    <Input disabled value={user?.role === 'admin' ? 'Administrateur' : 'Utilisateur RAG'} />
                  </div>
                </div>

                <div>
                  <FormLabel>Nom Complet</FormLabel>
                  <Input
                    type="text"
                    value={fullName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFullName(e.target.value)}
                    placeholder="Saisissez votre nom complet..."
                  />
                </div>

                <div>
                  <FormLabel>Adresse Email (Login)</FormLabel>
                  <Input disabled value={user?.email || ''} iconLeft={<Mail className="w-4 h-4" />} />
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-[#E2E8F0]">
                  <Btn
                    type="submit"
                    disabled={savingProfile}
                    variant="primary"
                    size="md"
                    icon={<Save className="w-4 h-4" />}
                  >
                    {savingProfile ? 'Enregistrement...' : 'Enregistrer le profil'}
                  </Btn>
                </div>
              </form>
            </div>

            {/* Change Password Form */}
            <div className="bg-white rounded-[14px] border border-[#E2E8F0] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <h3 className="font-display font-bold text-base text-[#0F2749] flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#F19A40]" /> Sécurité & Mot de Passe
                </h3>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <FormLabel required>Mot de passe actuel</FormLabel>
                  <Input
                    type="password"
                    required
                    value={oldPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOldPassword(e.target.value)}
                    placeholder="••••••••"
                    iconLeft={<Lock className="w-4 h-4" />}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <FormLabel required>Nouveau mot de passe</FormLabel>
                    <Input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      iconLeft={<Lock className="w-4 h-4" />}
                    />
                  </div>

                  <div>
                    <FormLabel required>Confirmer le mot de passe</FormLabel>
                    <Input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      iconLeft={<CheckCircle2 className="w-4 h-4" />}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-[#E2E8F0]">
                  <Btn
                    type="submit"
                    disabled={changingPassword}
                    variant="accent"
                    size="md"
                    icon={<KeyRound className="w-4 h-4" />}
                  >
                    {changingPassword ? 'Mise à jour...' : 'Mettre à jour le mot de passe'}
                  </Btn>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
