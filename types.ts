
export type ToolType = 'marker' | 'crayon' | 'brush' | 'paint' | 'eraser' | 'sticker' | 'move';

export type DrawingStyle = 'Cartoon' | 'Fairy Tale' | 'Space' | 'Animal World' | 'Fantasy' | 'Custom';

export interface Sticker {
  id: string;
  type: string;
  x: number;
  y: number;
  size: number;
  emoji: string;
}

export interface SavedArtwork {
  id: string;
  thumbnail: string;
  dataUrl: string;
  date: number;
  aiResult?: string;
}

export interface DrawingPath {
  points: { x: number; y: number }[];
  color: string;
  width: number;
  tool: ToolType;
  globalAlpha: number;
  shadowBlur: number;
}
