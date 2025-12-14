import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Results } from './components/Results';
import { Features } from './components/Features';
import { IntermediateCTA } from './components/IntermediateCTA';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-brand-100 selection:text-brand-900">
      <Hero />
      <About />
      <Results />
      <Features />
      <IntermediateCTA />
      <HowItWorks />
      <FinalCTA />
      <Footer />
      <StickyCTA />
    </div>
  );
}

export default App;