import React, { useState, useEffect } from 'react';

interface ApiKeyModalProps {
  onApiKeySet: (key: string) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onApiKeySet }) => {
  const [isOpen, setIsOpen] = useState(true);

  const checkKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio && await aistudio.hasSelectedApiKey()) {
      // In a real environment with the injected script, the key is in process.env
      // For this demo, we assume the user might need to provide it if the window object isn't there
      // However, per instructions, we rely on process.env.API_KEY if available or the selection.
      // Since we can't read process.env in a static frontend easily without a bundler replacement,
      // We will assume the standard flow.
      
      // Note: The prompt says "The selected API key is available via process.env.API_KEY".
      // We will trigger the onApiKeySet with a placeholder or the actual env if available.
      onApiKeySet(process.env.API_KEY || "injected-key");
      setIsOpen(false);
    }
  };

  const handleSelectKey = async () => {
    const aistudio = (window as any).aistudio;
    if (aistudio) {
      await aistudio.openSelectKey();
      // Assume success after interaction
      onApiKeySet(process.env.API_KEY || "injected-key");
      setIsOpen(false);
    } else {
        // Fallback for development outside of Google AI Studio environment
        const key = prompt("Please enter your Gemini API Key (for dev testing):");
        if(key) {
            onApiKeySet(key);
            setIsOpen(false);
        }
    }
  };

  useEffect(() => {
    // Initial check
    if (process.env.API_KEY) {
        onApiKeySet(process.env.API_KEY);
        setIsOpen(false);
    } else {
        checkKey();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
      <div className="bg-mystic-800 border border-dawn-500/30 p-8 rounded-lg max-w-md w-full text-center shadow-2xl shadow-dawn-900/50">
        <h2 className="text-2xl font-serif text-dawn-100 mb-4">Begin Your Journey</h2>
        <p className="text-slate-300 mb-6 font-sans">
          To explore the depths of Transcendental Dreaming, access to the Gemini API is required.
        </p>
        <button
          onClick={handleSelectKey}
          className="bg-gradient-to-r from-dawn-700 to-dawn-500 text-white font-bold py-3 px-6 rounded-full hover:from-dawn-600 hover:to-dawn-400 transition-all duration-300 shadow-lg"
        >
          Select API Key
        </button>
        <p className="mt-4 text-xs text-slate-500">
          This key is used locally to power the AI guide. 
          See <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline hover:text-dawn-300">Billing Documentation</a>.
        </p>
      </div>
    </div>
  );
};