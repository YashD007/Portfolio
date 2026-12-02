import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { games, projects } from '../data/portfolio';
import { AVATAR_URL } from './Avatar';

interface Item {
  id: string; title: string; tagline: string; status: string; platforms: string[];
  image?: string; accent: string; link?: string; code: string;
}

const ITEMS: Item[] = [
  ...games.map((g) => ({ ...g })),
  ...projects.map((p) => ({
    id: p.id, title: p.title, tagline: p.type, status: 'Side project', platforms: p.platforms,
    image: p.image, accent: '#3a3a44', link: p.link, code: p.title,
  })),
].filter((x) => x.link);

/** Fire this from anywhere to boot a game on the monitor. */
export const playOnMonitor = (id: string) => window.dispatchEvent(new CustomEvent('monitor:play', { detail: id }));

const Clock: React.FC = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  return <span>{now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>;
};

const Monitor: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const rotateY = useTransform(p, [0, 0.35], [-32, 0]);
  const rotateX = useTransform(p, [0, 0.35], [14, 0]);
  const rotateZ = useTransform(p, [0, 0.35], [-6, 0]);
  const scale = useTransform(p, [0, 0.35, 0.9], [0.5, 0.95, 3.2]);
  const screenOn = useTransform(p, [0.28, 0.42], [0, 1]);
  const glare = useTransform(p, [0.3, 0.6], [0.5, 0]);
  const glow = useTransform(p, [0.25, 0.45], [0, 1]);

  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(true);
  const [playing, setPlaying] = useState<Item | null>(null);

  useEffect(() => {
    if (!auto || playing) return;
    const t = setInterval(() => setSel((s) => (s + 1) % ITEMS.length), 2600);
    return () => clearInterval(t);
  }, [auto, playing]);

  // Scroll to the point where the monitor is straight and fully on screen.
  const frameMonitor = useCallback(() => {
    const sec = ref.current;
    if (!sec) return;
    const target = sec.offsetTop + (sec.offsetHeight - window.innerHeight) * 0.38;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } | null }).__lenis;
    if (lenis) lenis.scrollTo(target, { duration: 1.2 });
    else window.scrollTo({ top: target, behavior: 'smooth' });
  }, []);

  const play = useCallback((item: Item) => {
    if (!item.link) return;
    setSel(ITEMS.indexOf(item));
    setAuto(false);
    setPlaying(item);
    frameMonitor();
  }, [frameMonitor]);

  useEffect(() => {
    const onPlay = (e: Event) => {
      const item = ITEMS.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (item) play(item);
    };
    window.addEventListener('monitor:play', onPlay);
    return () => window.removeEventListener('monitor:play', onPlay);
  }, [play]);

  const fullscreen = () => screenRef.current?.querySelector('iframe')?.requestFullscreen?.();

  const g = ITEMS[sel];

  return (
    <section ref={ref} id="arcade" className="relative" style={{ height: '350vh' }} aria-label="Game launcher">
      <div className="sticky top-0 h-screen overflow-hidden grid place-items-center" style={{ perspective: '1600px' }}>
        <motion.div className="gm" style={{ rotateX, rotateY, rotateZ, scale }}>
          <motion.div className="gm-ambient" style={{ opacity: glow }} />

          <div className="gm-body">
            <div className="gm-screen" ref={screenRef}>
              {playing ? (
                <div className="gm-game">
                  <iframe
                    key={playing.id}
                    src={playing.link}
                    title={playing.title}
                    allow="autoplay; fullscreen; gamepad; xr-spatial-tracking"
                    allowFullScreen
                  />
                  <div className="gm-game-bar">
                    <span className="gm-game-name">{playing.title}</span>
                    <button type="button" onClick={fullscreen} aria-label="Fullscreen"><Maximize2 /></button>
                    <button type="button" onClick={() => setPlaying(null)} aria-label="Exit game"><X /></button>
                  </div>
                </div>
              ) : (
                <motion.div className="gm-ui" style={{ opacity: screenOn }}>
                  {ITEMS.map((x, i) => (
                    <div
                      key={x.id}
                      className={`gm-backdrop ${i === sel ? 'is-on' : ''}`}
                      style={{ backgroundImage: x.image ? `url(${x.image})` : undefined, backgroundColor: x.accent }}
                    />
                  ))}
                  <div className="gm-shade" />

                  <header className="gm-top">
                    <span className="gm-brand">YD<b>//</b>ARCADE</span>
                    <nav className="gm-tabs">
                      <span className="is-on">Library</span><span>{ITEMS.length} games</span>
                    </nav>
                    <span className="gm-status">
                      <span className="gm-fps">240 FPS</span>
                      <Clock />
                      {AVATAR_URL && <img src={AVATAR_URL} alt="" className="gm-me" />}
                    </span>
                  </header>

                  <div className="gm-hero" key={g.id}>
                    <span className="gm-chip">{g.status}</span>
                    <h4 className="gm-title">{g.title}</h4>
                    <p className="gm-tag">{g.tagline} · {g.platforms.join(' / ')}</p>
                    <div className="gm-actions">
                      {g.link ? (
                        <button type="button" className="gm-play" onClick={() => play(g)}>▶ Play now</button>
                      ) : (
                        <span className="gm-ghost">Not playable in browser</span>
                      )}
                    </div>
                  </div>

                  <div className="gm-row">
                    {ITEMS.map((x, i) => (
                      <button
                        type="button"
                        key={x.id}
                        className={`gm-tile ${i === sel ? 'is-sel' : ''}`}
                        style={{ backgroundColor: x.accent }}
                        onClick={() => { setSel(i); setAuto(false); }}
                        onDoubleClick={() => play(x)}
                        aria-label={x.title}
                      >
                        {x.image ? <img src={x.image} alt="" /> : <span>{x.code}</span>}
                        {x.link && <i className="gm-tile-play">▶</i>}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
              {!playing && <motion.div className="gm-glare" style={{ opacity: glare }} />}
            </div>

            <div className="gm-chin">
              <span className="gm-hz">240Hz · 1ms</span>
              <span className="gm-logo">YD</span>
              <span className={`gm-power ${playing ? 'is-live' : ''}`} />
            </div>
          </div>

          <div className="gm-stand">
            <div className="gm-neck"><span className="gm-strip" /></div>
            <div className="gm-base" />
            <motion.div className="gm-floor" style={{ opacity: glow }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Monitor;
