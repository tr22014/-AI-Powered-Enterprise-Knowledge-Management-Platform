'use client';

import React, { createContext, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType>({
  showToast: () => {},
});

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (message: string, type: ToastType = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-[12px] border bg-white shadow-xl transition-all ${
              toast.type === 'success'
                ? 'border-[#22c55e] text-[#16a34a]'
                : toast.type === 'error'
                ? 'border-[#ef4444] text-[#dc2626]'
                : 'border-[#0F2749] text-[#0F2749]'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-[#ef4444] shrink-0" />}
            {toast.type === 'info' && <Info className="w-4 h-4 text-[#0F2749] shrink-0" />}
            <span className="text-xs font-semibold font-body text-[#1E293B] pr-2">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#94a3b8] hover:text-[#1E293B] transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
