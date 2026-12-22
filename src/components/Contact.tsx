import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-content', {
        scrollTrigger: { trigger: '.contact', start: 'top 80%' },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact-content">
        <span className="section-label">Get in Touch</span>
        <h2 className="contact-title">
          Let's create something
          <br />
          <span className="contact-title-accent">extraordinary</span>
        </h2>
        <p className="contact-desc">
          Have a project in mind? We'd love to hear from you.
        </p>

        <a href="mailto:hello@activetheory.net" className="contact-email">
          hello@activetheory.net
        </a>

        <div className="contact-links">
          <a href="#" className="contact-link">Instagram</a>
          <a href="#" className="contact-link">Twitter</a>
          <a href="#" className="contact-link">LinkedIn</a>
        </div>
      </div>

      <footer className="footer">
        <span>© 2024 Active Theory</span>
        <span>Venice Beach · Amsterdam</span>
      </footer>
    </section>
  );
}
