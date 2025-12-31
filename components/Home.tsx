
import React from 'react';

interface HomeProps {
  onStart: () => void;
  onGallery: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart, onGallery }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 bg-gradient-to-b from-sky-200 to-white">
      <div className="text-center">
        <div className="relative inline-block">
          {/* Magic Doodle title - Even bigger logo as requested */}
          <h1 className="text-[12rem] leading-none font-black bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent drop-shadow-[0_12px_12px_rgba(0,0,0,0.1)] tracking-tight px-8">
            Magic Doodle
          </h1>
          <div className="absolute -top-20 -right-20 animate-float">
            <span className="text-[12rem]">✨</span>
          </div>
        </div>
        <p className="text-4xl text-sky-500 font-medium mt-10">Draw, Dream, and Make Magic!</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-12 mt-20">
        <button
          onClick={onStart}
          className="group relative w-80 h-80 bg-yellow-400 hover:bg-yellow-300 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center border-8 border-white"
          aria-label="Start"
        >
          <span className="text-[12rem] group-hover:rotate-12 transition-transform">🎨</span>
        </button>

        <button
          onClick={onGallery}
          className="group relative w-80 h-80 bg-pink-400 hover:bg-pink-300 rounded-full shadow-2xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center border-8 border-white"
          aria-label="Gallery"
        >
          <span className="text-[12rem] group-hover:rotate-12 transition-transform">🖼️</span>
        </button>
      </div>
    </div>
  );
};

export default Home;
