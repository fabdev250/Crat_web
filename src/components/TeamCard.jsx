import React, { useState, useEffect } from 'react';

const TeamCard = ({ name, role, description, avatar, delay = 0, photo }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    
    return () => clearTimeout(timer);
  }, [delay]);

  // Team member photos (replace with actual team photos)
  const teamPhotos = {
    "Jean Claude Tuyizere": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "KUBWUMUKIZA Seth": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "ETIENNE": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "Bertin": "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "OLIVIER NDIHOKUBWAYO": "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "NDACYAYISENGA Rosine": "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "Fabrice": "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "IoT & Software Engineer": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    "AgriTech Specialist": "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
  };

  const memberPhoto = photo || teamPhotos[name] || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80`;

  return (
    <div 
      className={`relative group cursor-pointer ${
        isVisible ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-300/20 to-yellow-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

      {/* Main Card */}
      <div 
        className={`
          relative bg-white/90 backdrop-blur-lg rounded-3xl p-6 lg:p-8
          border border-red-200/50
          transition-all duration-500 ease-out
          group-hover:bg-white/95 group-hover:backdrop-blur-xl
          shadow-lg hover:shadow-2xl hover:shadow-red-200/25
          overflow-hidden
          ${isHovered ? 'scale-105 -translate-y-3' : 'scale-100 translate-y-0'}
          text-center
        `}
      >
        {/* Animated Border */}
        <div 
          className="absolute inset-0 rounded-3xl bg-gradient-to-r from-red-300 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
            WebkitMaskComposite: 'xor',
            padding: '2px'
          }}
        ></div>

        {/* Centered Rounded Photo */}
        <div className="relative mb-6">
          <div className="relative mx-auto w-32 h-32 lg:w-36 lg:h-36">
            {/* Photo Container */}
            <div className="relative w-full h-full">
              {/* Loading Skeleton */}
              {!imageLoaded && (
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full animate-pulse"></div>
              )}
              
              {/* Profile Photo */}
              <img
                src={memberPhoto}
                alt={name}
                className={`w-full h-full object-cover rounded-full border-4 border-white shadow-2xl transition-all duration-500 ${
                  isHovered ? 'scale-110' : 'scale-100'
                } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
              />
              
              {/* Gradient Ring */}
              <div className={`absolute inset-0 rounded-full border-4 border-transparent bg-gradient-to-r from-red-300 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}></div>
            </div>
            
            {/* Status Indicator */}
            <div className="absolute bottom-2 right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
            
            {/* Floating Icon Overlay */}
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-300 to-yellow-400 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white text-sm">{avatar}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {/* Name */}
          <h3 className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
            {name}
          </h3>
          
          {/* Role */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-300/20 to-yellow-400/20 px-4 py-2 rounded-full border border-red-200/50">
            <div className="w-2 h-2 bg-gradient-to-r from-red-300 to-yellow-400 rounded-full animate-pulse"></div>
            <p className="text-red-400 font-semibold text-sm lg:text-base">
              {role}
            </p>
          </div>
          
          {/* Description */}
          <p className="text-gray-600 leading-relaxed text-sm lg:text-base group-hover:text-gray-700 transition-colors duration-300 line-clamp-3">
            {description}
          </p>
        </div>

        {/* Social Links (Hover) */}
        <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100 ${
          isHovered ? 'translate-y-0' : 'translate-y-2'
        }`}>
          {['💼', '📧', '🔗'].map((social, index) => (
            <div 
              key={index}
              className="w-10 h-10 bg-gradient-to-br from-red-300 to-yellow-400 rounded-full flex items-center justify-center text-white text-lg shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 cursor-pointer"
            >
              {social}
            </div>
          ))}
        </div>

        {/* Micro-interaction dots */}
        <div className="absolute top-4 right-4 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-2 h-2 bg-red-300 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-75"></div>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse delay-150"></div>
        </div>
      </div>

      {/* Reflection Effect */}
      <div 
        className={`
          absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-20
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

export default TeamCard;