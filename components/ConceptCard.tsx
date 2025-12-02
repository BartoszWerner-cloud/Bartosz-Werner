import React from 'react';

interface ConceptCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  onClick: () => void;
}

export const ConceptCard: React.FC<ConceptCardProps> = ({ title, icon, description, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-mystic-800/50 border border-slate-700 hover:border-dawn-500/50 p-4 rounded-xl cursor-pointer transition-all duration-300 group hover:shadow-lg hover:shadow-dawn-900/20"
    >
      <div className="flex items-center gap-3 mb-2 text-dawn-300 group-hover:text-dawn-100">
        {icon}
        <h3 className="font-serif font-semibold text-lg">{title}</h3>
      </div>
      <p className="text-sm text-slate-400 font-sans leading-relaxed group-hover:text-slate-200">
        {description}
      </p>
    </div>
  );
};