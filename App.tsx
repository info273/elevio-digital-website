import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ProofSection } from './components/ProofSection';
import { AIAudit } from './components/AIAudit';
import { ProcessSection } from './components/ProcessSection';
import { FAQ } from './components/FAQ';
import { BookingForm } from './components/BookingForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-void text-white selection:bg-neon-blue selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ProofSection />
        <AIAudit />
        <ProcessSection />
        <FAQ />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;