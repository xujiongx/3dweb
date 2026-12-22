import { useState, useCallback, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useScrollProgress } from './hooks/useScrollProgress';
import { Scene3D } from './components/Scene3D';
import { ParticleTrails } from './components/ParticleTrails';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Work } from './components/Work';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { AIChat } from './components/AIChat';
import { Loader } from './components/Loader';
import './App.css';

function App() {
  const [loaded, setLoaded] = useState(false);
  const { progress, velocity } = useScrollProgress();
  useSmoothScroll();

  const navigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <>
      {!loaded && <Loader onComplete={() => setLoaded(true)} />}

      <div className="canvas-container">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false }}
        >
          <Suspense fallback={null}>
            <Scene3D scrollProgress={progress} />
          </Suspense>
        </Canvas>
      </div>

      <ParticleTrails />

      <Navigation velocity={velocity} onNavigate={navigate} />
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Contact />
      <AIChat onNavigate={navigate} />
    </>
  );
}

export default App;
