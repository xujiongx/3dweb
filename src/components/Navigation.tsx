import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Navigation.css';

interface NavigationProps {
  velocity: number;
  onNavigate: (section: string) => void;
}

export function Navigation({ velocity, onNavigate }: NavigationProps) {
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pillRef.current) return;
    const skew = Math.max(-8, Math.min(8, velocity * 30));
    const scale = 1 + Math.min(0.08, Math.abs(velocity) * 0.5);

    gsap.to(pillRef.current, {
      skewX: skew,
      scaleX: scale,
      duration: 0.3,
      ease: 'power2.out',
    });
  }, [velocity]);

  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => onNavigate('hero')}>
        <span className="nav-logo-dot" />
        AT
      </div>

      <div className="nav-pill" ref={pillRef}>
        <button onClick={() => onNavigate('work')}>Work</button>
        <span className="nav-pill-divider" />
        <button onClick={() => onNavigate('about')}>About</button>
        <span className="nav-pill-divider" />
        <button onClick={() => onNavigate('contact')}>Contact</button>
      </div>

      <div className="nav-status">
        <span className="nav-status-dot" />
        Venice · Amsterdam
      </div>
    </nav>
  );
}
