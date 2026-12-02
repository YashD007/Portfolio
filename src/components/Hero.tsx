import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { AvatarSlot } from './Avatar';

const ICONS = ['🎮', '🕹️', '👾', '🗡️', '🛡️', '🏰', '💎', '🚀', '🧩', '🎲', '🪙', '🥽', '⭐', '🌐'];

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const leftX = useTransform(p, [0, 0.35], ['0vw', '-30vw']);
  const rightX = useTransform(p, [0, 0.35], ['0vw', '30vw']);
  const nameOpacity = useTransform(p, [0.3, 0.45], [1, 0]);
  const orbitScale = useTransform(p, [0.02, 0.3], [0, 1]);
  const orbitRot = useTransform(p, [0, 1], [0, 160]);
  const counterRot = useTransform(orbitRot, (v) => -v);
  const avatarY = useTransform(p, [0.4, 0.6], ['0vh', '-8vh']);
  const titleOpacity = useTransform(p, [0.45, 0.55, 0.7, 0.78], [0, 1, 1, 0]);
  const roleOpacity = useTransform(p, [0.78, 0.88], [0, 1]);
  const roleY = useTransform(p, [0.78, 0.88], [30, 0]);
  const hintOpacity = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section ref={ref} id="hero" style={{ height: '400vh' }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden grid place-items-center">
        <motion.div className="orbit" style={{ scale: orbitScale, rotate: orbitRot, y: avatarY }}>
          {ICONS.map((icon, i) => {
            const a = (i / ICONS.length) * Math.PI * 2;
            return (
              <motion.span
                key={i}
                className="orbit-item"
                style={{ left: `${50 + 46 * Math.cos(a)}%`, top: `${50 + 46 * Math.sin(a)}%`, rotate: counterRot }}
              >
                <span className="float" style={{ animationDelay: `${i * -0.6}s` }}>{icon}</span>
              </motion.span>
            );
          })}
        </motion.div>

        <div className="flex items-center gap-[2vw] relative">
          <motion.h1 className="hero-name" style={{ x: leftX, opacity: nameOpacity }}>Yash</motion.h1>
          <motion.div style={{ y: avatarY }}><AvatarSlot name="hero" size="min(300px,42vw)" /></motion.div>
          <motion.h1 className="hero-name" style={{ x: rightX, opacity: nameOpacity }}>Dhanawde</motion.h1>
        </div>

        <div className="absolute bottom-[12vh] left-0 right-0 text-center grid place-items-center">
          <motion.h2 className="hero-sub" style={{ opacity: titleOpacity }}>Yash Dhanawde</motion.h2>
          <motion.h2 className="hero-sub" style={{ opacity: roleOpacity, y: roleY }}>
            Unity game developer<br /><span style={{ color: 'var(--muted)' }}>Building worlds</span>
          </motion.h2>
        </div>

        <motion.p className="absolute bottom-[3vh] text-[13px]" style={{ color: 'var(--muted)', opacity: hintOpacity }}>
          scroll to start ↓
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
