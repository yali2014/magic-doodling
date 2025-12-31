
import React from 'react';
import { SavedArtwork } from '../types';

interface GalleryProps {
  artworks: SavedArtwork[];
  onBack: () => void;
  onDelete: (id: string) => void;
  onOpen: (art: SavedArtwork) => void;
}

const Gallery: React.FC<GalleryProps> = ({ artworks, onBack, onDelete, onOpen }) => {
  return (
    <div className="h-full w-full bg-pink-50 flex flex-col p-8 overflow-hidden">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-3xl shadow-lg border-4 border-pink-200"
        >
          🏠
        </button>
        <h1 className="text-5xl font-bold text-pink-600 drop-shadow-sm">Your Treasure Chest</h1>
        <div className="w-16" /> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto">
        {artworks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
            <span className="text-9xl">💎</span>
            <h2 className="text-3xl font-bold text-pink-400">Your chest is empty!</h2>
            <p className="text-xl text-pink-300">Go draw something magical!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 pb-12">
            {artworks.map((art) => (
              <div 
                key={art.id} 
                className="group relative aspect-[4/3] bg-white rounded-3xl p-4 shadow-xl border-4 border-white transition-all hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="w-full h-full rounded-2xl overflow-hidden bg-gray-50 relative">
                  <img 
                    src={art.aiResult || art.thumbnail} 
                    alt="Artwork" 
                    className="w-full h-full object-cover" 
                  />
                  {art.aiResult && (
                    <div className="absolute top-2 right-2 bg-yellow-400 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      MAGIC
                    </div>
                  )}
                </div>
                
                <div className="absolute -top-4 -right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onDelete(art.id)}
                    className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center text-xl shadow-lg border-2 border-white hover:scale-110 active:scale-90"
                  >
                    🗑️
                  </button>
                </div>

                <div className="mt-2 flex items-center justify-between text-pink-300 text-sm font-medium">
                   <span>{new Date(art.date).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
