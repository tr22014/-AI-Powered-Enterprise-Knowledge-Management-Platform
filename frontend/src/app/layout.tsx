import './globals.css';
import type { Metadata } from 'next';
import { AuthProvider } from '../lib/authContext';
import { ToastProvider } from '../components/ui/Toast';

export const metadata: Metadata = {
  title: 'Enterprise AI Knowledge Base & RAG Platform',
  description: 'Plateforme IA d\'entreprise et Assistant RAG basé sur FastAPI, Qdrant et Ollama',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-[#F5F7FA] text-[#1E293B] min-h-screen font-body antialiased">
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
