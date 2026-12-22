import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '2012', label: 'Founded' },
  { value: '50+', label: 'Awards' },
  { value: '2', label: 'Studios' },
  { value: '100+', label: 'Projects' },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-text', {
        scrollTrigger: { trigger: '.about', start: 'top 75%' },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.stat-item', {
        scrollTrigger: { trigger: '.about-stats', start: 'top 85%' },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="about-inner">
        <span className="section-label">About Us</span>
        <div className="about-grid">
          <div className="about-text">
            <h2 className="section-title">
              We turn web pages into art installations
            </h2>
            <p>
              Active Theory is a Venice Beach-based creative studio pushing WebGL
              to its limits. Our portfolio represents our identity and genuine
              love for the work we do — blending story, art, and technology as an
              in-house team of passionate makers.
            </p>
            <p>
              From immersive 3D websites to physical installations and XR
              experiences, we build at the intersection of design and engineering.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
