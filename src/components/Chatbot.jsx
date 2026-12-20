import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: `Hello! I'm CRAT's assistant. I can help you with our services, training, CRAT Shop, and contact info.

**What can I help you with today?**

- 🏢 Services (software, apps, networking)
- 🧾 Digital services assistance (e.g. Irembo)
- 🛍️ CRAT Shop stationery
- 👨‍🎓 Training and internship programs
- 📞 Contact information

Just type your question below!`
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Knowledge base for CRAT
  const knowledgeBase = {
    greeting: [
      "Hello! Welcome to CRAT. How can I assist you today?",
      "Hi there! I'm here to help you learn about CRAT's innovative solutions.",
      "Greetings! What would you like to know about our services?"
    ],

    services: {
      keywords: ['services', 'what do you do', 'offer', 'solutions', 'provide'],
      response: `**CRAT Services Overview:**

🏢 **ICT & Innovation Solutions:**
- Custom software development
- Electronic device repair
- Graphics & branding
- Security & facility solutions

🌱 **Digital Agriculture Tools:**
- Soil test kits
- Digital soil pH & moisture meters
- Hydroponic solutions
- Greenhouse solutions

👨‍🎓 **Training & Internship Programs:**
- IoT & Machine Learning training
- Digital Agri Skills development
- Technical internship opportunities

Would you like more details about any specific service?`
    },

    training: {
      keywords: ['training', 'internship', 'learn', 'courses', 'education'],
      response: `**Training & Internship Programs:**

🎓 **IoT & Machine Learning Training:**
Hands-on training focused on real-world problem solving using Internet of Things (IoT) and Machine Learning applications.

🌾 **Digital Agri Skills:**
Innovative training programs equipping youth and farmers with practical skills in modern digital agriculture tools.

💼 **Technical Internship:**
Hands-on technical internships providing practical experience in various technologies for students and young professionals.

**Benefits:**
- Practical, hands-on learning
- Real-world application
- Career development opportunities
- Industry-relevant skills

Interested in enrolling? Contact us for more information!`
    },

    agriculture: {
      keywords: ['agriculture', 'farming', 'soil', 'hydroponic', 'greenhouse', 'agri'],
      response: `**Digital Agriculture Innovation Tools:**

🧪 **Soil Test Kit:**
CRAT's Soil Test Kit enables farmers, schools, and agronomists to quickly and accurately assess soil health.

📊 **Digital Soil pH & Moisture Meter:**
Real-time soil data optimization for water and fertilizer usage with our smart digital meter.

💧 **CRAT Hydroponic Solutions:**
Modern, soilless farming systems designed for high efficiency and urban agriculture.

🏭 **CRAT Greenhouse Solutions:**
End-to-end greenhouse solutions with professional installation and IoT integration.

**Impact:**
- Increased crop yields
- Resource optimization
- Sustainable farming practices
- Urban agriculture solutions`
    },

    contact: {
      keywords: ['contact', 'phone', 'email', 'address', 'location', 'reach'],
      response: `**Contact CR.Arcent Technology:**

📍 **Location:** Rubavu, Rwanda
📧 **Email:** jsongclaude21@gmail.com
📱 **Phone:** +250 785 599 926
💬 **WhatsApp:** +250 785 599 926

**Business Hours:**
- Monday - Friday: 8:00 AM - 6:00 PM
- Saturday: 9:00 AM - 4:00 PM
- Sunday: Closed

Use the contact form on this page or WhatsApp us — we reply during business hours.`
    },

    about: {
      keywords: ['about', 'company', 'crat', 'who are you', 'mission', 'vision'],
      response: `**About CRAT:**

🏢 **CR.ARICENT Technology (CRAT)** is an innovative IT company built on the philosophy of "Smart Ideas, Smart Solutions."

**Our Mission:**
Empowering communities with technology-driven innovation and practical skills to create opportunities and jobs for youth through cutting-edge solutions and sustainable development.

**Our Vision:**
To become Rwanda's leading IT company for creative, innovative, and impactful technological solutions that shape the future and drive digital transformation across Africa.

**Key Achievements:**
- ✅ 50+ Projects Completed
- ✅ 100+ Individuals Trained
- ✅ 5+ Years Experience
- ✅ 10+ Team Members

**Core Values:**
💡 Innovation | 🤝 Collaboration | 🌱 Sustainability | 🎯 Excellence`
    }
  };

  const findBestResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Check for greetings
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return knowledgeBase.greeting[Math.floor(Math.random() * knowledgeBase.greeting.length)];
    }

    // Check each knowledge base category
    for (const [category, data] of Object.entries(knowledgeBase)) {
      if (category === 'greeting') continue;

      const hasKeyword = data.keywords.some(keyword => message.includes(keyword));
      if (hasKeyword) {
        return data.response;
      }
    }

    // Default response
    return `I'm here to help you learn about CRAT's services! Here are some topics I can assist with:

🏢 **Services:** Software development, device repair, graphics & branding
🌱 **Agriculture:** Digital farming tools, soil testing, hydroponics
👨‍🎓 **Training:** IoT/ML courses, agri skills, internships
📞 **Contact:** How to reach us
ℹ️ **About:** Company information and values

What would you like to know more about?`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: findBestResponse(inputMessage)
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot toggle — editorial pill, no bouncing */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
          className={`flex h-14 items-center gap-2.5 rounded-full px-5 text-sm font-bold text-white shadow-xl shadow-[#102A6B]/25 transition-all duration-300 hover:-translate-y-0.5 ${
            isOpen
              ? 'bg-[#0b1e4f] hover:bg-[#102A6B]'
              : 'bg-[#FF6500] hover:bg-[#d65400] shadow-[#FF6500]/30'
          }`}
        >
          {isOpen ? (
            <>
              <X size={19} /> Close
            </>
          ) : (
            <>
              <MessageCircle size={19} /> Chat with CRAT
            </>
          )}
        </button>
      </div>

      {/* Chatbot window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-40 flex h-[500px] w-[calc(100vw-2rem)] max-w-96 flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-2xl shadow-[#102A6B]/20">
          {/* Header */}
          <div className="relative overflow-hidden bg-[#102A6B] px-5 py-4 text-white">
            <div
              className="pointer-events-none absolute -right-10 -top-14 h-36 w-36 rounded-full border-[20px] border-[#FF6500]/20"
              aria-hidden="true"
            />
            <div className="relative z-10 flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#FF6500]">
                <Bot size={20} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold tracking-[-0.01em]">
                  CRAT Assistant
                </h3>
                <p className="text-xs text-slate-300">
                  Ask me anything about CRAT!
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/60 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-[1.25rem] px-4 py-3 text-sm leading-6 ${
                    message.type === 'user'
                      ? 'rounded-br-md bg-[#102A6B] text-white'
                      : 'rounded-bl-md border border-slate-200/80 bg-white text-slate-700 shadow-sm'
                  }`}
                >
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      strong: ({ children }) => (
                        <strong className={message.type === 'user' ? 'font-bold text-white' : 'font-bold text-[#102A6B]'}>
                          {children}
                        </strong>
                      ),
                      ul: ({ children }) => (
                        <ul className="mb-2 list-inside list-disc space-y-1 last:mb-0">{children}</ul>
                      ),
                      li: ({ children }) => <li className="text-[13px]">{children}</li>,
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-[1.25rem] rounded-bl-md border border-slate-200/80 bg-white px-4 py-3 shadow-sm">
                  <div className="flex space-x-1.5">
                    <div className="h-2 w-2 animate-bounce rounded-full bg-[#FF6500]/70" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-[#FF6500]/70 [animation-delay:75ms]" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-[#FF6500]/70 [animation-delay:150ms]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-slate-100 bg-white p-4">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me about CRAT..."
                aria-label="Chat message"
                className="flex-1 rounded-full border border-slate-200 bg-slate-50/60 px-4 py-2.5 text-sm outline-none transition focus:border-[#FF6500] focus:bg-white focus:ring-4 focus:ring-[#FF6500]/10"
                disabled={isTyping}
              />
              <button
                type="button"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                aria-label="Send message"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FF6500] text-white shadow-lg shadow-[#FF6500]/30 transition hover:bg-[#d65400] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
