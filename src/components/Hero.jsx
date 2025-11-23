import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const slides = [
    {
      id: 1,
      background: "url('https://plus.unsplash.com/premium_photo-1683195783255-931c2ffb7505?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      title: "Smart Technology",
      highlight: "Innovation"
    },
    {
      id: 2,
      background: "url('https://plus.unsplash.com/premium_photo-1726079247228-993af4c05db8?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      title: "Smart Technology",
      highlight: "Innovation"
    },
    {
      id: 3,
      background: "url('https://images.unsplash.com/photo-1728375143755-406db3bdfdea?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      title: "Smart Technology",
      highlight: "Innovation"
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#14328E' }}>
      {/* Sliding Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: slide.background }}
          />
          <div 
            className="absolute inset-0" 
            style={{ background: 'linear-gradient(to bottom, rgba(20, 50, 142, 0.75), rgba(20, 50, 142, 0.55), rgba(20, 50, 142, 0.9))' }} 
          />
          <div 
            className="absolute inset-0" 
            style={{ background: 'linear-gradient(to right, rgba(254, 144, 1, 0.1), rgba(20, 50, 142, 0.05), rgba(254, 144, 1, 0.1))' }} 
          />
        </div>
      ))}

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(254, 144, 1, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(254, 144, 1, 0.15) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-[10%] w-72 h-72 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: 'rgba(254, 144, 1, 0.2)' }} />
      <div className="absolute bottom-1/4 right-[10%] w-96 h-96 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: 'rgba(254, 254, 254, 0.1)', animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full blur-3xl animate-pulse" style={{ backgroundColor: 'rgba(254, 144, 1, 0.15)', animationDelay: '2s' }} />

      {/* Content */}
      <div className={`relative z-10 container mx-auto px-6 text-center transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div 
            className="inline-flex items-center space-x-2 backdrop-blur-md rounded-full px-5 py-2 mb-8"
            style={{ backgroundColor: 'rgba(254, 254, 254, 0.1)', border: '1px solid rgba(254, 254, 254, 0.2)' }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#FE9001' }} />
            <span className="text-sm font-medium" style={{ color: 'rgba(254, 254, 254, 0.9)' }}>Transforming Ideas into Reality</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <span style={{ color: '#FEFEFE' }}>{slides[currentSlide].title}</span>
            <br />
            <span style={{ 
              background: 'linear-gradient(to right, #FE9001, #FEFEFE, #FE9001)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              {slides[currentSlide].highlight}
            </span>
          </h1>

          {/* Description Card */}
          <div className="relative max-w-3xl mx-auto mb-10">
            <div 
              className="absolute inset-0 rounded-2xl blur-xl" 
              style={{ background: 'linear-gradient(to right, rgba(254, 144, 1, 0.2), rgba(254, 254, 254, 0.1), rgba(254, 144, 1, 0.2))' }}
            />
            <p 
              className="relative text-lg md:text-xl leading-relaxed backdrop-blur-xl p-8 rounded-2xl"
              style={{ color: '#FEFEFE', border: '1px solid rgba(254, 254, 254, 0.15)' }}
            >
              At <span className="font-semibold" style={{ color: '#FE9001' }}>CRAT IT Company</span>, we turn creative ideas into smart technological solutions—empowering communities, transforming businesses, and opening new doors for job creation.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#training" className="group relative inline-flex items-center justify-center">
              <div 
                className="absolute inset-0 rounded-xl blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300" 
                style={{ background: 'linear-gradient(to right, #FE9001, #FEFEFE)' }}
              />
              <div 
                className="relative px-8 py-4 rounded-xl font-bold text-lg flex items-center space-x-2 transform group-hover:scale-105 transition-all duration-300"
                style={{ background: 'linear-gradient(to right, #FE9001, #FE9001)', color: '#FEFEFE' }}
              >
                <span>Explore Services</span>
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>
            <a 
              href="#contact" 
              className="group relative inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-lg backdrop-blur-sm transition-all duration-300 transform hover:scale-105"
              style={{ 
                color: '#FEFEFE', 
                border: '2px solid rgba(254, 254, 254, 0.3)', 
                backgroundColor: 'rgba(254, 254, 254, 0.05)' 
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = 'rgba(254, 254, 254, 0.1)';
                e.target.style.borderColor = 'rgba(254, 254, 254, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(254, 254, 254, 0.05)';
                e.target.style.borderColor = 'rgba(254, 254, 254, 0.3)';
              }}
            >
              <span>Contact Us</span>
            </a>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-12 space-x-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: index === currentSlide ? '2.5rem' : '0.5rem',
                  background: index === currentSlide 
                    ? 'linear-gradient(to right, #FE9001, #FEFEFE)' 
                    : 'rgba(254, 254, 254, 0.3)'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 z-20" style={{ backgroundColor: 'rgba(20, 50, 142, 0.8)' }}>
        <div
          className="h-full"
          style={{
            background: 'linear-gradient(to right, #FE9001, #FEFEFE, #FE9001)',
            width: `${((currentSlide + 1) / slides.length) * 100}%`,
            transition: 'width 0.5s ease-out'
          }}
        />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 z-20 hidden lg:flex"
        style={{ 
          backgroundColor: 'rgba(254, 254, 254, 0.1)', 
          border: '1px solid rgba(254, 254, 254, 0.2)',
          color: '#FEFEFE'
        }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-300 z-20 hidden lg:flex"
        style={{ 
          backgroundColor: 'rgba(254, 254, 254, 0.1)', 
          border: '1px solid rgba(254, 254, 254, 0.2)',
          color: '#FEFEFE'
        }}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs uppercase tracking-widest" style={{ color: 'rgba(254, 254, 254, 0.6)' }}>Scroll</span>
          <div className="w-6 h-10 rounded-full flex justify-center p-2" style={{ border: '2px solid rgba(254, 144, 1, 0.5)' }}>
            <div 
              className="w-1 h-2 rounded-full animate-bounce" 
              style={{ background: 'linear-gradient(to bottom, #FE9001, #FEFEFE)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;