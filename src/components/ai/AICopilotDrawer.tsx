import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, User as UserIcon, Loader2, ArrowRight } from 'lucide-react';
import { Invoice } from '../../types';
import { FatooraLogo } from '../common/FatooraLogo';

interface AICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  invoices: Invoice[];
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({
  isOpen,
  onClose,
  invoices
}) => {
  if (!isOpen) return null;

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: 'Hello! I am FatooraAI Financial Copilot powered by Gemini 3.6. I can audit pending invoices, calculate Egyptian ETA 14% VAT credits (مصلحة الضرائب المصرية), predict budget variances, or search vendor contracts. How may I assist you today?',
      time: 'Just now',
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sampleChips = [
    'Urgent invoices requiring review?',
    'Summarize Q3 ETA input 14% VAT credit',
    'Detect duplicate receipt risks',
    'Predict next month IT cost center spending in EGP',
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, text: textToSend, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: textToSend,
          invoiceContext: invoices.map(i => ({
            number: i.invoiceNumber,
            supplier: i.supplierName,
            total: i.totalAmount,
            vat: i.vatAmount,
            status: i.status,
            accuracy: i.ocrAccuracy,
          })),
        }),
      });

      const data = await response.json();
      if (data.success && data.answer) {
        setMessages(prev => [
          ...prev,
          { sender: 'ai', text: data.answer, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        { sender: 'ai', text: 'Apologies, I encountered an issue reaching the FatooraAI backend server. Please try again.', time: 'Just now' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[420px] bg-white border-l border-[#EFE6DD] shadow-2xl z-50 flex flex-col justify-between font-sans animate-slide-left">
      
      {/* Drawer Header */}
      <div className="p-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FatooraLogo size="sm" showText={false} />
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              Fatoora Copilot
              <span className="text-[9px] bg-[#D4AF37]/20 text-[#D4AF37] font-bold px-2 py-0.2 rounded-full border border-[#D4AF37]/40">
                GEMINI 3.6 AI
              </span>
            </h3>
            <p className="text-[10px] text-gray-300">Autonomous Financial & ETA Assistant (مصلحة الضرائب)</p>
          </div>
        </div>

        <button onClick={onClose} className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10">
          <X size={18} />
        </button>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#FFF9F3]">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-[#FF6B00] text-white flex items-center justify-center shrink-0 shadow-xs text-xs">
                <Bot size={15} />
              </div>
            )}

            <div className={`max-w-[85%] p-3 rounded-[14px] text-xs leading-relaxed ${
              m.sender === 'user'
                ? 'bg-[#FF6B00] text-white shadow-xs'
                : 'bg-white border border-[#EFE6DD] text-gray-800 shadow-xs'
            }`}>
              <p className="whitespace-pre-wrap">{m.text}</p>
              <span className={`block text-[9px] mt-1 text-right ${m.sender === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                {m.time}
              </span>
            </div>

            {m.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-gray-800 text-white flex items-center justify-center shrink-0 text-xs">
                <UserIcon size={14} />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-white border border-[#EFE6DD] p-3 rounded-[14px] w-fit">
            <Loader2 size={16} className="text-[#FF6B00] animate-spin" />
            <span>FatooraAI is analyzing company ledger...</span>
          </div>
        )}
      </div>

      {/* Prompt Suggestions & Input Bar */}
      <div className="p-4 bg-white border-t border-[#EFE6DD] space-y-3">
        {/* Sample Chips */}
        <div className="flex flex-wrap gap-1.5">
          {sampleChips.map((chip, i) => (
            <button
              key={i}
              onClick={() => handleSend(chip)}
              className="px-2.5 py-1 bg-[#FFF9F3] hover:bg-[#FF6B00]/10 border border-[#EFE6DD] text-[10px] font-semibold text-gray-700 hover:text-[#FF6B00] rounded-full transition-colors text-left truncate max-w-full"
            >
              ⚡ {chip}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <div className="relative">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI about invoices, tax, or forecast..."
            className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] pl-3 pr-10 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00] focus:bg-white transition-all"
          />
          <button
            onClick={() => handleSend()}
            disabled={!inputQuery.trim() || loading}
            className="absolute right-2 top-2 p-1.5 bg-[#FF6B00] hover:bg-[#E56000] text-white rounded-[8px] disabled:opacity-50 transition-colors"
          >
            <Send size={14} />
          </button>
        </div>
      </div>

    </div>
  );
};
