import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Plant Genius AI Active. I'm your global care database. Ask me anything about species care, humidity protocols, or substrate science.", timestamp: Date.now() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: inputValue, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    try {
      const history = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await sendMessageToGemini(history, userMsg.text);
      
      const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
    } finally {
      setIsThinking(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-[#1a1a1a] border border-[#333] shadow-2xl w-[85vw] sm:w-[320px] h-[480px] mb-4 flex flex-col overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-[#121212] p-4 border-b border-[#333] flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-[#FF5722] rounded-full animate-pulse shadow-[0_0_8px_#FF5722]"></div>
                </div>
                <span className="font-display text-white tracking-widest text-[10px]">PLANT GENIUS AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-[#555] hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-[#121212] custom-scrollbar" ref={scrollRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[90%] p-4 text-[13px] leading-relaxed shadow-sm ${
                    msg.role === 'user' 
                      ? 'bg-[#FF5722] text-[#121212] font-bold' 
                      : 'bg-[#1a1a1a] border border-[#333] text-[#A8A29E]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isThinking && (
               <div className="flex justify-start">
                 <div className="bg-[#1a1a1a] border border-[#333] p-3 flex gap-1 items-center">
                   <div className="w-1 h-1 bg-[#FF5722] rounded-full animate-bounce"></div>
                   <div className="w-1 h-1 bg-[#FF5722] rounded-full animate-bounce delay-75"></div>
                   <div className="w-1 h-1 bg-[#FF5722] rounded-full animate-bounce delay-150"></div>
                 </div>
               </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-[#1a1a1a] border-t border-[#333]">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Care instructions for..." 
                className="flex-1 bg-[#121212] border border-[#333] focus:border-[#FF5722] px-3 py-2 text-[12px] outline-none text-white placeholder-[#444]"
              />
              <button 
                onClick={handleSend}
                disabled={!inputValue.trim() || isThinking}
                className="bg-[#FF5722] text-[#121212] p-2 hover:bg-[#ff7043] transition-colors disabled:opacity-50"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#1a1a1a] border-2 border-[#FF5722] text-white w-14 h-14 flex items-center justify-center rounded-none shadow-[0_0_15px_rgba(255,87,34,0.3)] hover:scale-105 transition-all z-50 group"
      >
        <div className="flex flex-col items-center group-hover:scale-110 transition-transform">
           <div className="text-[8px] font-bold tracking-tighter mb-0.5">GENIUS</div>
           <div className="flex gap-1">
             <div className="w-1.5 h-1.5 bg-[#FF5722] rounded-full shadow-[0_0_5px_#FF5722]"></div>
             <div className="w-1.5 h-1.5 bg-[#FF5722] rounded-full shadow-[0_0_5px_#FF5722]"></div>
           </div>
        </div>
      </button>
    </div>
  );
};

export default Assistant;