'use client';

import React from 'react';
import { useAuth } from '../../lib/authContext';
import { Shield, Sparkles, Menu, LogOut } from 'lucide-react';
import { Badge, Btn } from '../ui/UIComponents';

interface TopBarProps {
  title: string;
  onMenuClick?: () => void;
}

export const TopBar = ({ title, onMenuClick }: TopBarProps) => {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 md:px-8 py-3.5 bg-white border-b border-[#E2E8F0] sticky top-0 z-20 shadow-xs">
      <div className="flex items-center gap-3 min-w-0">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 rounded-[10px] bg-[#F5F7FA] text-[#0F2749] hover:bg-[#E2E8F0] border border-[#E2E8F0] transition-colors shrink-0 cursor-pointer"
            title="Menu Navigation"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}
        <h1 className="font-display font-bold text-base sm:text-lg md:text-xl text-[#0F2749] tracking-tight truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        {/* RAG Engine Status Pill */}
        <div className="hidden lg:flex items-center">
          <Badge color="success" dot>
            Qdrant & Ollama : Connecté
          </Badge>
        </div>

        {/* User Role Badge & Logout */}
        <div className="flex items-center gap-2">
          <Badge color={user?.role === 'admin' ? 'orange' : 'navy'}>
            {user?.role === 'admin' ? (
              <Shield className="w-3 h-3 inline mr-1" />
            ) : (
              <Sparkles className="w-3 h-3 inline mr-1" />
            )}
            {user?.role === 'admin' ? 'Admin' : 'Utilisateur'}
          </Badge>

          <Btn
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              logout();
            }}
            icon={<LogOut className="w-3.5 h-3.5 text-[#ef4444]" />}
            className="hover:bg-[#ef4444]/10 text-[#ef4444]"
            title="Déconnexion"
          >
            <span className="hidden sm:inline text-xs">Déconnexion</span>
          </Btn>
        </div>
      </div>
    </header>
  );
};
