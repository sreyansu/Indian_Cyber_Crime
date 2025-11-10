import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Send, ArrowLeft, Circle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function ChatPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to Cyber Crime Helpline 1930. I am your AI assistant. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(inputValue.toLowerCase());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userInput: string): string => {
    if (userInput.includes('scam') || userInput.includes('fraud') || userInput.includes('upi')) {
      return 'I understand you may be a victim of financial fraud. Please call 1930 immediately and report this incident at https://cybercrime.gov.in. NEVER share OTP, passwords, or bank details with anyone. Time is critical in such cases.';
    }
    if (userInput.includes('phishing') || userInput.includes('email') || userInput.includes('link')) {
      return 'Phishing attacks are serious. Do NOT click on suspicious links or provide personal information. Report this immediately by calling 1930. You can also file a complaint at https://cybercrime.gov.in with screenshots and details.';
    }
    if (userInput.includes('harassment') || userInput.includes('bully') || userInput.includes('social media')) {
      return 'Social media harassment is a punishable offense. Please preserve all evidence (screenshots, messages, profiles). Call 1930 to speak with our officers. You can file a detailed complaint at https://cybercrime.gov.in. Your safety is our priority.';
    }
    if (userInput.includes('help') || userInput.includes('what can you do')) {
      return 'I can guide you through reporting cyber crimes including financial fraud, phishing, social media harassment, identity theft, and more. For immediate assistance, call 1930 (available 24x7) or visit https://cybercrime.gov.in to file a complaint.';
    }
    if (userInput.includes('hello') || userInput.includes('hi')) {
      return 'Hello! I am here to assist you with cyber crime related queries. Please describe your concern, and I will guide you on the next steps.';
    }
    return 'Thank you for reaching out. For specific guidance, please call our 24x7 helpline at 1930 or file a detailed complaint at https://cybercrime.gov.in. Our team will assist you promptly.';
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2140] via-[#112A4A] to-[#0A2140] flex flex-col">
      <header className="bg-[#0A2140] border-b border-[#D4AF37]/30 py-4 px-4 sm:px-6 shadow-lg">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="text-[#A3B5C9] hover:text-[#D4AF37] transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back to Home</span>
          </button>

          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[#D4AF37]" />
            <div>
              <h1 className="text-white font-bold text-sm sm:text-base tracking-wider">
                AI CYBER SAFETY ASSISTANT
              </h1>
              <div className="flex items-center gap-2">
                <Circle className="w-2 h-2 fill-[#4AA3DF] text-[#4AA3DF] animate-pulse" />
                <span className="text-[#4AA3DF] text-xs">Online</span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[#D4AF37] font-bold text-xl">1930</p>
            <p className="text-[#A3B5C9] text-xs">Helpline</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <div className="max-w-5xl mx-auto h-full flex flex-col">
          <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-[#D4AF37] text-[#0A2140]'
                        : 'bg-[#112A4A] text-white border border-[#A3B5C9]/20'
                    }`}
                  >
                    <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                      {message.text}
                    </p>
                    <p
                      className={`text-xs mt-2 ${
                        message.sender === 'user' ? 'text-[#0A2140]/70' : 'text-[#A3B5C9]'
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-[#112A4A] border border-[#A3B5C9]/20 rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                        className="w-2 h-2 bg-[#D4AF37] rounded-full"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                        className="w-2 h-2 bg-[#D4AF37] rounded-full"
                      />
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                        className="w-2 h-2 bg-[#D4AF37] rounded-full"
                      />
                    </div>
                    <span className="text-[#A3B5C9] text-sm">Typing...</span>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-[#D4AF37]/30 bg-[#0A2140] p-4">
            <div className="max-w-5xl mx-auto flex items-center gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 bg-[#112A4A] border border-[#A3B5C9]/30 rounded-lg px-4 py-3 text-white placeholder-[#A3B5C9] focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                className="bg-[#D4AF37] hover:bg-[#4AA3DF] text-[#0A2140] p-3 rounded-lg transition-colors shadow-lg"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
