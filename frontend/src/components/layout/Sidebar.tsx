'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../../lib/authContext';
import {
  MessageSquare,
  FileText,
  FolderKanban,
  User as UserIcon,
  BarChart3,
  Users,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onCollapse?: () => void;
  onToggleCollapse?: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export const Sidebar = ({
  collapsed,
  onCollapse,
  onToggleCollapse,
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) => {
  const handleToggle = onCollapse || onToggleCollapse || (() => {});
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const mainNavItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'AI Assistant', path: '/chat', icon: MessageSquare },
    { label: 'Bibliothèque Docs', path: '/documents', icon: FileText },
    { label: 'Collections', path: '/collections', icon: FolderKanban },
    { label: 'Mon Profil', path: '/profile', icon: UserIcon },
  ];

  const adminNavItems = [
    { label: 'Analytics Dashboard', path: '/admin', icon: BarChart3 },
    { label: 'Gestion Utilisateurs', path: '/admin/users', icon: Users },
    { label: 'Audit Logs', path: '/admin/logs', icon: ShieldCheck },
  ];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    if (path === '/chat') return pathname.startsWith('/chat');
    return pathname === path;
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          onClick={onMobileClose}
          className="fixed inset-0 bg-[#0F2749]/60 backdrop-blur-sm z-40 md:hidden transition-opacity"
        />
      )}

      <aside
        className={`flex flex-col h-screen bg-[#0F2749] text-white transition-all duration-300 z-50 shadow-xl ${
          mobileOpen
            ? 'fixed inset-y-0 left-0 w-60 z-50 md:relative'
            : `hidden md:flex md:relative ${collapsed ? 'w-20' : 'w-60'}`
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10 shrink-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#F19A40] text-[#0F2749] shadow-sm shrink-0 font-display font-extrabold text-sm">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#F19A40" />
              <path d="M8 16.5L13.5 22L24 11" stroke="#0F2749" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {!collapsed && (
            <div className="flex flex-col min-w-0 overflow-hidden">
              <span className="font-display font-extrabold text-base text-white tracking-tight truncate leading-tight">
                Check
              </span>
              <span className="text-[9px] text-[#F19A40] font-bold tracking-widest uppercase leading-tight truncate">
                RAG Knowledge Hub
              </span>
            </div>
          )}
        </div>

        {/* Collapse Toggle Button */}
        <button
          onClick={handleToggle}
          className="absolute -right-3 top-6 items-center justify-center w-6 h-6 rounded-full bg-[#0F2749] border border-white/20 text-white/70 hover:text-white hover:bg-[#1a3a6e] transition-colors shadow-md z-40 hidden md:flex"
          title={collapsed ? 'Développer' : 'Réduire'}
        >
          {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
        </button>

        {/* Navigation Links */}
        <div className="flex-1 px-2.5 py-4 space-y-5 overflow-y-auto">
          {/* Main Section */}
          <div>
            {!collapsed && (
              <p className="px-3 mb-2 text-[9.5px] font-bold uppercase tracking-widest text-white/30">
                Plateforme
              </p>
            )}
            <nav className="space-y-0.5">
              {mainNavItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={onMobileClose}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-body transition-all duration-150 ${
                      active
                        ? 'bg-[#F19A40]/15 text-[#F19A40] font-semibold border-l-2 border-[#F19A40]'
                        : 'text-white/70 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                    }`}
                    title={collapsed ? item.label : undefined}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 transition-colors ${
                        active ? 'text-[#F19A40]' : 'text-white/60'
                      }`}
                    />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Admin Section */}
          {user?.role === 'admin' && (
            <div>
              {!collapsed && (
                <p className="px-3 mb-2 text-[9.5px] font-bold uppercase tracking-widest text-white/30">
                  Administration
                </p>
              )}
              <nav className="space-y-0.5">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={onMobileClose}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-body transition-all duration-150 ${
                        active
                          ? 'bg-[#F19A40]/15 text-[#F19A40] font-semibold border-l-2 border-[#F19A40]'
                          : 'text-white/70 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                      }`}
                      title={collapsed ? item.label : undefined}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          active ? 'text-[#F19A40]' : 'text-white/60'
                        }`}
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </div>

        {/* User Footer */}
        <div className="p-2.5 border-t border-white/10 shrink-0">
          <div
            className={`flex items-center gap-2.5 p-2 rounded-lg hover:bg-white/5 transition-colors ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F19A40] text-[#0F2749] font-display font-extrabold text-xs shrink-0 shadow-sm">
              {user?.full_name
                ? user.full_name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()
                    .slice(0, 2)
                : user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">
                  {user?.full_name || 'Utilisateur'}
                </p>
                <p className="text-[10px] text-white/50 truncate">{user?.email}</p>
              </div>
            )}
            {!collapsed && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  logout();
                }}
                className="p-1.5 text-white/50 hover:text-[#ef4444] hover:bg-white/10 rounded-lg transition-colors shrink-0 cursor-pointer"
                title="Se déconnecter"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {collapsed && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                logout();
              }}
              className="p-2 text-white/50 hover:text-[#ef4444] hover:bg-white/10 rounded-lg transition-colors w-full flex items-center justify-center cursor-pointer mt-1"
              title="Se déconnecter"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
