import React, { useState, useEffect, useRef } from 'react';

const Card = ({ title, description, icon, photo, delay = 0, variant = 'default', hasPhoto = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [delay]);

  // Variant styles
  const variants = {
    default: {
      gradient: 'from-yellow-400/5 via-white to-green-400/5',
      border: 'border-yellow-200',
      accent: 'from-yellow-400 to-green-400',
      glow: 'hover:shadow-yellow-200/25'
    },
    training: {
      gradient: 'from-yellow-400/10 via-white to-red-300/10',
      border: 'border-yellow-300',
      accent: 'from-yellow-400 to-red-300',
      glow: 'hover:shadow-yellow-300/30'
    },
    agri: {
      gradient: 'from-green-400/10 via-white to-yellow-400/10',
      border: 'border-green-300',
      accent: 'from-green-400 to-yellow-400',
      glow: 'hover:shadow-green-300/30'
    },
    solutions: {
      gradient: 'from-red-300/10 via-white to-yellow-400/10',
      border: 'border-red-300',
      accent: 'from-red-300 to-yellow-400',
      glow: 'hover:shadow-red-300/25'
    }
  };

  const currentVariant = variants[variant] || variants.default;

  return (
    <div 
      ref={cardRef}
      className={`relative group cursor-pointer ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated Background Glow */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br ${currentVariant.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 -z-10`}
        style={{
          transform: isHovered ? 'scale(1.1)' : 'scale(1)',
        }}
      ></div>

      {/* Main Card */}
      <div 
        className={`
          relative bg-white/80 backdrop-blur-lg rounded-2xl 
          border ${currentVariant.border} border-opacity-50
          transition-all duration-500 ease-out
          group-hover:bg-white/95 group-hover:backdrop-blur-xl
          ${currentVariant.glow}
          shadow-lg hover:shadow-2xl
          overflow-hidden
          ${isHovered ? 'scale-105 -translate-y-3' : 'scale-100 translate-y-0'}
        `}
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(254,252,232,0.8) 100%)',
        }}
      >
        {/* Animated Border */}
        <div 
          className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${currentVariant.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
          style={{
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
            padding: '2px'
          }}
        ></div>

        {/* Photo or Icon Container */}
        <div className="relative">
          {hasPhoto && photo ? (
            <div className="relative h-48 overflow-hidden">
              {/* Loading Skeleton */}
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse"></div>
              )}
              
              {/* Actual Image */}
              <img
                src={photo}
                alt={title}
                className={`w-full h-full object-cover transition-all duration-500 ${
                  isHovered ? 'scale-110' : 'scale-100'
                } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              {/* Icon Overlay */}
              <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg">
                <div className="text-xl">
                  {icon}
                </div>
              </div>
            </div>
          ) : (
            /* Icon Only Version */
            <div className="relative mb-6 pt-8">
              <div 
                className={`
                  w-20 h-20 mx-auto rounded-2xl 
                  bg-gradient-to-br ${currentVariant.accent}
                  flex items-center justify-center
                  shadow-lg group-hover:shadow-xl
                  transition-all duration-500
                  ${isHovered ? 'scale-110 rotate-3' : 'scale-100 rotate-0'}
                `}
              >
                <div className="text-3xl text-white transform group-hover:scale-110 transition-transform duration-300">
                  {icon}
                </div>
              </div>
            </div>
          )}
          
          {/* Floating particles - only show if no photo */}
          {!hasPhoto && (
            <>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping duration-1000"></div>
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping duration-1000 delay-300"></div>
            </>
          )}
        </div>

        {/* Content */}
        <div className={`p-6 ${hasPhoto ? 'pt-4' : ''}`}>
          <h3 className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300">
            {title}
          </h3>
          
          <p className="text-gray-600 leading-relaxed text-sm group-hover:text-gray-700 transition-colors duration-300">
            {description}
          </p>
        </div>

        {/* Hover Action Indicator */}
        <div 
          className={`
            absolute bottom-4 left-1/2 transform -translate-x-1/2
            w-8 h-1 rounded-full bg-gradient-to-r ${currentVariant.accent}
            opacity-0 group-hover:opacity-100
            transition-all duration-300 delay-100
            ${isHovered ? 'w-12' : 'w-8'}
          `}
        ></div>

        {/* Micro-interaction dots */}
        <div className="absolute top-4 right-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-75"></div>
          <div className="w-2 h-2 bg-red-300 rounded-full animate-pulse delay-150"></div>
        </div>
      </div>

      {/* Reflection Effect */}
      <div 
        className={`
          absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20
          transition-opacity duration-500 -z-5
          ${isHovered ? 'animate-pulse' : ''}
        `}
        style={{
          transform: 'scale(0.95) translateY(4px)',
          filter: 'blur(8px)'
        }}
      ></div>
    </div>
  );
};

export default Card;