
import React, { useState, useRef, useEffect } from 'react';
import { sendMessage } from './services/geminiService';
import { Message, AppState } from './types';
import { ApiKeyModal } from './components/ApiKeyModal';
import { ConceptCard } from './components/ConceptCard';
import { Moon, Sun, Brain, Heart, ArrowRightLeft, Send, Sparkles, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Welcome to the realm of Transcendent Dreaming. Here, clarity arises not from control, but from letting go. I am here to guide you gently through the landscapes of your inner world, where every nightmare is a gift and every figure a part of yourself. How may I support your journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !apiKey) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setState(AppState.LOADING);

    try {
      const responseText = await sendMessage(input, apiKey);
      const botMsg: Message = { role: 'model', text: responseText };
      setMessages(prev => [...prev, botMsg]);
      setState(AppState.CHATTING);
    } catch (error) {
      console.error(error);
      const errorMsg: Message = { role: 'model', text: "The connection to the dream world was interrupted. Please try again." };
      setMessages(prev => [...prev, errorMsg]);
      setState(AppState.ERROR);
    }
  };

  const handleConceptClick = (prompt: string) => {
    setInput(prompt);
    // Optional: auto-send
    // handleSend();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden font-sans text-slate-200">
      <ApiKeyModal onApiKeySet={setApiKey} />

      {/* Header */}
      <header className="flex-none bg-mystic-900 border-b border-slate-800 p-4 shadow-md z-10">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-dawn-500/10 rounded-full">
              <Sun className="w-6 h-6 text-dawn-500" />
            </div>
            <div>
              <h1 className="font-serif text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-dawn-100 to-dawn-300">
                Transcendental Dreaming
              </h1>
              <p className="text-xs text-slate-500 hidden md:block">Based on the work of Bartosz Werner</p>
            </div>
          </div>
          <a href="https://www.transzendenter-traum.de" target="_blank" rel="noreferrer" className="text-xs text-slate-400 hover:text-dawn-300 flex items-center gap-1 transition-colors">
            <BookOpen className="w-4 h-4" />
            <span>The Book</span>
          </a>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 flex flex-col md:flex-row max-w-7xl mx-auto w-full overflow-hidden">
        
        {/* Sidebar / Concepts (Hidden on mobile initially, visible on desktop) */}
        <aside className="hidden md:flex flex-col w-80 bg-mystic-900/50 border-r border-slate-800 p-4 overflow-y-auto scrollbar-hide">
          <h2 className="font-serif text-dawn-300 mb-4 px-2 text-sm uppercase tracking-widest opacity-80">Core Concepts</h2>
          <div className="space-y-3">
            <ConceptCard 
              title="Surrender" 
              icon={<Heart className="w-5 h-5" />}
              description="Do not control. Hug the monster. Love transforms fear."
              onClick={() => handleConceptClick("How do I practice surrender in a nightmare?")}
            />
            <ConceptCard 
              title="Initiatory Death" 
              icon={<Moon className="w-5 h-5" />}
              description="Letting the ego die to wake up in a higher reality."
              onClick={() => handleConceptClick("What is Initiatory Death and is it dangerous?")}
            />
            <ConceptCard 
              title="The Pendulum" 
              icon={<ArrowRightLeft className="w-5 h-5" />}
              description="Synchronize your hemispheres to enter the deep state."
              onClick={() => handleConceptClick("Teach me the Pendulum in the Head technique.")}
            />
            <ConceptCard 
              title="Active Imagination" 
              icon={<Brain className="w-5 h-5" />}
              description="Rewrite your nightmares while awake."
              onClick={() => handleConceptClick("Guide me through Active Imagination.")}
            />
          </div>
          
          <div className="mt-auto pt-8 px-4 pb-4">
            <div className="text-xs text-slate-500 text-center italic">
              "Love is the only force that transforms."
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <section className="flex-1 flex flex-col relative bg-mystic-900/30">
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide space-y-6">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl shadow-xl ${
                    msg.role === 'user' 
                      ? 'bg-slate-700 text-slate-100 rounded-tr-none' 
                      : 'bg-gradient-to-br from-mystic-800 to-mystic-900 border border-slate-700/50 text-slate-200 rounded-tl-none'
                  }`}
                >
                  {msg.role === 'model' && (
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-700/50">
                      <Sparkles className="w-4 h-4 text-dawn-500" />
                      <span className="text-xs font-serif text-dawn-300 uppercase tracking-wide">The Guide</span>
                    </div>
                  )}
                  <div className="prose prose-invert prose-sm md:prose-base leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </div>
                </div>
              </div>
            ))}
            
            {state === AppState.LOADING && (
              <div className="flex justify-start w-full">
                <div className="bg-mystic-800 p-4 rounded-2xl rounded-tl-none border border-slate-700/50 flex items-center gap-3">
                  <div className="w-2 h-2 bg-dawn-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-dawn-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-dawn-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 md:p-6 bg-mystic-900 border-t border-slate-800">
            <div className="max-w-3xl mx-auto relative flex items-center">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about your dreams, nightmares, or the Pendulum..."
                className="w-full bg-slate-800/50 text-slate-100 border border-slate-700 rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:border-dawn-500/50 focus:ring-1 focus:ring-dawn-500/50 resize-none h-14 md:h-16 scrollbar-hide"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || state === AppState.LOADING}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-dawn-600 hover:bg-dawn-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="text-center mt-2">
               <p className="text-[10px] text-slate-500">
                 AI can make mistakes. Please consult the original book for definitive guidance.
               </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
