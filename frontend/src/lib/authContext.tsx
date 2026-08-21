'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '../types';
import { api, setDemoMode } from './api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userObj?: User) => void;
  logout: () => void;
  updateUser: (userObj: User) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: () => {},
  logout: () => {},
  updateUser: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await api.me();
          setUser(userData);
        } catch {
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  const login = (token: string, userObj?: User) => {
    localStorage.setItem('token', token);
    if (userObj) {
      setUser(userObj);
    } else {
      api.me().then(setUser);
    }
  };

  const logout = () => {
    // 1. Supprimer immédiatement tous les jetons et données locales
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch {}

    // 2. Tenter d'avertir le backend de façon asynchrone
    api.logout().catch(() => {});

    // 3. Réinitialiser les états applicatifs
    setUser(null);
    setDemoMode(false);

    // 4. Redirection physique forcée immédiate hors de la plateforme vers /login
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  };



  const updateUser = (userObj: User) => {
    setUser(userObj);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
