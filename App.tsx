import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

const App: React.FC = () => {
  return (
    <main className="relative w-full min-h-screen bg-brand-bg text-white font-sans selection:bg-brand-orange selection:text-white">
      {/* Gradient glow for atmosphere */}
      <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-purple-900/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto flex flex-col">
        <Navbar />
        <Hero />
      </div>
      
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
         <div className="bg-brand-yellow text-black text-xs font-bold px-3 py-1 rounded-full border border-black">
            SCROLL ↓
         </div>
      </div>
    </main>
  );
};

export default App;