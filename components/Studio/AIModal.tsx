
import React, { useState } from 'react';
import { DrawingStyle } from '../../types';

interface AIModalProps {
  onClose: () => void;
  onMagic: (style: DrawingStyle, customPrompt?: string) => void;
  onMicMagic: () => void;
  isGenerating: boolean;
  result: string | null;
}

const styles: { id: DrawingStyle; icon: string; label: string; color: string }[] = [
  { id: 'Cartoon', icon: '🧸', label: 'Cartoon', color: 'from-blue-400 to-blue-500' },
  { id: 'Fairy Tale', icon: '🏰', label: 'Fairy Tale', color: 'from-pink-400 to-pink-500' },
  { id: 'Space', icon: '🚀', label: 'Space', color: 'from-indigo-700 to-purple-800' },
  { id: 'Animal World', icon: '🦁', label: 'Animals', color: 'from-green-400 to-green-500' },
  { id: 'Fantasy', icon: '🐉', label: 'Fantasy', color: 'from-yellow-400 to-orange-500' },
];

const AIModal: React.FC<AIModalProps> = ({ onClose, onMagic, onMicMagic, isGenerating, result }) => {
  const [selectedStyle, setSelectedStyle] = useState<DrawingStyle | null>(null);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl relative border-8 border-sky-100">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-3xl shadow-lg active:scale-90 transition-transform"
        >
          ❌
        </button>

        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold text-indigo-600 mb-2">Magic Transformer! ✨</h2>
          <p className="text-xl text-gray-500">How should we change your art?</p>
        </div>

        {!result && !isGenerating && (
          <div className="space-y-8">
            <div className="text-center">
              <button
                onClick={onMicMagic}
                className="group relative inline-flex flex-col items-center justify-center w-32 h-32 bg-red-400 hover:bg-red-500 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95 border-8 border-white"
              >
                <span className="text-5xl group-hover:animate-pulse">🎙️</span>
                <span className="text-xs font-bold text-white uppercase mt-1">Say Anything!</span>
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t-2 border-sky-100"></div></div>
              <div className="relative flex justify-center"><span className="bg-white px-4 text-sky-200 font-bold uppercase text-xs">Or Pick A Style</span></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => {
                    setSelectedStyle(style.id);
                    onMagic(style.id);
                  }}
                  className={`
                    p-6 rounded-3xl flex flex-col items-center justify-center space-y-3 transition-all
                    bg-gradient-to-br ${style.color} text-white shadow-xl hover:scale-105 active:scale-95
                  `}
                >
                  <span className="text-6xl">{style.icon}</span>
                  <span className="font-bold text-lg">{style.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {isGenerating && (
          <div className="flex flex-col items-center justify-center py-12 space-y-6">
            <div className="relative">
              <span className="text-9xl animate-spin inline-block">🪄</span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl animate-pulse">✨</span>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-indigo-500 mb-2">Sprinkling Magic Dust...</h3>
              <p className="text-gray-500 text-xl font-medium">Making your art super special!</p>
            </div>
          </div>
        )}

        {result && (
          <div className="flex flex-col items-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div className="w-full max-w-2xl aspect-[4/3] bg-sky-50 rounded-3xl overflow-hidden border-8 border-indigo-200 shadow-2xl">
              <img src={result} alt="Magic result" className="w-full h-full object-contain" />
            </div>
            <div className="flex space-x-6">
              <button
                onClick={() => {
                  if (selectedStyle) onMagic(selectedStyle);
                  else onMicMagic();
                }}
                className="px-10 py-5 bg-yellow-400 text-white font-bold text-2xl rounded-3xl shadow-lg hover:bg-yellow-500 transition-all border-b-8 border-yellow-600 active:translate-y-1 active:border-b-4"
              >
                🔄 Try Again!
              </button>
              <button
                onClick={onClose}
                className="px-10 py-5 bg-green-500 text-white font-bold text-2xl rounded-3xl shadow-lg hover:bg-green-600 transition-all border-b-8 border-green-700 active:translate-y-1 active:border-b-4"
              >
                😍 Love it!
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIModal;
