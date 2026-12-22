import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, categories, type Category } from '../data/projects';
import './Work.css';

gsap.registerPlugin(ScrollTrigger);

export function Work() {
  const [filter, setFilter] = useState<Category>('all');
  const sectionRef = useRef<HTMLElement>(null);

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.category.includes(filter));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-header', {
        scrollTrigger: { trigger: '.work', start: 'top 80%' },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.from('.project-card', {
        scrollTrigger: { trigger: '.work-grid', start: 'top 85%' },
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section className="work" id="work" ref={sectionRef}>
      <div className="work-header">
        <span className="section-label">Selected Work</span>
        <h2 className="section-title">Browse Projects</h2>
        <p className="section-desc">Click on a project to view more details</p>
      </div>

      <div className="work-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="work-grid">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="project-card"
            style={{ '--accent': project.color } as React.CSSProperties}
          >
            <div className="project-card-visual">
              <div className="project-card-gradient" />
              <div className="project-card-shapes">
                <div className="shape shape-1" />
                <div className="shape shape-2" />
                <div className="shape shape-3" />
              </div>
              <span className="project-year">{project.year}</span>
            </div>
            <div className="project-card-info">
              <h3>{project.title}</h3>
              <p className="project-client">{project.client}</p>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.category.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
