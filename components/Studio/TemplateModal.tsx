
import React from 'react';

interface TemplateModalProps {
  onClose: () => void;
  onMicClick: () => void;
  onSelectTemplate: (desc: string) => void;
}

const templates = [
  { id: 'cat', icon: '🐱', desc: 'A friendly cat' },
  { id: 'sun', icon: '☀️', desc: 'A happy sun with clouds' },
  { id: 'rocket', icon: '🚀', desc: 'A rocket in space' },
  { id: 'dino', icon: '🦖', desc: 'A cute dinosaur' },
  { id: 'car', icon: '🚗', desc: 'A fast racing car' },
  { id: 'flower', icon: '🌸', desc: 'A beautiful flower garden' },
  { id: 'robot', icon: '🤖', desc: 'A funny robot' },
  { id: 'unicorn', icon: '🦄', desc: 'A magical unicorn' },
];

const TemplateModal: React.FC<TemplateModalProps> = ({ onClose, onMicClick, onSelectTemplate }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl border-8 border-sky-200 animate-in zoom-in duration-300">
        <div className="p-8 bg-sky-50 flex items-center justify-between border-b-4 border-sky-100">
          <h2 className="text-3xl font-bold text-sky-600">What shall we draw?</h2>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center bg-white rounded-full text-2xl shadow-md active:scale-90 transition-transform"
          >
            ❌
          </button>
        </div>

        <div className="p-8 space-y-8">
          {/* Voice Input Section */}
          <div className="text-center">
            <button
              onClick={onMicClick}
              className="group relative inline-flex flex-col items-center justify-center w-32 h-32 bg-red-400 hover:bg-red-500 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95 border-8 border-white"
            >
              <span className="text-5xl group-hover:animate-pulse">🎙️</span>
              <span className="text-xs font-bold text-white uppercase tracking-tighter mt-1">Talk to AI</span>
            </button>
            <p className="text-sky-400 font-bold mt-4">Tap to say what you want!</p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-sky-100"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-sky-200 font-bold">Or pick a magic idea</span>
            </div>
          </div>

          {/* Grid of Templates */}
          <div className="grid grid-cols-4 gap-4">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTemplate(t.desc)}
                className="flex flex-col items-center justify-center p-4 bg-white border-4 border-sky-50 rounded-2xl hover:bg-sky-50 hover:border-sky-200 transition-all hover:scale-105 active:scale-95"
              >
                <span className="text-4xl mb-1">{t.icon}</span>
                <span className="text-[10px] font-bold text-sky-600 uppercase text-center leading-tight">
                  {t.id}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateModal;
