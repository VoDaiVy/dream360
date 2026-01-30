import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { StyleShowcase } from './components/StyleShowcase';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { AuthModalStandalone } from './components/AuthModalStandalone';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalState, setAuthModalState] = useState<'login' | 'register'>('login');

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-violet-100 selection:text-violet-900 overflow-x-hidden">
      <Navbar onOpenAuth={(state) => { setAuthModalState(state); setAuthModalOpen(true); }} />
      <AuthModalStandalone
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialState={authModalState}
      />
      <main className="relative">
        <Hero />
        <Features />
        <StyleShowcase />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
