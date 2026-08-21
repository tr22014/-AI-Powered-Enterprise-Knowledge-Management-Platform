'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '../../../components/layout/Sidebar';
import { TopBar } from '../../../components/layout/TopBar';
import { ProtectedRoute } from '../../../components/auth/ProtectedRoute';
import { api } from '../../../lib/api';
import { useToast } from '../../../components/ui/Toast';
import type { User, RoleEnum } from '../../../types';
import {
  Shield,
  User as UserIcon,
  Trash2,
  CheckCircle2,
  XCircle,
  Search,
  UserPlus,
  X,
  Mail,
  Lock,
  Edit3,
  KeyRound,
} from 'lucide-react';
import {
  PageHeader,
  Badge,
  Btn,
  Input,
  FormLabel,
} from '../../../components/ui/UIComponents';

export default function UsersManagementPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');

  // States pour la modale d'ajout
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newFullName, setNewFullName] = useState('');
  const [newRole, setNewRole] = useState<RoleEnum>('user');
  const [creating, setCreating] = useState(false);

  // States pour la modale d'édition
  const [editUser, setEditUser] = useState<User | null>(null);
  const [editEmail, setEditEmail] = useState('');
  const [editFullName, setEditFullName] = useState('');
  const [editRole, setEditRole] = useState<RoleEnum>('user');
  const [editActive, setEditActive] = useState<boolean>(true);
  const [editPassword, setEditPassword] = useState('');
  const [updating, setUpdating] = useState(false);

  const { showToast } = useToast();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const list = await api.listUsers();
      setUsers(list);
    } catch {
      showToast('Erreur lors du chargement des utilisateurs', 'error');
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !newPassword) {
      showToast('Email et mot de passe requis', 'error');
      return;
    }

    setCreating(true);
    try {
      const created = await api.createUser({
        email: newEmail,
        password: newPassword,
        full_name: newFullName || undefined,
        role: newRole,
      });

      setUsers([created, ...users]);
      showToast(`Utilisateur ${created.email} créé avec succès !`, 'success');
      setIsModalOpen(false);
      setNewEmail('');
      setNewPassword('');
      setNewFullName('');
      setNewRole('user');
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Erreur lors de la création de l'utilisateur";
      showToast(msg, 'error');
    } finally {
      setCreating(false);
    }
  };

  const openEditModal = (u: User) => {
    setEditUser(u);
    setEditEmail(u.email);
    setEditFullName(u.full_name || '');
    setEditRole(u.role);
    setEditActive(u.is_active);
    setEditPassword('');
  };

  const handleSaveEditUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editUser) return;

    setUpdating(true);
    try {
      const payload: any = {
        full_name: editFullName || undefined,
        email: editEmail,
        role: editRole,
        is_active: editActive,
      };
      if (editPassword) {
        payload.password = editPassword;
      }

      const updated = await api.updateUser(editUser.id, payload);
      setUsers(users.map((u) => (u.id === editUser.id ? updated : u)));
      showToast(`Utilisateur ${updated.email} mis à jour avec succès !`, 'success');
      setEditUser(null);
    } catch (err: any) {
      const msg = err.response?.data?.detail || "Erreur lors de la modification de l'utilisateur";
      showToast(msg, 'error');
    } finally {
      setUpdating(false);
    }
  };

  const handleToggleRole = async (user: User) => {
    const newRoleVal: RoleEnum = user.role === 'admin' ? 'user' : 'admin';
    try {
      const updated = await api.updateUser(user.id, { role: newRoleVal });
      setUsers(users.map((u) => (u.id === user.id ? updated : u)));
      showToast(`Rôle de ${user.email} changé en ${newRoleVal.toUpperCase()}`, 'success');
    } catch {
      showToast('Erreur de modification du rôle', 'error');
    }
  };

  const handleToggleActive = async (user: User) => {
    try {
      const updated = await api.updateUser(user.id, { is_active: !user.is_active });
      setUsers(users.map((u) => (u.id === user.id ? updated : u)));
      showToast(`Statut de ${user.email} mis à jour`, 'info');
    } catch {
      showToast('Erreur de modification du statut', 'error');
    }
  };

  const handleDeleteUser = async (id: number, email: string) => {
    if (!confirm(`Supprimer définitivement l'utilisateur ${email} ?`)) return;
    try {
      await api.deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
      showToast('Utilisateur supprimé avec succès', 'info');
    } catch {
      showToast('Erreur de suppression', 'error');
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      (u.full_name && u.full_name.toLowerCase().includes(search.toLowerCase()))
  );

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
          <TopBar title="Gestion des Utilisateurs & Rôles RBAC" onMenuClick={() => setMobileOpen(true)} />

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            <PageHeader
              badge="Administration"
              title="Utilisateurs & Droits d'Accès"
              subtitle="Gérez les comptes utilisateurs, les rôles (Administrateur vs Utilisateur) et les droits d'accès à la plateforme."
            />

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-[14px] border border-[#E2E8F0] shadow-xs">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Rechercher par nom ou email..."
                  value={search}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                  iconLeft={<Search className="w-4 h-4 text-[#94a3b8]" />}
                />
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <Btn
                  variant="primary"
                  size="md"
                  onClick={() => setIsModalOpen(true)}
                  icon={<UserPlus className="w-4 h-4" />}
                >
                  Ajouter un Utilisateur
                </Btn>

                <div className="text-xs text-[#64748B] font-medium">
                  Total : <span className="text-[#0F2749] font-bold">{users.length}</span> compte(s)
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[14px] border border-[#E2E8F0] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#1E293B]">
                  <thead className="bg-[#F5F7FA] border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-6 py-4">Utilisateur</th>
                      <th className="px-6 py-4">Rôle Plateforme</th>
                      <th className="px-6 py-4">Statut Compte</th>
                      <th className="px-6 py-4">Date de Création</th>
                      <th className="px-6 py-4 text-right">Actions Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-[#F5F7FA]/60 transition-colors">
                        <td className="px-6 py-4 font-medium text-[#0F2749]">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#0F2749] text-white font-bold text-xs">
                              {u.full_name ? u.full_name.charAt(0).toUpperCase() : u.email.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <span className="font-semibold text-[#0F2749]">{u.full_name || 'Sans nom'}</span>
                              <span className="block text-[11px] text-[#64748B]">{u.email}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            onClick={() => handleToggleRole(u)}
                            className="cursor-pointer"
                          >
                            <Badge color={u.role === 'admin' ? 'orange' : 'navy'}>
                              {u.role === 'admin' ? <Shield className="w-3 h-3 inline mr-1" /> : <UserIcon className="w-3 h-3 inline mr-1" />}
                              {u.role}
                            </Badge>
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            onClick={() => handleToggleActive(u)}
                            className="cursor-pointer"
                          >
                            <Badge color={u.is_active ? 'success' : 'error'} dot>
                              {u.is_active ? 'Actif' : 'Désactivé'}
                            </Badge>
                          </button>
                        </td>
                        <td className="px-6 py-4 text-[#64748B]">
                          {new Date(u.created_at).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => openEditModal(u)}
                              className="p-2 text-[#94a3b8] hover:text-[#0F2749] hover:bg-[#F5F7FA] rounded-lg transition-colors cursor-pointer"
                              title="Modifier l'utilisateur"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(u.id, u.email)}
                              className="p-2 text-[#94a3b8] hover:text-[#ef4444] hover:bg-[#ef4444]/10 rounded-lg transition-colors cursor-pointer"
                              title="Supprimer l'utilisateur"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Modale d'Ajout d'Utilisateur */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2749]/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-2xl relative space-y-5 animate-scale-up">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center gap-2">
                  <UserPlus className="w-5 h-5 text-[#F19A40]" />
                  <h3 className="font-display font-bold text-base text-[#0F2749]">Ajouter un Utilisateur</h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 text-[#94a3b8] hover:text-[#0F2749] rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateUser} className="space-y-4">
                <div>
                  <FormLabel>Nom Complet</FormLabel>
                  <Input
                    type="text"
                    placeholder="Jean Dupont"
                    value={newFullName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewFullName(e.target.value)}
                    iconLeft={<UserIcon className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <FormLabel required>Adresse Email</FormLabel>
                  <Input
                    type="email"
                    required
                    placeholder="jean@entreprise.com"
                    value={newEmail}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewEmail(e.target.value)}
                    iconLeft={<Mail className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <FormLabel required>Mot de Passe</FormLabel>
                  <Input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={newPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNewPassword(e.target.value)}
                    iconLeft={<Lock className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <FormLabel>Rôle Système</FormLabel>
                  <div className="grid grid-cols-2 gap-3">
                    <Btn
                      type="button"
                      variant={newRole === 'user' ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => setNewRole('user')}
                    >
                      User (Utilisateur)
                    </Btn>
                    <Btn
                      type="button"
                      variant={newRole === 'admin' ? 'accent' : 'secondary'}
                      size="sm"
                      onClick={() => setNewRole('admin')}
                    >
                      Admin (Administrateur)
                    </Btn>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E2E8F0]">
                  <Btn variant="secondary" size="md" onClick={() => setIsModalOpen(false)}>
                    Annuler
                  </Btn>
                  <Btn type="submit" disabled={creating} variant="primary" size="md">
                    {creating ? 'Création...' : 'Créer le compte'}
                  </Btn>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modale d'Édition d'Utilisateur */}
        {editUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2749]/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-[16px] p-6 shadow-2xl relative space-y-5 animate-scale-up">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-[#0F2749]" />
                  <h3 className="font-display font-bold text-base text-[#0F2749]">
                    Modifier l'Utilisateur #{editUser.id}
                  </h3>
                </div>
                <button
                  onClick={() => setEditUser(null)}
                  className="p-1 text-[#94a3b8] hover:text-[#0F2749] rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveEditUser} className="space-y-4">
                <div>
                  <FormLabel>Nom Complet</FormLabel>
                  <Input
                    type="text"
                    placeholder="Jean Dupont"
                    value={editFullName}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditFullName(e.target.value)}
                    iconLeft={<UserIcon className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <FormLabel required>Adresse Email</FormLabel>
                  <Input
                    type="email"
                    required
                    placeholder="jean@entreprise.com"
                    value={editEmail}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditEmail(e.target.value)}
                    iconLeft={<Mail className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <FormLabel>Réinitialiser le Mot de Passe (Laissez vide pour conserver)</FormLabel>
                  <Input
                    type="password"
                    placeholder="Nouveau mot de passe..."
                    value={editPassword}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditPassword(e.target.value)}
                    iconLeft={<KeyRound className="w-4 h-4" />}
                  />
                </div>

                <div>
                  <FormLabel>Rôle Système</FormLabel>
                  <div className="grid grid-cols-2 gap-3">
                    <Btn
                      type="button"
                      variant={editRole === 'user' ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => setEditRole('user')}
                    >
                      User
                    </Btn>
                    <Btn
                      type="button"
                      variant={editRole === 'admin' ? 'accent' : 'secondary'}
                      size="sm"
                      onClick={() => setEditRole('admin')}
                    >
                      Admin
                    </Btn>
                  </div>
                </div>

                <div>
                  <FormLabel>Statut du Compte</FormLabel>
                  <div className="grid grid-cols-2 gap-3">
                    <Btn
                      type="button"
                      variant={editActive ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => setEditActive(true)}
                    >
                      Actif
                    </Btn>
                    <Btn
                      type="button"
                      variant={!editActive ? 'danger' : 'secondary'}
                      size="sm"
                      onClick={() => setEditActive(false)}
                    >
                      Désactivé
                    </Btn>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#E2E8F0]">
                  <Btn variant="secondary" size="md" onClick={() => setEditUser(null)}>
                    Annuler
                  </Btn>
                  <Btn type="submit" disabled={updating} variant="primary" size="md">
                    {updating ? 'Mise à jour...' : 'Enregistrer'}
                  </Btn>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
