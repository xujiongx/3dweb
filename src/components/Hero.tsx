import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Hero.css';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title-line', {
        y: 120,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.5,
      });

      gsap.from('.hero-sub', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 1.2,
      });

      gsap.from('.hero-scroll', {
        opacity: 0,
        duration: 1,
        delay: 1.8,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="hero-title-line">
            Creative
          </span>
          <span className="hero-title-line hero-title-accent">
            Digital
          </span>
          <span className="hero-title-line">
            Experiences
          </span>
        </h1>

        <p className="hero-sub">
          Founded in 2012, we blend story, art &amp; technology as an in-house
          team of passionate makers.
        </p>

        <div className="hero-scroll">
          <span>Scroll to explore</span>
          <div className="hero-scroll-line" />
        </div>
      </div>
    </section>
  );
}
