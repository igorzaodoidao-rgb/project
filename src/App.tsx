import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import LoveLetters from './components/LoveLetters';
import Promise from './components/Promise';
import FloatingHearts from './components/FloatingHearts';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 150px at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 182, 193, 0.15), transparent)`,
        }}
      />

      <FloatingHearts />

      <Hero />
      <Timeline />
      <LoveLetters />
      <Promise />

      <footer className="relative py-12 text-center text-rose-400">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart className="w-5 h-5 fill-rose-400 animate-pulse" />
          <span className="text-sm font-light">Feito com amor infinito</span>
          <Heart className="w-5 h-5 fill-rose-400 animate-pulse" />
        </div>
        <p className="text-xs text-rose-300">Para sempre seu, sempre nossa</p>
      </footer>
    </div>
  );
}

export default App;
