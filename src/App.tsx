import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { StyleShowcase } from './components/StyleShowcase';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-violet-100 selection:text-violet-900 overflow-x-hidden">
      <Navbar />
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
