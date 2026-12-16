import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.jsx'
import { logo, ink_waves, dino_nuggie, silly_cat, smol_seal, snake_revolver, heart, star } from '../assets/assets.js'
import { useBurst } from '../hooks/useBurst.js'

// Have the middle on the left side doodle be more left than the others, and the left side middle one on the right, be more to the left.
// Have them move in a small radius, preferably with some tilt.
// DOn't make them take more vertical space,I liked the vritcl spaciing i already had, I just. want the text tonot be pushed down further, so you can always barely see the ink below, at least onn desktop.

// phases: 'loading' → 'wave' → 'logo' → 'done'
const HERO_DOODLES = [
  { src: dino_nuggie, tilt: -8, pixel: true },
  { src: silly_cat, tilt: 6, pixel: true },
  { src: smol_seal, tilt: -4, pixel: true },
  { src: snake_revolver, tilt: 7, pixel: true },
  { src: heart, tilt: -6 },
  { src: star, tilt: 5 },
]
const half = Math.ceil(HERO_DOODLES.length / 2)
const DoodleGroup = ({ items }) => (
  <div className="doodle-group">
    {items.map((d, i) => (
      <img key={i} data-burst className={`hero-doodle ${d.pixel ? 'pixel' : ''}`} src={d.src} alt="" style={{ '--tilt': `${d.tilt}deg` }} />
    ))}
  </div>
)

const preload = (src) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {});
}

function Hero() {
  const [phase, setPhase] = useState('loading');
  const logoRef = useRef(null);
  const stageRef = useRef(null);
  useBurst(stageRef, logoRef, phase === 'done');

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
    <section id="hero" data-phase={phase} className="flex flex-col" onAnimationEnd={advance('wave', 'logo')}>
      <span className="hero-color flex w-full pt-6">
        <div className="title-fluid flex flex-col text-center justify-center items-center w-[90%] md:w-[75%] mx-auto">
          <div ref={stageRef} className="logo-stage mb-4">
            <DoodleGroup items={HERO_DOODLES.slice(0, half)} />
            <div className='relative'><img ref={logoRef} className="logo big" src={logo} onAnimationEnd={advance('logo', 'done')}/></div>
            <DoodleGroup items={HERO_DOODLES.slice(half)} />
          </div>
          <p className="hero-item" style={{ '--i': 0 }}> Make original artwork, add it to your project and win prizes!</p>
          <a className="rsvp sketchy-border hero-item" style={{ '--i': 1 }} href={RSVP_HREF} target="_blank">RSVP</a>
        </div>
      </span>

      <div className="flex w-full h-[5em] md:h-[12.75em] overflow-hidden">
        {/*<img className="size-full object-fill scale-[1.01]" src={ink_waves} />*/}
        <div className="ink-drip" style={{'--ink-path': `url(${ink_waves})`}}/>
      </div>
    </section>
  )
}

export default Hero