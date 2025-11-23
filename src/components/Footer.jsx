import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Send,
  ChevronRight
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, label: "Facebook", url: "#", color: "from-blue-500 to-blue-600" },
    { icon: Twitter, label: "Twitter", url: "#", color: "from-sky-400 to-sky-500" },
    { icon: Instagram, label: "Instagram", url: "#", color: "from-pink-500 to-rose-500" },
    { icon: Linkedin, label: "LinkedIn", url: "#", color: "from-blue-600 to-blue-700" },
    { icon: MessageCircle, label: "WhatsApp", url: "#", color: "from-green-500 to-green-600" }
  ];

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#solutions" },
    { name: "Training", href: "#training" },
    { name: "Our Team", href: "#team" },
    { name: "Gallery", href: "#gallery" }
  ];

  const services = [
    "IoT & ML Training",
    "Digital Agriculture",
    "Software Development",
    "Graphics & Branding",
    "Security Solutions"
  ];

  // Bubble data for the animated background
  const bubbles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 40 + 10,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: Math.random() * 20 + 15,
    opacity: Math.random() * 0.3 + 0.1
  }));

  return (
    <footer id="contact" className="relative bg-gradient-to-br from-[#14328E] via-[#1e40af] to-[#14328E] text-white overflow-hidden">
      {/* Animated Bubbles Background */}
      <div className="absolute inset-0 overflow-hidden">
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className="absolute rounded-full bg-white/20 backdrop-blur-sm border border-white/30"
            style={{
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              left: `${bubble.left}%`,
              bottom: '-50px',
              animation: `floatUp ${bubble.duration}s ease-in-out ${bubble.delay}s infinite`,
              opacity: bubble.opacity
            }}
          />
        ))}
        
        {/* Additional floating elements */}
        <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-16 h-16 bg-white/15 rounded-full blur-lg animate-pulse delay-75"></div>
        <div className="absolute bottom-1/3 left-1/2 w-24 h-24 bg-white/5 rounded-full blur-2xl animate-pulse delay-150"></div>
      </div>

      {/* CSS for bubble animation */}
      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100vh) scale(1.2);
            opacity: 0;
          }
        }
      `}</style>

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px]"></div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#FE9001] to-[#14328E] rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-sm">
                  <span className="text-white font-bold text-xl">C</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-[#FE9001] to-white bg-clip-text text-transparent">
                    CRAT
                  </h3>
                  <p className="text-gray-300 text-sm">CR.ARICENT Technology</p>
                </div>
              </div>
              
              <p className="text-gray-200 leading-relaxed mb-6 text-lg backdrop-blur-sm bg-white/5 rounded-2xl p-4">
                Transforming ideas into innovative technological solutions that empower communities 
                and drive sustainable growth through smart, practical implementations.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3 mb-6">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      className={`w-12 h-12 bg-gradient-to-br ${social.color} rounded-2xl flex items-center justify-center text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 group backdrop-blur-sm border border-white/20`}
                      aria-label={social.label}
                    >
                      <IconComponent size={20} className="group-hover:scale-110 transition-transform duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-lg font-semibold text-white mb-6 relative inline-block">
                Quick Links
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#FE9001] to-white rounded-full"></div>
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-all duration-300 flex items-center gap-2 group hover:translate-x-2"
                    >
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-[#FE9001] to-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="text-lg font-semibold text-white mb-6 relative inline-block">
                Our Services
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-white to-[#FE9001] rounded-full"></div>
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <span className="text-gray-300 hover:text-white transition-all duration-300 flex items-center gap-2 group cursor-default hover:translate-x-2">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-white to-[#FE9001] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h4 className="text-lg font-semibold text-white mb-6 relative inline-block">
                Contact Info
                <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-[#FE9001] to-white rounded-full"></div>
              </h4>
              
              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-center gap-4 group backdrop-blur-sm bg-white/5 rounded-2xl p-3 hover:bg-white/10 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FE9001] to-[#FE9001] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">Phone</p>
                    <p className="text-white font-semibold group-hover:text-[#FE9001] transition-colors duration-300">
                      +250 785 599 926
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4 group backdrop-blur-sm bg-white/5 rounded-2xl p-3 hover:bg-white/10 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-white to-gray-300 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Mail size={20} className="text-gray-700" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">Email</p>
                    <p className="text-white font-semibold group-hover:text-white transition-colors duration-300 break-all">
                      jsongclaude21@gmail.com
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 group backdrop-blur-sm bg-white/5 rounded-2xl p-3 hover:bg-white/10 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FE9001] to-[#14328E] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-300 text-sm">Location</p>
                    <p className="text-white font-semibold group-hover:text-[#FE9001] transition-colors duration-300">
                      Rubavu, Rwanda
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action */}
              <div className="mt-6">
                <a
                  href="mailto:jsongclaude21@gmail.com"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FE9001] to-white text-gray-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group backdrop-blur-sm border border-white/30"
                >
                  <Send size={18} />
                  <span>Get In Touch</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 backdrop-blur-sm bg-white/5">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              {/* Copyright */}
              <div className="text-center lg:text-left">
                <p className="text-gray-300">
                  © {currentYear} <span className="bg-gradient-to-r from-[#FE9001] to-white bg-clip-text text-transparent font-semibold">CR.ARICENT Technology (CRAT)</span>. All rights reserved.
                </p>
              </div>

              {/* Tagline */}
              <div className="text-center">
                <p className="text-gray-400 text-sm font-semibold bg-gradient-to-r from-[#FE9001]/80 to-white/80 bg-clip-text text-transparent">
                  Smart Ideas • Smart Solutions • Sustainable Future
                </p>
              </div>

              {/* Policy Links */}
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:underline">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:underline">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional floating accent elements */}
      <div className="absolute bottom-20 left-10 w-6 h-6 bg-[#FE9001]/30 rounded-full animate-ping"></div>
      <div className="absolute top-20 right-20 w-4 h-4 bg-white/40 rounded-full animate-pulse delay-75"></div>
      <div className="absolute top-40 left-20 w-3 h-3 bg-[#FE9001]/20 rounded-full animate-pulse delay-150"></div>
    </footer>
  );
};

export default Footer;