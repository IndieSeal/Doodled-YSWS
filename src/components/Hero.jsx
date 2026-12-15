import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.jsx'
import { logo, ink_waves, smol_seal } from '../assets/assets.js'

// phases: 'loading' → 'wave' → 'logo' → 'done'

const preload = (src) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {});
}

function Hero() {
  const [phase, setPhase] = useState('loading');
  const logoRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Promise.all([preload(logo), preload(ink_waves)]).then(() => {
      if (!cancelled) setPhase(reduced ? 'done' : 'wave');
    });
    return () => { cancelled = true; }
  }, []);

  useLayoutEffect(() => {
    if (phase === 'wave' && logoRef.current) {
      const box = logoRef.current.closest('.title-fluid');
      box.style.setProperty('--behind', `${logoRef.current.offsetHeight}px`);
    }
  }, [phase]);

  const advance = (from, to) => (e) => {
    if (e.target === e.currentTarget && phase === from) setPhase(to);
  }

  return (
    <section id="hero" data-phase={phase} className="flex flex-col min-h-screen" onAnimationEnd={advance('wave', 'logo')}>
      <span className="hero-color flex w-full h-[80svh]">
        <div className="title-fluid flex flex-col text-center justify-center items-center w-[90%] md:w-[75%] mx-auto">
          <div className='relative mb-4'>
            <img ref={logoRef} className="logo big" src={logo} onAnimationEnd={advance('logo', 'done')}/>
          </div>
          <p className="hero-item" style={{ '--i': 0 }}> Make original artwork, add it to your project and win prizes!</p>
          <a className="rsvp sketchy-border hero-item" style={{ '--i': 1 }} href={RSVP_HREF} target="_blank">RSVP</a>
        </div>
      </span>

      <div className="flex w-full h-[284px] overflow-hidden">
        {/*<img className="size-full object-fill scale-[1.01]" src={ink_waves} />*/}
        <div className="ink-drip" style={{'--ink-path': `url(${ink_waves})`}}/>
      </div>
    </section>
  )
}

export default Hero