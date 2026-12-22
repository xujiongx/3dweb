import { useEffect, useState } from 'react';
import './Loader.css';

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`loader ${progress >= 100 ? 'loader-done' : ''}`}>
      <div className="loader-inner">
        <div className="loader-logo">AT</div>
        <div className="loader-bar">
          <div className="loader-bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
        </div>
        <span className="loader-percent">{Math.min(Math.round(progress), 100)}%</span>
      </div>
    </div>
  );
}
