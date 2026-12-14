import { useState, useRef, useLayoutEffect } from 'react'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.tsx'
import { logo, orph_scared_b } from '../assets/assets.js';

const phaseTypes = { waiting: '', pop: 'pop', wait: 'wait', calm: 'calm', done: 'done' };

function Hero() {
  const logoRef = useRef(null);
  const [curLogo, setCurLogo] = useState(logo);
  const [phase, setPhase] = useState('waiting');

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
    if(phase == 'wait'){
      void logoRef.current.offsetWidth;
      setPhase('calm');
    }
  }, [phase]);

  function onLogoLoad(){
    if(phase != 'waiting') return;

    const element = logoRef.current;
    const rect = element.getBoundingClientRect();

    element.style.setProperty('--center-x', `${window.innerWidth/2 - (rect.left + rect.width/2)}px`);
    element.style.setProperty('--center-y', `${window.innerHeight/2 - (rect.top + rect.height/2)}px`);
    setPhase('pop');
  }

  const logoClass = phaseTypes[phase];

  return (
    <section id='hero' className="title-fluid flex flex-col min-h-screen text-center justify-center items-center w-[90%] md:w-[75%] mx-auto mb-12">
      <img ref={logoRef} className={`intro-logo logo big ${logoClass}`} src={curLogo} onLoad={onLogoLoad}
        onAnimationEnd={(e) => phase == 'pop' && setPhase('wait')} onTransitionEnd={(e) => e.propertyName == 'transform' && phase == 'calm' && setPhase('done')}>
      </img>
      <p className='intro-fade'>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
      <a className='intro-fade rsvp sketchy-border' href={RSVP_HREF} target='_blank'>RSVP</a>
      { /* I want them to pop up from the center of the screen and into the edges, and then make them swing back and forth */}
      <div className='intro-fade doodles-pop'>

      </div>
    </section>
  );
}

export default Hero