import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBanner } from './components/StatsBanner';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { StyleShowcase } from './components/StyleShowcase';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  const [isStudioMode, setIsStudioMode] = useState(false);
  const [userPrompt, setUserPrompt] = useState('');

  const handleGenerate = (prompt: string) => {
    setUserPrompt(prompt);
    setIsStudioMode(true);
  };

  const handleExitStudio = () => {
    setIsStudioMode(false);
  };

  if (isStudioMode) {
    return (
      <Studio
        initialPrompt={userPrompt}
        onExit={handleExitStudio}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-violet-100 selection:text-violet-900 overflow-x-hidden">
      <Navbar />
      <main className="relative">
        <Hero onGenerate={handleGenerate} />
        <StatsBanner />
        <HowItWorks />
        <Features />
        <StyleShowcase />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
