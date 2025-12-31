
import React from 'react';
import { ToolType } from '../../types';

interface ToolbarProps {
  activeTool: ToolType;
  onSelectTool: (tool: ToolType) => void;
  onTogglePalette: () => void;
  onToggleSize: () => void;
  onTemplateClick: () => void;
  onMagic: () => void;
  onSave: () => void;
  onPrint: () => void;
  onClear: () => void;
  onUndo: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onBack: () => void;
  penSize: number;
}

const drawingTools: { id: ToolType; icon: string; label: string; color: string }[] = [
  { id: 'marker', icon: '🖍️', label: 'Marker', color: 'bg-red-400' },
  { id: 'crayon', icon: '✏️', label: 'Crayon', color: 'bg-orange-400' },
  { id: 'brush', icon: '🖌️', label: 'Brush', color: 'bg-green-400' },
  { id: 'eraser', icon: '🧼', label: 'Eraser', color: 'bg-gray-400' },
  { id: 'move', icon: '🤚', label: 'Move', color: 'bg-sky-400' },
];

const Toolbar: React.FC<ToolbarProps> = ({ 
  activeTool, onSelectTool, onTogglePalette, onToggleSize, onTemplateClick, onMagic, onPrint, onClear, onUndo, onZoomIn, onZoomOut, onBack, penSize 
}) => {
  return (
    <div className="w-20 h-full bg-white/95 backdrop-blur-md shadow-2xl flex flex-col py-4 items-center space-y-2 overflow-y-auto overflow-x-hidden border-r-4 border-sky-200">
      <button 
        onClick={onBack}
        className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center text-2xl shadow-inner border-2 border-sky-300 active:scale-90 flex-shrink-0"
      >
        🏠
      </button>

      <button
        onClick={onTogglePalette}
        className="w-12 h-12 rounded-xl bg-gradient-to-tr from-yellow-400 to-orange-400 flex items-center justify-center text-2xl shadow-lg border-2 border-white active:scale-90 flex-shrink-0"
      >
        🎨
      </button>

      <button
        onClick={onToggleSize}
        className="w-12 h-12 rounded-xl bg-sky-200 flex items-center justify-center shadow-lg border-2 border-white active:scale-90 flex-shrink-0"
      >
        <div 
          className="rounded-full bg-sky-500" 
          style={{ width: Math.max(6, penSize/3), height: Math.max(6, penSize/3) }}
        />
      </button>

      <div className="w-10 h-0.5 bg-sky-100 rounded-full my-1 flex-shrink-0" />

      {drawingTools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => onSelectTool(tool.id)}
          className={`
            w-11 h-11 rounded-xl flex items-center justify-center text-2xl transition-all flex-shrink-0
            ${activeTool === tool.id ? `${tool.color} shadow-lg scale-110 border-2 border-white` : 'bg-white hover:bg-sky-50 shadow-sm border-2 border-transparent'}
          `}
        >
          {tool.icon}
        </button>
      ))}

      <button
        onClick={onUndo}
        className="w-11 h-11 rounded-xl bg-gray-200 flex items-center justify-center text-2xl shadow-lg border-2 border-white active:scale-90 flex-shrink-0"
      >
        ↩️
      </button>

      <div className="w-10 h-0.5 bg-sky-100 rounded-full my-1 flex-shrink-0" />

      <button onClick={onZoomIn} className="w-10 h-10 rounded-full bg-sky-100 text-xl font-bold text-sky-600">+</button>
      <button onClick={onZoomOut} className="w-10 h-10 rounded-full bg-sky-100 text-xl font-bold text-sky-600">-</button>

      <div className="w-10 h-0.5 bg-sky-100 rounded-full my-1 flex-shrink-0" />

      <button
        onClick={onTemplateClick}
        className="w-11 h-11 rounded-xl bg-pink-400 flex items-center justify-center text-2xl shadow-lg border-2 border-white active:scale-90 flex-shrink-0"
      >
        🖼️
      </button>

      <button
        onClick={onMagic}
        className="w-11 h-11 rounded-xl bg-indigo-500 flex items-center justify-center text-2xl shadow-lg border-2 border-white active:scale-90 flex-shrink-0"
      >
        🪄
      </button>

      <div className="mt-auto flex flex-col items-center space-y-2 mb-2">
        <button
          onClick={onPrint}
          className="w-11 h-11 rounded-xl bg-blue-500 flex items-center justify-center text-2xl shadow-lg border-2 border-white active:scale-90 flex-shrink-0"
        >
          🖨️
        </button>
        {/* Present icon (Save button) removed as requested */}
        <button
          onClick={onClear}
          className="w-11 h-11 rounded-full bg-pink-100 flex items-center justify-center text-2xl shadow-inner border-2 border-pink-200 active:scale-90 flex-shrink-0"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
