import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { AvatarSlot } from './Avatar';
import { skills } from '../data/portfolio';

const PARAS = [
  "i'm a unity game developer from mumbai. i build vr, webgl and web3 games, and i care about what makes a game feel good: tight controls, fast loads, and worlds you want to explore.",
  "currently i'm a unity game developer at biz technologies, shipping cross-platform builds and webxr worlds, and running the aws side that gets them to players.",
  "my latest games are drc, dh2 and dh1. before that i built gameplay, levels and particle systems at gameeon studios, and cinematic unreal environments at i realities.",
  "outside work i'm finishing my unity certified programmer (professional) and tinkering with shader graph and side projects.",
  'always up for talking games, vr, or whatever you are building. feel free to say hi!',
];

const Para: React.FC<{ p: MotionValue<number>; i: number; text: string }> = ({ p, i, text }) => {
  const x = useTransform(p, [0, 1], [(PARAS.length - i) * 90, 0]);
  const opacity = useTransform(p, [0, 0.6], [0.2, 1]);
  return (
    <motion.p className="serif m-0 max-w-[62ch]" style={{ x, opacity, fontSize: 'clamp(17px,1.45vw,21px)', lineHeight: 1.45 }}>
      {text}
    </motion.p>
  );
};

const About: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'start 0.15'] });
  const headX = useTransform(p, [0, 1], [500, 0]);

  return (
    <section ref={ref} id="about" className="section min-h-screen grid items-center overflow-hidden">
      <div className="grid md:grid-cols-[8fr_4fr] gap-12 items-center">
        <div className="flex flex-col gap-4">
          <motion.h2 className="font-bold leading-[1.05] m-0" style={{ x: headX, fontSize: 'clamp(36px,4vw,64px)' }}>
            hello, i&apos;m yash
          </motion.h2>
          {PARAS.map((t, i) => <Para key={i} p={p} i={i} text={t} />)}
          <div className="flex flex-wrap gap-2 mt-4">
            {skills.flatMap((s) => s.items).slice(0, 16).map((s) => <span key={s} className="tag">{s}</span>)}
          </div>
        </div>
        <div className="grid place-items-center order-first md:order-none">
          <AvatarSlot name="about" size="min(320px,60vw)" className="md:!w-[min(320px,28vw)] md:!h-[min(320px,28vw)]" />
        </div>
      </div>
    </section>
  );
};

export default About;
