
import React, { useState, useEffect } from 'react';
import Studio from './components/Studio';
import Gallery from './components/Gallery';
import Home from './components/Home';
import { SavedArtwork } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'studio' | 'gallery'>('home');
  const [savedArtworks, setSavedArtworks] = useState<SavedArtwork[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('magic_doodles');
    if (saved) {
      setSavedArtworks(JSON.parse(saved));
    }
  }, []);

  const saveArtwork = (artwork: SavedArtwork) => {
    const updated = [artwork, ...savedArtworks];
    setSavedArtworks(updated);
    localStorage.setItem('magic_doodles', JSON.stringify(updated));
  };

  const deleteArtwork = (id: string) => {
    const updated = savedArtworks.filter(art => art.id !== id);
    setSavedArtworks(updated);
    localStorage.setItem('magic_doodles', JSON.stringify(updated));
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-sky-50">
      {view === 'home' && (
        <Home 
          onStart={() => setView('studio')} 
          onGallery={() => setView('gallery')} 
        />
      )}
      
      {view === 'studio' && (
        <Studio 
          onBack={() => setView('home')} 
          onSave={saveArtwork} 
        />
      )}
      
      {view === 'gallery' && (
        <Gallery 
          artworks={savedArtworks} 
          onBack={() => setView('home')} 
          onDelete={deleteArtwork}
          onOpen={(art) => {
            // Future feature: Reloading art into studio
          }}
        />
      )}
    </div>
  );
};

export default App;
