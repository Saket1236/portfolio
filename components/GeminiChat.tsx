import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { chatWithAssistant } from '../services/gemini';

interface Message {
  role: 'user' | 'model';
  message: string;
}

const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', message: "Welcome to the Digital Twin of Saket Kulthe. I'm here to provide insights into his projects and technical capabilities. How can I assist you today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', message: userMsg }]);
    setIsLoading(true);

    try {
      const response = await chatWithAssistant(userMsg, messages);
      setMessages(prev => [...prev, { role: 'model', message: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', message: "Connection disrupted. Please retry." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen ? (
        <div className="w-[380px] md:w-[420px] h-[550px] glass-card rounded-[32px] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300 border-white/20">
          <div className="bg-gradient-to-r from-neonBlue/80 to-neonPurple/80 backdrop-blur-3xl p-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-xl">
                 <Bot size={22} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-black text-sm uppercase tracking-widest">Core Intelligence</h3>
                <div className="flex items-center gap-1.5">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                   <span className="text-[9px] font-mono text-white/60">SYSTEM ONLINE</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white glass-card p-2 rounded-full transition-all">
              <X size={18} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                  m.role === 'user' 
                  ? 'bg-neonBlue/10 text-blue-100 rounded-br-none border border-neonBlue/20 ml-8' 
                  : 'bg-white/[0.04] text-gray-300 rounded-bl-none border border-white/10 mr-8'
                }`}>
                  {m.message}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/[0.04] p-4 rounded-2xl rounded-bl-none border border-white/10">
                  <Loader2 size={16} className="animate-spin text-neonPurple" />
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-3xl">
            <div className="flex gap-3">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Query digital twin..."
                className="flex-grow bg-white/[0.03] border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-neonBlue transition-all font-mono"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-white text-dark font-black p-3 rounded-2xl hover:bg-neonBlue hover:text-white transition-all duration-300 disabled:opacity-50 shadow-lg"
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-[9px] text-center text-gray-600 mt-4 font-mono uppercase tracking-[0.2em]">Powered by Gemini 2.0</p>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-gradient-to-br from-neonBlue to-neonPurple rounded-[24px] flex items-center justify-center shadow-2xl hover:scale-110 hover:rotate-6 transition-all duration-500 relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <Sparkles size={28} className="text-white drop-shadow-[0_0_8px_#fff]" />
        </button>
      )}
    </div>
  );
};

export default GeminiChat;