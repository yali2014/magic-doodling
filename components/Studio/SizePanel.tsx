
import React from 'react';

interface SizePanelProps {
  penSize: number;
  onSetPenSize: (size: number) => void;
  onClose: () => void;
}

const SizePanel: React.FC<SizePanelProps> = ({ penSize, onSetPenSize, onClose }) => {
  return (
    <div className="h-full bg-white/95 backdrop-blur-md w-24 flex flex-col items-center py-10 space-y-8 shadow-2xl border-r-4 border-sky-100">
      <h3 className="text-xs font-bold text-sky-400 uppercase tracking-widest">Size</h3>
      
      <div className="flex-1 flex flex-col items-center justify-center space-y-4">
        <div className="relative h-64 flex items-center justify-center">
            <input 
              type="range" 
              min="5" 
              max="100" 
              value={penSize} 
              onChange={(e) => onSetPenSize(Number(e.target.value))}
              style={{
                writingMode: 'bt-lr', // for vertical slider in some browsers
                appearance: 'slider-vertical',
                width: '8px',
                height: '100%'
              } as any}
              className="h-full accent-sky-400 cursor-pointer"
            />
        </div>
        
        {/* Preview Circle */}
        <div className="w-16 h-16 flex items-center justify-center bg-sky-50 rounded-2xl border-2 border-sky-100">
            <div 
              className="bg-sky-500 rounded-full shadow-inner" 
              style={{ 
                width: Math.max(4, penSize), 
                height: Math.max(4, penSize),
                maxWidth: '56px',
                maxHeight: '56px'
              }}
            />
        </div>
      </div>

      <button 
        onClick={onClose}
        className="w-12 h-12 rounded-full bg-white border-2 border-sky-100 flex items-center justify-center text-xl shadow-sm active:scale-90"
      >
        OK
      </button>
    </div>
  );
};

export default SizePanel;
