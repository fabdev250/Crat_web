import React from 'react';
import Card from './Card';
import TeamCard from './TeamCard';
import { useState } from 'react';

const Section = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project) => {
    setSelectedImage(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  // Gallery Data
  const galleryData = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "IoT Smart Agriculture",
      category: "Agriculture Tech",
      description: "Smart farming solutions with IoT sensors and automation",
      icon: "🌾"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Software Development",
      category: "Web Applications",
      description: "Custom software solutions for businesses and institutions",
      icon: "💻"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Branding & Design",
      category: "Graphics Design",
      description: "Creative visual identities and marketing materials",
      icon: "🎨"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1581094794329-cd6d1d3d7e56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Device Repair Lab",
      category: "Technical Services",
      description: "Professional electronic device maintenance and repair",
      icon: "🔧"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Data Analytics",
      category: "Machine Learning",
      description: "Advanced data analysis and visualization solutions",
      icon: "📊"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1558618666-fcd25856cd25?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Security Systems",
      category: "Facility Solutions",
      description: "CCTV and network security installations",
      icon: "🔒"
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1596120236173-3cde47668e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Hydroponic Farming",
      category: "Urban Agriculture",
      description: "Modern soilless farming systems implementation",
      icon: "💧"
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Training Sessions",
      category: "Education",
      description: "Hands-on technical training and workshops",
      icon: "👨‍🏫"
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      title: "Team Collaboration",
      category: "Projects",
      description: "Our team working on innovative solutions",
      icon: "🤝"
    }
  ];

  // Training Data with Photos
  const trainingData = [
    {
      title: "IoT & Machine Learning",
      description: "CRAT provides hands-on training focused on real-world problem solving using Internet of Things (IoT) and Machine Learning (ML) applications.",
      photo: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      icon: "🔬"
    },
    {
      title: "Digital Agri Skills",
      description: "CRAT provides innovative training programs that equip youth and farmers with practical skills in modern digital agriculture tools.",
      photo: "https://www.nepad.org/sites/default/files/styles/521_800/public/2022-07/iStock-1305068251_0.jpg?itok=blXfantP",
      icon: "🌱"
    },
    {
      title: "Technical Internship",
      description: "CRAT offers hands-on technical internships that equip students and young professionals with practical experience in various technologies.",
      photo: "https://www.hrkatha.com/wp-content/uploads/2020/08/agile-teams-skillsoft-article.png",
      icon: "💼"
    }
  ];

  // Digital Agriculture Tools Data with Photos
  const agriToolsData = [
    {
      title: "Soil Test Kit",
      description: "CRAT's Soil Test Kit enables farmers, schools, and agronomists to quickly and accurately assess soil health.",
      photo: "https://getbusygardening.com/wp-content/uploads/2017/06/garden-soil-testing.jpg",
      icon: "🧪"
    },
    {
      title: "Digital Soil pH & Moisture Meter",
      description: "Harness real-time soil data to optimize water and fertilizer usage with our smart digital meter.",
      photo: "https://images-na.ssl-images-amazon.com/images/I/51ex+grDg5L._SL500_._AC_SL500_.jpg",
      icon: "📊"
    },
    {
      title: "CRAT Hydroponic Solutions",
      description: "Modern, soilless farming systems designed for high efficiency and urban agriculture.",
      photo: "https://sierranaturalscience.com/wp-content/uploads/2020/08/hydroponics-plants.jpg",
      icon: "💧"
    },
    {
      title: "CRAT Greenhouse Solutions",
      description: "End-to-end greenhouse solutions with professional installation and IoT integration.",
      photo: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      icon: "🏭"
    }
  ];

  // ICT Solutions Data with Photos
  const solutionsData = [
    {
      title: "Software Development",
      description: "Custom software development solutions for businesses and institutions using modern technologies.",
      photo: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      icon: "💻"
    },
    {
      title: "Electronic Device Repair",
      description: "Professional electronic device repair services for schools, businesses, and individuals.",
      photo: "https://images.unsplash.com/photo-1581094794329-cd6d1d3d7e56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      icon: "🔧"
    },
    {
      title: "Graphics & Branding",
      description: "Innovative graphic design, branding, and marketing visuals tailored for companies.",
      photo: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      icon: "🎨"
    },
    {
      title: "Security & Facility Solutions",
      description: "Professional installation of CCTV systems, structured cabling, and security solutions.",
      photo: "https://images.unsplash.com/photo-1558618666-fcd25856cd25?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      icon: "🔒"
    }
  ];

  // Team Data with Photos
  const teamData = [
    {
      name: "Jean Claude Tuyizere",
      role: "Managing Director & Lead Innovator",
      description: "Oversees CRAT strategy, operations, and partnerships; ensures vision alignment and business growth.",
      avatar: "👨‍💼",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "KUBWUMUKIZA Seth",
      role: "Technical Director / CTO",
      description: "Leads software development, IoT, and smart agriculture projects; manages technical teams.",
      avatar: "👨‍💻",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "ETIENNE",
      role: "Operations & Field Services Manager",
      description: "Coordinates installations, maintenance, and field operations for various systems.",
      avatar: "👨‍🔧",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Bertin",
      role: "Training & Capacity Building Manager",
      description: "Designs and manages training programs; ensures quality and impactful learning outcomes.",
      avatar: "👨‍🏫",
      photo: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "OLIVIER NDIHOKUBWAYO",
      role: "Marketing & Communications Manager",
      description: "Handles branding, graphic design, digital marketing, and client engagement.",
      avatar: "👨‍💼",
      photo: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "NDACYAYISENGA Rosine",
      role: "Finance & Administration Manager",
      description: "Manages budgeting, accounts, procurement, and administrative operations.",
      avatar: "👩‍💼",
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Fabrice",
      role: "IT Support",
      description: "Provides technical support for software, hardware, networks, and IoT devices.",
      avatar: "👨‍🔧",
      photo: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "IoT & Software Engineer",
      role: "Electronics and Full-Stack Development Specialist",
      description: "Specializes in electronics and full-stack development for innovative solutions.",
      avatar: "👨‍💻",
      photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "AgriTech Specialist",
      role: "Digital Agriculture & Hydroponic Systems Expert",
      description: "Expert in digital agriculture and hydroponic systems implementation.",
      avatar: "👨‍🌾",
      photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <>
      {/* Training & Internship Section */}
      <section id="training" className="py-20 bg-[#FEFEFE]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-[#FE9001] to-[#14328E] bg-clip-text text-transparent">
              Training & Internship
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainingData.map((item, index) => (
              <Card
                key={index}
                title={item.title}
                description={item.description}
                photo={item.photo}
                icon={item.icon}
                delay={index * 100}
                variant="training"
                hasPhoto={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Digital Agriculture Section */}
      <section id="agri" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-[#FE9001] to-[#14328E] bg-clip-text text-transparent">
              Digital Agriculture Innovation Tools
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {agriToolsData.map((item, index) => (
              <Card
                key={index}
                title={item.title}
                description={item.description}
                photo={item.photo}
                icon={item.icon}
                delay={index * 100}
                variant="agri"
                hasPhoto={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ICT Solutions Section */}
      <section id="solutions" className="py-20 bg-[#FEFEFE]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-[#FE9001] to-[#14328E] bg-clip-text text-transparent">
              ICT & Innovation Solutions
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutionsData.map((item, index) => (
              <Card
                key={index}
                title={item.title}
                description={item.description}
                photo={item.photo}
                icon={item.icon}
                delay={index * 100}
                variant="solutions"
                hasPhoto={true}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-20 lg:py-28 bg-gradient-to-br from-yellow-50 via-[#FEFEFE] to-green-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* Animated Orbs */}
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#FE9001]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#14328E]/10 rounded-full blur-3xl animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-300/5 rounded-full blur-3xl animate-pulse delay-150"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#e5e7eb_1px,transparent_1px),linear-gradient(90deg,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#FE9001] to-[#14328E]"></div>
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Who We Are</span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#14328E] to-[#FE9001]"></div>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FE9001] via-red-300 to-[#14328E] bg-clip-text text-transparent">
                About CRAT
              </span>
            </h2>
            
            <div className="w-24 h-1 bg-gradient-to-r from-[#FE9001] to-[#14328E] mx-auto rounded-full"></div>
          </div>

          {/* Main Content */}
          <div className="max-w-6xl mx-auto">
            {/* Hero Description */}
            <div className="bg-[#FEFEFE]/80 backdrop-blur-lg rounded-3xl p-8 lg:p-12 shadow-2xl border border-[#FEFEFE]/50 mb-16 transform hover:scale-[1.02] transition-all duration-500">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-[#FE9001] to-[#14328E] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">C</span>
                </div>
                <p className="text-lg lg:text-xl text-gray-700 leading-relaxed lg:leading-loose">
                  <span className="font-semibold bg-gradient-to-r from-[#FE9001] to-[#14328E] bg-clip-text text-transparent">
                    CR.ARICENT Technology (CRAT)
                  </span>{' '}
                  is an innovative IT company built on the philosophy of{" "}
                  <span className="font-semibold text-gray-800">"Smart Ideas, Smart Solutions."</span> We create, 
                  innovate, and apply technology to solve real problems, empower communities, and generate 
                  sustainable job opportunities.
                </p>
              </div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8 pt-8 border-t border-gray-200/50">
                {[
                  { number: "50+", label: "Projects Completed" },
                  { number: "100+", label: "Trained Individuals" },
                  { number: "5+", label: "Years Experience" },
                  { number: "10+", label: "Team Members" }
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#FE9001] to-[#14328E] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-xs lg:text-sm text-gray-600 mt-1 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Mission Card */}
              <div className="group relative">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FE9001]/20 to-[#FE9001]/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                
                <div className="relative bg-[#FEFEFE]/90 backdrop-blur-lg rounded-3xl p-8 lg:p-10 shadow-2xl border border-[#FE9001]/50 h-full transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-500">
                  {/* Icon Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#FE9001] to-[#FE9001] rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#FE9001] to-[#FE9001] bg-clip-text text-transparent">
                        Our Mission
                      </h3>
                      <div className="w-12 h-1 bg-gradient-to-r from-[#FE9001] to-[#FE9001] rounded-full mt-2"></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed lg:leading-loose text-lg">
                    Empowering communities with technology-driven innovation and practical skills to create 
                    opportunities and jobs for youth through cutting-edge solutions and sustainable development.
                  </p>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-[#FE9001] rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-[#FE9001] rounded-full animate-pulse delay-75"></div>
                      <div className="w-2 h-2 bg-[#FE9001] rounded-full animate-pulse delay-150"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vision Card */}
              <div className="group relative">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#14328E]/20 to-[#14328E]/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
                
                <div className="relative bg-[#FEFEFE]/90 backdrop-blur-lg rounded-3xl p-8 lg:p-10 shadow-2xl border border-[#14328E]/50 h-full transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-500">
                  {/* Icon Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#14328E] to-[#14328E] rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl">🚀</span>
                    </div>
                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#14328E] to-[#14328E] bg-clip-text text-transparent">
                        Our Vision
                      </h3>
                      <div className="w-12 h-1 bg-gradient-to-r from-[#14328E] to-[#14328E] rounded-full mt-2"></div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed lg:leading-loose text-lg">
                    To become Rwanda's leading IT company for creative, innovative, and impactful technological 
                    solutions that shape the future and drive digital transformation across Africa.
                  </p>
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-[#14328E] rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-[#14328E] rounded-full animate-pulse delay-75"></div>
                      <div className="w-2 h-2 bg-[#14328E] rounded-full animate-pulse delay-150"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-16 lg:mt-20">
              <div className="text-center mb-12">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                  Our Core Values
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-[#FE9001] to-[#14328E] mx-auto rounded-full"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: "💡", title: "Innovation", desc: "Pushing boundaries with creative tech solutions" },
                  { icon: "🤝", title: "Collaboration", desc: "Working together for greater impact" },
                  { icon: "🌱", title: "Sustainability", desc: "Building solutions that last and grow" },
                  { icon: "🎯", title: "Excellence", desc: "Delivering quality in everything we do" }
                ].map((value, index) => (
                  <div key={index} className="group text-center p-6 rounded-2xl bg-[#FEFEFE]/50 backdrop-blur-sm border border-gray-200/50 hover:bg-[#FEFEFE]/80 hover:shadow-lg transition-all duration-300">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#FE9001]/20 to-[#14328E]/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{value.icon}</span>
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">{value.title}</h4>
                    <p className="text-sm text-gray-600">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="relative py-20 lg:py-28 bg-gradient-to-br from-[#FEFEFE] via-gray-50 to-[#FEFEFE] overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-[#FE9001]/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#14328E]/5 rounded-full blur-3xl animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-300/5 rounded-full blur-3xl animate-pulse delay-150"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#FE9001] to-[#14328E]"></div>
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Our Work</span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#14328E] to-[#FE9001]"></div>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#FE9001] via-red-300 to-[#14328E] bg-clip-text text-transparent">
                Project Gallery
              </span>
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explore our innovative projects and solutions that showcase CRAT's commitment to technology and creativity.
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-[#FE9001] to-[#14328E] mx-auto rounded-full mt-6"></div>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {galleryData.map((project) => (
              <div 
                key={project.id}
                className="group relative bg-[#FEFEFE] rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden cursor-pointer"
                onClick={() => openModal(project)}
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  {/* Loading Skeleton */}
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse"></div>
                  
                  {/* Project Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Gradient Overlay - Always visible but enhanced on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent group-hover:from-black/70 group-hover:via-black/20 transition-all duration-500"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-[#FE9001] to-[#14328E] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Icon Overlay */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-[#FEFEFE]/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    <span className="text-xl">{project.icon}</span>
                  </div>
                  
                  {/* Content Overlay - Always visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-200 text-sm mb-4">
                      {project.description}
                    </p>
                    
                    {/* View Photo Button */}
                    <button 
                      className="bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-white/30 border border-white/30 transition-all duration-300 transform group-hover:scale-105"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent triggering the parent click
                        openModal(project);
                      }}
                    >
                      View Photo →
                    </button>
                  </div>
                </div>
                
                {/* Quick Info Bar */}
                <div className="p-4 bg-[#FEFEFE] border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-800">{project.title}</span>
                    <div className="w-2 h-2 bg-gradient-to-r from-[#FE9001] to-[#14328E] rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <button className="group bg-gradient-to-r from-[#FE9001] to-[#14328E] text-gray-900 px-8 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-3">
              <span>View All Projects</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>

          {/* Gallery Stats */}
          <div className="mt-16 lg:mt-20">
            <div className="bg-[#FEFEFE]/80 backdrop-blur-lg rounded-3xl p-8 lg:p-12 shadow-2xl border border-[#FEFEFE]/50">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { number: "50+", label: "Projects Completed", icon: "🚀" },
                  { number: "25+", label: "Happy Clients", icon: "😊" },
                  { number: "15+", label: "Technologies Used", icon: "⚡" },
                  { number: "5+", label: "Years Excellence", icon: "⭐" }
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#FE9001]/20 to-[#14328E]/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{stat.icon}</span>
                    </div>
                    <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#FE9001] to-[#14328E] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 mt-2 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {isModalOpen && selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative max-w-4xl max-h-full bg-[#FEFEFE] rounded-3xl overflow-hidden shadow-2xl">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#FEFEFE]/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-gray-800 hover:bg-[#FEFEFE] transition-all duration-300 shadow-lg hover:scale-110"
            >
              <span className="text-xl">×</span>
            </button>
            
            {/* Modal Content */}
            <div className="relative">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 className="text-xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-gray-200 text-sm">{selectedImage.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="bg-gradient-to-r from-[#FE9001] to-[#14328E] text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {selectedImage.category}
                  </span>
                  <span className="text-2xl">{selectedImage.icon}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Section */}
      <section id="team" className="relative py-20 lg:py-28 bg-gradient-to-br from-red-50 via-[#FEFEFE] to-yellow-50 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          {/* Animated Orbs */}
          <div className="absolute top-10 left-10 w-72 h-72 bg-red-300/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FE9001]/10 rounded-full blur-3xl animate-pulse delay-75"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#14328E]/5 rounded-full blur-3xl animate-pulse delay-150"></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(#e5e7eb_1px,transparent_1px),linear-gradient(90deg,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-0.5 bg-gradient-to-r from-red-300 to-[#FE9001]"></div>
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Meet Our Team</span>
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#FE9001] to-red-300"></div>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-red-300 via-[#FE9001] to-[#14328E] bg-clip-text text-transparent">
                CRAT Team
              </span>
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Meet the passionate innovators and experts driving CRAT's mission forward with creativity and technical excellence.
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-red-300 to-[#FE9001] mx-auto rounded-full mt-6"></div>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 lg:gap-10">
            {teamData.map((member, index) => (
              <TeamCard
                key={index}
                name={member.name}
                role={member.role}
                description={member.description}
                avatar={member.avatar}
                delay={index * 100}
                photo={member.photo}
              />
            ))}
          </div>

          {/* Team Stats */}
          <div className="mt-20 lg:mt-28">
            <div className="bg-[#FEFEFE]/80 backdrop-blur-lg rounded-3xl p-8 lg:p-12 shadow-2xl border border-[#FEFEFE]/50">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { number: "9+", label: "Team Members", icon: "👥" },
                  { number: "5+", label: "Years Experience", icon: "🎯" },
                  { number: "50+", label: "Projects Delivered", icon: "🚀" },
                  { number: "100%", label: "Client Satisfaction", icon: "⭐" }
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-300/20 to-[#FE9001]/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl">{stat.icon}</span>
                    </div>
                    <div className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-red-300 to-[#FE9001] bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 mt-2 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Section;