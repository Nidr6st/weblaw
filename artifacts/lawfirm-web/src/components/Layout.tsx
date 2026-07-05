import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { LawSymbolsBg } from './LawSymbolsBg';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      <LawSymbolsBg />
      <Header />
      <main className="flex-grow pt-24 relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
}
