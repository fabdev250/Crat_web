import React, { useEffect, useState } from 'react';

const SplashScreen = ({ onLoadingComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [currentStep, setCurrentStep] = useState(0);

  const loadingSteps = [
    "Initializing CRAT Systems...",
    "Loading Innovation Modules...",
    "Connecting Smart Solutions...",
    "Preparing Your Experience...",
    "Welcome to CRAT!"
  ];

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    // Text animation
    const textInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(textInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  useEffect(() => {
    // Typewriter effect for current text
    let currentIndex = 0;
    const typeInterval = setInterval(() => {
      if (currentIndex <= loadingSteps[currentStep].length) {
        setCurrentText(loadingSteps[currentStep].slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentStep]);

  useEffect(() => {
    if (progress === 100) {
      // Wait a moment before hiding
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => {
          onLoadingComplete();
        }, 200);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [progress, onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ backgroundColor: '#102A6B' }}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: Math.random() * 8 + 4 + 'px',
              height: Math.random() * 8 + 4 + 'px',
              backgroundColor: '#FF6500',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 10 + 10 + 's'
            }}
          />
        ))}

        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#FF6500]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF6500]/20 rounded-full blur-3xl animate-pulse delay-75"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-[#FF6500]/20 rounded-full blur-3xl animate-pulse delay-150"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Logo/Brand */}
        <div className="mb-8">
          <div className="relative inline-block">
            {/* Animated logo container */}
            <div className="w-32 h-32 mx-auto mb-6 rounded-3xl bg-[#FF6500] p-1 shadow-2xl animate-glow">
              <div className="w-full h-full rounded-2xl bg-[#FFFFFF] flex items-center justify-center">
                <img
                  src="/CRAT-Logo1.png"
                  alt="CRAT Logo"
                  className="w-24 h-24 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-extralight text-white mb-4 animate-fade-in">
            CR<span className="text-[#FF6500]">AT</span>
          </h1>
          <p className="text-xl text-white mb-2 font-extralight">
            CR.ARICENT Technology
          </p>
          <div className="h-8 flex items-center justify-center">
            <p className="text-lg text-[#FF6500] font-mono min-h-[1.5rem]">
              {currentText}
              <span className="ml-1 animate-pulse text-white">|</span>
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-80 md:w-96 mx-auto mb-8">
          <div className="flex justify-between text-sm text-white mb-2">
            <span>Loading...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden shadow-inner">
            <div
              className="h-full bg-[#FF6500] rounded-full transition-all duration-300 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine"></div>
            </div>
          </div>
        </div>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-2">
          {[0, 1, 2].map((dot) => (
            <div
              key={dot}
              className="w-3 h-3 rounded-full bg-[#FF6500] animate-bounce"
              style={{ animationDelay: `${dot * 0.2}s` }}
            />
          ))}
        </div>

        {/* Tagline */}
        <div className="mt-8">
          <p className="text-white text-sm animate-fade-in delay-1000">
            Smart Ideas • Smart Solutions
          </p>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="w-full h-12 bg-gradient-to-t from-[#102A6B] to-transparent"></div>
      </div>
    </div>
  );
};

export default SplashScreen;


