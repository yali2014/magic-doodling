
import React, { useState, useRef } from 'react';
import { ToolType, DrawingStyle, SavedArtwork } from '../types';
import DrawingCanvas, { DrawingCanvasHandle } from './Studio/DrawingCanvas';
import Toolbar from './Studio/Toolbar';
import Palette from './Studio/Palette';
import AIModal from './Studio/AIModal';
import TemplateModal from './Studio/TemplateModal';
import SizePanel from './Studio/SizePanel';
import { generateMagicArt, generateOutline } from '../services/ai';

interface StudioProps {
  onBack: () => void;
  onSave: (artwork: SavedArtwork) => void;
}

const Studio: React.FC<StudioProps> = ({ onBack, onSave }) => {
  const [activeTool, setActiveTool] = useState<ToolType>('marker');
  const [activeColor, setActiveColor] = useState('#FF6B6B');
  const [penSize, setPenSize] = useState(15);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const canvasRef = useRef<DrawingCanvasHandle>(null);

  const handleClear = () => {
    if (window.confirm('Wipe the whole drawing? 🧼')) {
      canvasRef.current?.clear();
      setAiResult(null);
    }
  };

  const handleUndo = () => {
    canvasRef.current?.undo();
  };

  const handleZoom = (delta: number) => {
    canvasRef.current?.setZoom(delta);
  };

  const handlePrint = () => {
    const dataUrl = canvasRef.current?.getDataUrl();
    if (!dataUrl) return;
    
    const printWin = window.open('', '', 'width=800,height=600');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(`
        <html>
          <head>
            <title>My Magic Doodle</title>
            <style>
              body { margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh; }
              img { max-width: 100%; max-height: 100%; object-fit: contain; }
            </style>
          </head>
          <body onload="window.print();window.close()">
            <img src="${dataUrl}" />
          </body>
        </html>
      `);
      printWin.document.close();
    }
  };

  const handleMagic = async (style: DrawingStyle, customPrompt?: string) => {
    const dataUrl = canvasRef.current?.getDataUrl();
    if (!dataUrl) return;
    
    setIsGenerating(true);
    
    try {
      const result = await generateMagicArt(dataUrl, style, customPrompt);
      setAiResult(result);
    } catch (error) {
      console.error(error);
      alert("Oh no! The magic fizzled out. Let's try again!");
    } finally {
      setIsGenerating(false);
    }
  };

  const startVoiceInput = (target: 'template' | 'magic') => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Sorry, your browser doesn't support talking yet!");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.start();
    setIsListening(true);
    
    if (target === 'template') setIsTemplateModalOpen(false);

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsListening(false);
      if (target === 'template') {
        handleLoadOutline(transcript);
      } else {
        handleMagic('Custom', transcript);
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert("Oops! Something went wrong with the microphone.");
    };
  };

  const handleLoadOutline = async (description: string) => {
    setIsGenerating(true);
    setIsAIModalOpen(true);
    setIsTemplateModalOpen(false);
    
    try {
      const outlineUrl = await generateOutline(description);
      canvasRef.current?.clear();
      canvasRef.current?.loadImage(outlineUrl);
      setAiResult(null);
      setIsAIModalOpen(false);
    } catch (err) {
      alert("The magic pen couldn't draw that. Try again!");
      setIsAIModalOpen(false);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToGallery = () => {
    const dataUrl = canvasRef.current?.getDataUrl();
    if (!dataUrl) return;
    
    const artwork: SavedArtwork = {
      id: Date.now().toString(),
      thumbnail: dataUrl,
      dataUrl: dataUrl,
      date: Date.now(),
      aiResult: aiResult || undefined
    };
    
    onSave(artwork);
    alert('Art saved to your treasure chest! 💎');
  };

  return (
    <div className="fixed inset-0 bg-white overflow-hidden flex">
      {/* Sidebar - Toolbar */}
      <div className="z-30 relative flex print:hidden flex-shrink-0">
        <Toolbar 
          activeTool={activeTool} 
          onSelectTool={setActiveTool} 
          onTogglePalette={() => { setIsPaletteOpen(!isPaletteOpen); setIsSizeOpen(false); }}
          onToggleSize={() => { setIsSizeOpen(!isSizeOpen); setIsPaletteOpen(false); }}
          onTemplateClick={() => setIsTemplateModalOpen(true)}
          onMagic={() => setIsAIModalOpen(true)}
          onPrint={handlePrint}
          onClear={handleClear}
          onUndo={handleUndo}
          onZoomIn={() => handleZoom(0.2)}
          onZoomOut={() => handleZoom(-0.2)}
          onBack={onBack}
          penSize={penSize}
        />
        
        {/* Floating Side Panels */}
        <div className={`
          absolute left-full top-0 h-full transition-transform duration-300 ease-out z-40
          ${isPaletteOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none opacity-0'}
        `}>
          <Palette 
            activeColor={activeColor} 
            onSelectColor={(c) => { setActiveColor(c); setIsPaletteOpen(false); }} 
          />
        </div>

        <div className={`
          absolute left-full top-0 h-full transition-transform duration-300 ease-out z-40
          ${isSizeOpen ? 'translate-x-0' : '-translate-x-full pointer-events-none opacity-0'}
        `}>
          <SizePanel 
            penSize={penSize} 
            onSetPenSize={setPenSize} 
            onClose={() => setIsSizeOpen(false)}
          />
        </div>
      </div>

      {/* Main Drawing Area - Zero padding to ensure 1:1 calibration */}
      <div className="flex-1 h-full relative bg-white">
        <DrawingCanvas 
          ref={canvasRef} 
          tool={activeTool} 
          color={activeColor} 
          strokeWidth={penSize}
        />
        
        {/* Voice Feedback Overlay */}
        {isListening && (
          <div className="fixed top-8 left-1/2 -translate-x-1/2 bg-white/95 px-8 py-4 rounded-full shadow-2xl border-4 border-red-400 flex items-center space-x-4 animate-bounce z-50">
            <span className="text-4xl">🎙️</span>
            <span className="text-2xl font-bold text-red-500 uppercase">Listening...</span>
          </div>
        )}
      </div>

      {/* Modals */}
      {isAIModalOpen && (
        <AIModal 
          onClose={() => { setIsAIModalOpen(false); setAiResult(null); }} 
          onMagic={handleMagic}
          onMicMagic={() => startVoiceInput('magic')}
          isGenerating={isGenerating}
          result={aiResult}
        />
      )}

      {isTemplateModalOpen && (
        <TemplateModal
          onClose={() => setIsTemplateModalOpen(false)}
          onMicClick={() => startVoiceInput('template')}
          onSelectTemplate={handleLoadOutline}
        />
      )}
    </div>
  );
};

export default Studio;
