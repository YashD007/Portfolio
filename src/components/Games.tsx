import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { games, projects } from '../data/portfolio';

interface Work {
  id: string; title: string; tagline: string; description: string; tools: string;
  badge: string; date: string; art: React.ReactNode; link?: string;
}

const works: Work[] = [
  ...games.map((g) => ({
    id: g.id, title: g.title, tagline: g.tagline, description: g.description,
    tools: [...g.platforms, ...g.technologies].join(', '), badge: g.title, date: g.status, link: g.link,
    art: (
      <div className="game-art" style={{ background: `radial-gradient(circle at 30% 20%, ${g.accent}, var(--surface-raised) 70%)` }}>
        {g.image ? <img src={g.image} alt={g.title} /> : <span className="game-code">{g.code}</span>}
      </div>
    ),
  })),
  ...projects.map((p) => ({
    id: p.id, title: p.title, tagline: p.type, description: p.description,
    tools: [...p.platforms, ...p.technologies].join(', '), badge: p.type, date: 'Side project',
    art: (
      <div className="game-art" style={{ background: 'radial-gradient(circle at 70% 30%, var(--night-glow), var(--surface) 70%)' }}>
        <span className="game-code" style={{ fontSize: 'clamp(28px,3vw,44px)' }}>{p.title}</span>
      </div>
    ),
  })),
];

const Card: React.FC<{ w: Work; side: number }> = ({ w, side }) => {
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--pull-x', String(((e.clientX - r.left) / r.width - 0.5) * 2));
    e.currentTarget.style.setProperty('--pull-y', String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty('--pull-x', '0');
    e.currentTarget.style.setProperty('--pull-y', '0');
  };
  return (
    <article className="card work reveal" style={{ ['--side' as string]: side }} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="work-shot">{w.art}</div>
      <div className="p-6 flex flex-col gap-3">
        <h3 className="text-2xl font-bold m-0">{w.title}</h3>
        <p className="serif italic m-0 text-xl" style={{ color: 'var(--cream)' }}>{w.tagline}</p>
        <p className="serif m-0 text-[19px] leading-snug">{w.description}</p>
        <p className="mono text-xs m-0" style={{ color: 'var(--muted)' }}>{w.tools}</p>
        {w.link && (
          <a className="button self-start" href={w.link} target="_blank" rel="noopener noreferrer">Play <ExternalLink size={14} /></a>
        )}
      </div>
    </article>
  );
};

const Badge: React.FC<{ w?: Work }> = ({ w }) => (
  <div className="badge-track">
    {w && (
      <div className="badge">
        <span className="badge-dot" />
        <span className="badge-text">
          <span className="badge-mark">{w.badge}</span>
          <span className="badge-date">{w.date}</span>
        </span>
      </div>
    )}
  </div>
);

const Games: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.7', 'end end'] });
  const rail = useTransform(p, [0, 1], [0, 1]);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 0.3'] });
  const spacing = useTransform(enter, [0, 1], ['0.3em', '0em']);
  const titleOpacity = useTransform(enter, [0, 0.6], [0, 1]);

  const rows: Work[][] = [];
  for (let i = 0; i < works.length; i += 2) rows.push(works.slice(i, i + 2));

  return (
    <section ref={ref} id="games" className="works">
      <motion.h2 className="works-title" style={{ letterSpacing: spacing, opacity: titleOpacity }}>Selected Games</motion.h2>
      <div className="works-timeline">
        <div className="works-rail works-rail-left"><motion.span style={{ scaleY: rail }} /></div>
        <div className="works-rail works-rail-right"><motion.span style={{ scaleY: rail }} /></div>
        {rows.map((r, i) => (
          <div className="works-row" key={i}>
            <Badge w={r[0]} />
            <Card w={r[0]} side={0} />
            {r[1] ? <Card w={r[1]} side={1} /> : <div />}
            <Badge w={r[1]} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Games;
