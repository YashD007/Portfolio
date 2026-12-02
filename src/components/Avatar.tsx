import React, { useEffect, useRef } from 'react';

// Your profile picture, served from /public.
export const AVATAR_URL = '/avatar.jpg';

const Avatar: React.FC<{ size?: string }> = ({ size = 'min(300px,42vw)' }) => (
  <div className="avatar" style={{ width: size, height: size }}>
    {AVATAR_URL ? <img src={AVATAR_URL} alt="Yash Dhanawde" /> : <span className="avatar-initials">YD</span>}
  </div>
);

/** Invisible box that marks where the flying avatar should sit. */
export const AvatarSlot: React.FC<{ name: 'hero' | 'about'; size: string; className?: string }> = ({ name, size, className }) => (
  <div data-avatar-slot={name} className={className} style={{ width: size, height: size, flex: 'none' }} />
);

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * One fixed avatar that sits on the hero slot, then glides into the About slot as you scroll.
 */
export const FlyingAvatar: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = ref.current;
      const hero = document.querySelector<HTMLElement>('[data-avatar-slot="hero"]');
      const about = document.querySelector<HTMLElement>('[data-avatar-slot="about"]');
      const heroSec = document.getElementById('hero');
      const aboutSec = document.getElementById('about');
      if (!el || !hero || !heroSec) return;

      const a = hero.getBoundingClientRect();
      const b = about?.getBoundingClientRect();
      let t = 0;
      if (b && b.width > 0 && aboutSec) {
        const vh = window.innerHeight;
        const y = window.scrollY;
        const start = heroSec.offsetTop + heroSec.offsetHeight - vh * 1.15;
        const end = aboutSec.offsetTop - vh * 0.1;
        t = smooth(Math.min(1, Math.max(0, (y - start) / (end - start))));
      }
      const r = b && t > 0 ? b : a;
      const x = a.left + (r.left - a.left) * t;
      const top = a.top + (r.top - a.top) * t;
      const s = a.width + (r.width - a.width) * t;
      el.style.transform = `translate3d(${x}px, ${top}px, 0)`;
      el.style.width = el.style.height = `${s}px`;
      el.style.opacity = a.width > 0 || t > 0 ? '1' : '0';
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={ref} className="flying-avatar" aria-hidden="true">
      <div className="avatar" style={{ width: '100%', height: '100%' }}>
        {AVATAR_URL ? <img src={AVATAR_URL} alt="" /> : <span className="avatar-initials">YD</span>}
      </div>
    </div>
  );
};

export default Avatar;
