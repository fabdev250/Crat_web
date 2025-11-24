import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: `Hello! I'm CRAT's AI assistant. I can help you learn about our services, training programs, and digital agriculture solutions.

**What can I help you with today?**

- 🏢 Learn about CRAT's services
- 👨‍🎓 Training and internship programs
- 🌱 Digital agriculture tools
- 💻 Software development solutions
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
      response: `**Contact CRAT:**

📍 **Location:** Rwanda
📧 **Email:** info@crat.rw
📱 **Phone:** +250 XXX XXX XXX
🌐 **Website:** www.crat.rw

**Business Hours:**
- Monday - Friday: 8:00 AM - 6:00 PM
- Saturday: 9:00 AM - 4:00 PM
- Sunday: Closed

We'd love to hear from you! Reach out for consultations, partnerships, or inquiries.`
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

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-blue-500 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center text-white text-xl animate-bounce"
        >
          {isOpen ? '×' : '💬'}
        </button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-40 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FE9001] to-[#14328E] text-white p-4 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                🤖
              </div>
              <div>
                <h3 className="font-bold text-lg">CRAT Assistant</h3>
                <p className="text-sm opacity-90">Ask me anything about CRAT!</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-[#FE9001] to-[#14328E] text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <div className="prose prose-sm max-w-none">
                    <ReactMarkdown
                      components={{
                        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                        strong: ({ children }) => <strong className="font-bold">{children}</strong>,
                        ul: ({ children }) => <ul className="list-disc list-inside mb-2 space-y-1">{children}</ul>,
                        li: ({ children }) => <li className="text-sm">{children}</li>,
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me about CRAT..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#FE9001] focus:border-transparent"
                disabled={isTyping}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="w-10 h-10 bg-gradient-to-r from-[#FE9001] to-[#14328E] rounded-full flex items-center justify-center text-white hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;