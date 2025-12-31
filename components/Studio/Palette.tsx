
import React from 'react';

interface PaletteProps {
  activeColor: string;
  onSelectColor: (color: string) => void;
}

const colors = [
  '#FF6B6B', '#4D96FF', '#6BCB77', '#FFD93D', 
  '#FF9F43', '#A29BFE', '#F78FB3', '#1DD1A1',
  '#EE5253', '#00D2D3', '#5F27CD', '#FF6B6B',
  '#000000', '#FFFFFF'
];

const Palette: React.FC<PaletteProps> = ({ activeColor, onSelectColor }) => {
  return (
    <div className="h-full bg-white/95 backdrop-blur-md w-20 flex flex-col items-center py-6 space-y-3 shadow-2xl border-r-4 border-sky-100 overflow-y-auto">
      {colors.map((color, idx) => (
        <button
          key={`${color}-${idx}`}
          onClick={() => onSelectColor(color)}
          className={`
            w-12 h-12 rounded-full transition-all flex-shrink-0 border-4
            ${activeColor === color ? 'scale-110 border-sky-400 shadow-md ring-4 ring-sky-100' : 'border-white hover:scale-105'}
          `}
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
};

export default Palette;
