
import React from 'react';
import Hero from './components/Hero';
import AboutContent from './components/AboutContent';
import AboutAuthor from './components/AboutAuthor';
import Pricing from './components/Pricing';
import MdTips from './components/MdTips';
import Footer from './components/Footer';

function App() {
  return (
    <main className="min-h-screen bg-dark-950 text-gray-100 antialiased selection:bg-blue-500 selection:text-white">
      <Hero />
      <AboutContent />
      <AboutAuthor />
      <Pricing />
      <MdTips />
      <Footer />
      
      {/* Sticky CTA for mobile */}
      <div className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
        <a 
          href="https://pay.hotmart.com/O103315223Y"
          className="block w-full text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-2xl shadow-blue-900/50 uppercase tracking-wide text-sm animate-bounce-slight transition-colors"
        >
          Comprar Agora - R$ 37,90
        </a>
      </div>
    </main>
  );
}

export default App;
