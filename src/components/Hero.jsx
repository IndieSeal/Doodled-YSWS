import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.jsx'
import { logo, ink_waves, astronaut_gravity, enjoying_gravity, dino_nuggie, silly_cat, smol_seal, snake_revolver, cursor, cursor_star, heart, star } from '../assets/assets.js'
import { useBurst } from '../hooks/useBurst.js'
import { GetUser, LOGIN_HREF } from './dashboard/Account';

// phases: 'loading' → 'wave' → 'logo' → 'done'
const HERO_DOODLES = [
  { src: dino_nuggie, tilt: -8, pixel: true },
  { src: astronaut_gravity, tilt: 6, pixel: true },
  { src: silly_cat, tilt: -4, pixel: true },
  { src: snake_revolver, tilt: 7, pixel: true },
  { src: enjoying_gravity, tilt: -6, pixel: true },
  { src: smol_seal, tilt: 5, pixel: true },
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

  const [user, setUser] = GetUser();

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
      <span className="hero-color flex w-full md:pt-6">
        <div className="title-fluid flex flex-col text-center justify-center items-center w-[90%] md:w-[75%] mx-auto">
          <div ref={stageRef} className="logo-stage">
            <DoodleGroup items={HERO_DOODLES.slice(0, half)} />
            <div className='relative'><img ref={logoRef} className="logo big md:scale-[1.15]" src={logo} onAnimationEnd={advance('logo', 'done')}/></div>  
            <DoodleGroup items={HERO_DOODLES.slice(half)} />
          </div>
          <p className="hero-item text-l-fluid" style={{ '--i': 0 }}> Make original artwork, add it to your project and win prizes!</p>
          {/* maybe: <abbr title='check out Cupid! its really cool :D'></abbr> */}
          <p className='hero-item text-fluid'>Sponsored by <span className='sponsored'>@MostLime</span></p>
          <div className='flex flex-row'>
            {/* <a className="rsvp sketchy-border hero-item" style={{ '--i': 1 }} href={RSVP_HREF} target="_blank">RSVP</a> */}
            { !user && (<a className="rsvp sketchy-border hero-item" style={{ '--i': 1 }} href={LOGIN_HREF}>Log In</a>)}
            { user && (<a className="rsvp sketchy-border hero-item" style={{ '--i': 1 }} href='dashboard.html'>Dashboard</a>)}
          </div>
        </div>
      </span>

      <div className="-mt-px flex w-full h-[5em] md:h-[12.75em] overflow-hidden">
        {/*<img className="size-full object-fill scale-[1.01]" src={ink_waves} />*/}
        <div className="ink-drip" style={{'--ink-path': `url(${ink_waves})`}}/>
      </div>
    </section>
  )
}

export default Hero