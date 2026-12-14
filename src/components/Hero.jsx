import { useState, useRef, useCallback, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.tsx'
import { logo } from '../assets/assets.js';
import { DoodleOver } from './Doodles'

function Hero() {
  const logoRef = useRef(null);
  const ghostRef = useRef(null);
  const [curLogo, setCurLogo] = useState(logo);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [phase, setPhase] = useState('waiting'); // waiting → pop → wait → calm → done

  const startIntro = useCallback(() => setPhase('pop'), []);

  useLayoutEffect(() => {
    const playing = phase != 'done';
    document.documentElement.dataset.intro = playing ? 'playing' : 'done';
    document.body.style.overflow = playing ? 'hidden' : '';
  }, [phase]);

  useLayoutEffect(() => () => {
    delete document.documentElement.dataset.intro;
    document.body.style.overflow = '';
  }, []);

  useLayoutEffect(() => {
    if (phase == 'wait') {
      const real = logoRef.current.getBoundingClientRect();
      const ghost = ghostRef.current;

      ghost.style.setProperty('--from-x', `${window.innerWidth / 2 + window.scrollX}px`);
      ghost.style.setProperty('--from-y', `${window.innerHeight / 2 + window.scrollY}px`);
      ghost.style.setProperty('--to-x', `${real.left + real.width / 2 - window.innerWidth / 2}px`);
      ghost.style.setProperty('--to-y', `${real.top + real.height / 2 - window.innerHeight / 2}px`);

      void ghost.offsetWidth;
      setPhase('calm');
    }
  }, [phase]);

  const showGhost = phase == 'pop' || phase == 'wait' || phase == 'calm';

  return (
    <section id='hero' className="title-fluid flex flex-col min-h-screen text-center justify-center items-center w-[90%] md:w-[75%] mx-auto mb-12">
<div style={{ position: 'fixed', top: 0, left: 0, zIndex: 99999, background: 'white', color: 'black', fontSize: 14, padding: 4 }}>
  phase: {phase} | logoLoaded: {String(logoLoaded)}
</div>
      <DoodleOver enabled={logoLoaded} onDone={startIntro}>
        <img
          ref={logoRef}
          className={`logo big ${phase == 'done' ? '' : 'invisible'}`}
          src={curLogo}
          onLoad={() => setLogoLoaded(true)}
          onError={() => setPhase('done')}
        />
      </DoodleOver>

      {showGhost && createPortal(
        <img
          ref={ghostRef}
          className={`logo big intro-ghost ${phase}`}
          src={curLogo}
          onAnimationEnd={() => phase == 'pop' && setPhase('wait')}
          onTransitionEnd={(e) => e.propertyName == 'transform' && phase == 'calm' && setPhase('done')}
        />,
        document.body
      )}

      <p className='intro-fade'>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
      <a className='intro-fade rsvp sketchy-border' href={RSVP_HREF} target='_blank'>RSVP</a>
    </section>
  );
}

export default Hero