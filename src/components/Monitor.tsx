import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { games } from '../data/portfolio';

const Monitor: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const rotateY = useTransform(p, [0, 0.35], [-38, 0]);
  const rotateX = useTransform(p, [0, 0.35], [16, 0]);
  const rotateZ = useTransform(p, [0, 0.35], [-14, 0]);
  const scale = useTransform(p, [0, 0.35, 0.9], [0.4, 0.85, 3.4]);
  const screenOn = useTransform(p, [0.3, 0.45], [0, 1]);
  const glare = useTransform(p, [0.3, 0.6], [0.35, 0]);

  const [sel, setSel] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSel((s) => (s + 1) % games.length), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative" style={{ height: '350vh' }} aria-label="Game select">
      <div className="sticky top-0 h-screen overflow-hidden grid place-items-center" style={{ perspective: '1400px' }}>
        <motion.div className="monitor" style={{ rotateX, rotateY, rotateZ, scale }}>
          <div className="monitor-bezel">
            <div className="monitor-screen">
              <motion.div className="screen-ui" style={{ opacity: screenOn }}>
                <div className="screen-floor" />
                <div className="screen-content">
                  <p className="screen-title">SELECT GAME</p>
                  <div className="screen-games">
                    {games.map((g, i) => (
                      <div key={g.id} className={`screen-game ${i === sel ? 'is-sel' : ''}`} style={{ ['--accent' as string]: g.accent, ...(g.image && { background: `linear-gradient(transparent 40%, #000c), url(${g.image}) center/cover` }) }}>
                        <span className="screen-code">{g.code}</span>
                        <span className="screen-tag">{g.tagline}</span>
                      </div>
                    ))}
                  </div>
                  <p className="screen-press">PRESS START</p>
                </div>
                <div className="screen-scan" />
              </motion.div>
              <motion.div className="screen-glare" style={{ opacity: glare }} />
            </div>
            <div className="monitor-chin">
              <span className="monitor-led" />
            </div>
          </div>
          <div className="monitor-neck" />
          <div className="monitor-foot" />
        </motion.div>
      </div>
    </section>
  );
};

export default Monitor;
