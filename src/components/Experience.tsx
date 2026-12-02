import React, { useLayoutEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { experiences, education } from '../data/portfolio';

const PICTURES = ['🖥️', '🎮', '🎬', '🎓'];

const Experience: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dist = useMotionValue(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform([p, dist], ([a, d]: number[]) => -a * d);

  useLayoutEffect(() => {
    const measure = () => track.current && dist.set(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [dist]);

  return (
    <section ref={ref} id="experience" className="relative" style={{ height: `${(experiences.length + 2) * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <motion.div ref={track} className="exp-track" style={{ x }}>
          <div className="flex-none flex items-center pl-[6vw] pr-12">
            <h2 className="story-heading">Experience</h2>
          </div>
          {experiences.map((e, i) => (
            <React.Fragment key={e.id}>
              <article className="card job">
                <p className="job-when">{e.duration}</p>
                <div className="job-body">
                  <h3 className="job-company">{e.company}</h3>
                  <p className="job-role">{e.position}</p>
                  <ul className="job-points">{e.description.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
                <p className="job-tools">{e.technologies.join(', ')}</p>
              </article>
              <div className="job-picture">
                <span className="job-emoji float" style={{ animationDelay: `${i * -1.1}s` }}>{PICTURES[i % PICTURES.length]}</span>
                <span className="job-shadow" />
              </div>
            </React.Fragment>
          ))}
          <article className="card job">
            <p className="job-when">Education</p>
            <ul className="job-points list-none pl-0">
              {education.map((ed) => (
                <li key={ed.id}>
                  <b>{ed.degree}</b><br />
                  <span style={{ color: 'var(--muted)' }}>{ed.institution} · {ed.duration}</span>
                </li>
              ))}
            </ul>
          </article>
          <div className="w-[8vw] flex-none" />
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
