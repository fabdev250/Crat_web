import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Section from './components/Section';
import Footer from './components/Footer';
import SplashScreen from './components/SplashScreen';
import Chatbot from './components/Chatbot';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Add class to body to prevent scrolling during splash
    document.body.classList.remove('overflow-hidden');
  };

  useEffect(() => {
    // Prevent scrolling during splash screen
    if (isLoading) {
      document.body.classList.add('overflow-hidden');
    }
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-white">
      {isLoading && (
        <SplashScreen onLoadingComplete={handleLoadingComplete} />
      )}

      {!isLoading && (
        <>
          <Header />
          <Hero />
          <Section />
          <Footer />
        </>
      )}

      <Chatbot />
    </div>
  );
}

export default App;