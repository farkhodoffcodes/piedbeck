import React, { useState, useRef, useEffect } from 'react';
import { generateChatResponse } from '../services/geminiService';
import { audioService } from '../services/audioService';
import { X, Send } from 'lucide-react';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
      { role: 'ai', text: "Hey there! I'm Pie. Need a killer presentation? Ask me anything!" }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    audioService.playClickSound();

    const aiResponse = await generateChatResponse(userMsg);
    
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
    audioService.playSuccessSound();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden border-4 border-black shadow-[10px_10px_0px_0px_#ff6b4a]">
        
        {/* Header */}
        <div className="bg-brand-bg p-4 flex justify-between items-center">
          <h3 className="text-brand-yellow font-chunky text-xl">CHAT WITH PIE</h3>
          <button onClick={onClose} className="text-white hover:text-brand-orange">
            <X size={24} />
          </button>
        </div>

        {/* Chat Body */}
        <div className="h-80 overflow-y-auto p-4 bg-gray-100 space-y-3">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-2xl text-sm font-bold ${
                msg.role === 'user' 
                  ? 'bg-brand-orange text-white rounded-br-none' 
                  : 'bg-white text-black border-2 border-black rounded-bl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-500 p-3 rounded-2xl rounded-bl-none text-xs font-mono animate-pulse">
                   Pie is thinking...
                </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t-2 border-gray-200 flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about pricing..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-black font-medium focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-brand-bg text-white p-2 rounded-full hover:bg-brand-orange transition-colors disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatModal;