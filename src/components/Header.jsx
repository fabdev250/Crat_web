import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState('home');

  const navItems = [
    { href: '#about', label: 'About' },
    { href: '#training', label: 'Training' },
    { href: '#agri', label: 'Digital Agri' },
    { href: '#solutions', label: 'Solutions' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#team', label: 'Team' },
    { href: '#contact', label: 'Contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveItem('home');
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      // Determine active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1)); // Remove # from href
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100; // 100px offset for header
        }
        return false;
      });

      if (currentSection) {
        setActiveItem(currentSection);
      } else if (scrollY < 100) {
        setActiveItem('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ backgroundColor: '#FEFEFE' }}>
      <header 
        className={`fixed top-0 left-0 right-0 h-20 z-50 transition-all duration-500`}
        style={{ 
          backgroundColor: scrolled ? 'rgba(254, 254, 254, 0.95)' : 'rgba(254, 254, 254, 0.95)',
          backdropFilter: 'blur(12px)',
          boxShadow: scrolled ? '0 4px 30px rgba(20, 50, 142, 0.15)' : '0 2px 20px rgba(20, 50, 142, 0.1)'
        }}
      >
        <div 
          className="absolute inset-0 opacity-30"
          style={{ background: 'linear-gradient(to right, rgba(254, 144, 1, 0.1), rgba(20, 50, 142, 0.05), rgba(254, 144, 1, 0.1))' }}
        ></div>
        
        <div className="max-w-7xl mx-auto px-6 py-4 relative">
          <div className="flex items-center justify-between">
           {/* Logo */}
<div className="flex items-center cursor-pointer group" onClick={scrollToTop}>
  <img
    src="/CRAT-Logo.png"
    alt="CRAT Logo"
    className="w-16 h-16 object-contain transform transition-all duration-300 group-hover:scale-110"
  />

  <div className="flex flex-col">
    <h1 className="text-xl font-bold text-blue-800 tracking-tight">
      CRAT
    </h1>
    <span className="text-xs text-blue-700 tracking-widest uppercase hidden sm:block">
      Smart Ideas, Smart Solution
    </span>
  </div>
</div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center">
              <div 
                className=""
                // style={{ 
                //   backgroundColor: 'rgba(254, 254, 254, 0.9)',
                //   border: '1px solid rgba(254, 144, 1, 0.3)'
                // }}
              >
                {navItems.map((item, index) => {
                  const sectionId = item.href.substring(1); // Remove # from href
                  const isActive = activeItem === sectionId;

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="relative px-4 py-2 text-sm font-medium transition-colors duration-200"
                      style={{ color: isActive ? '#FE9001' : '#14328E' }}
                    >
                      {isActive && (
                        <span
                          className="absolute inset-0 rounded-full"
                          style={{ background: 'linear-gradient(to right, rgba(254, 144, 1, 0.2), rgba(20, 50, 142, 0.1))' }}
                        ></span>
                      )}
                      <span className="relative">{item.label}</span>
                    </a>
                  );
                })}
              </div>
            </nav>

            {/* CTA Button */}
            <a
              href="#contact"
              className="hidden lg:flex items-center space-x-2 group relative"
            >
              <div 
                className="absolute inset-0 rounded-full blur-md opacity-60 group-hover:opacity-80 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to right, #FE9001, #14328E)' }}
              ></div>
              <div 
                className="relative text-white px-6 py-2.5 rounded-full font-semibold text-sm flex items-center space-x-2 transform group-hover:scale-105 transition-all duration-300 shadow-lg"
                style={{ background: 'linear-gradient(to right, #FE9001, #14328E)' }}
              >
                <span>Get in Touch</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div 
                className="absolute inset-0 rounded-xl shadow-lg"
                style={{ backgroundColor: 'rgba(254, 254, 254, 0.9)', border: '1px solid rgba(254, 144, 1, 0.3)' }}
              ></div>
              <div className="relative w-5 h-4 flex flex-col justify-between">
                <span 
                  className={`w-full h-0.5 rounded-full transition-all duration-300 origin-center ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}
                  style={{ background: 'linear-gradient(to right, #FE9001, #14328E)' }}
                ></span>
                <span 
                  className={`w-full h-0.5 rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-0' : ''}`}
                  style={{ background: 'linear-gradient(to right, #FE9001, #14328E)' }}
                ></span>
                <span 
                  className={`w-full h-0.5 rounded-full transition-all duration-300 origin-center ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
                  style={{ background: 'linear-gradient(to right, #FE9001, #14328E)' }}
                ></span>
              </div>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
            <div 
              className="rounded-2xl p-4 shadow-xl"
              style={{ 
                backgroundColor: 'rgba(254, 254, 254, 0.95)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(254, 144, 1, 0.3)'
              }}
            >
              <div className="flex flex-col space-y-1">
                {navItems.map((item, index) => {
                  const sectionId = item.href.substring(1); // Remove # from href
                  const isActive = activeItem === sectionId;

                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="font-medium py-3 px-4 rounded-xl transition-all duration-200 flex items-center space-x-3"
                      style={{
                        color: isActive ? '#FE9001' : '#14328E',
                        backgroundColor: isActive ? 'rgba(254, 144, 1, 0.1)' : 'transparent'
                      }}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: isActive ? '#FE9001' : 'linear-gradient(to right, #FE9001, #14328E)' }}
                      ></span>
                      <span>{item.label}</span>
                    </a>
                  );
                })}
                <div 
                  className="pt-3 mt-2"
                  style={{ borderTop: '1px solid rgba(254, 144, 1, 0.3)' }}
                >
                  <a
                    href="#contact"
                    className="text-white px-6 py-3 rounded-xl font-semibold text-center block transform hover:scale-[1.02] transition-transform duration-200 shadow-lg"
                    style={{ background: 'linear-gradient(to right, #FE9001, #14328E)' }}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get in Touch
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-20"></div>
      
      {/* Demo content to show scrolling effect */}
    </div>
  );
};

export default Header;