import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import LogoScroll from './sections/Logos';
import Integrations from './sections/Integrations';
import ChatUXSection from './sections/ChatUXSection';
import Comparison from './sections/Comparison';
import SDKSection from './sections/SDKSection';
import PlugLogicSection from './sections/PlugLogicSection';
import IntegrationOptions from './sections/IntegrationOptions';
// import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0914] text-white selection:bg-purple-500/30">
      <Navbar />
      <Hero />
      <LogoScroll />
      <Features />
      <Integrations />
      <ChatUXSection />
      <Comparison />
      <SDKSection />
      <PlugLogicSection />
      <IntegrationOptions />
      {/* <Contact /> */}
      <Footer />
  
    </div>
  );
}

export default App;