import { useState, useRef } from 'react'
import '../css/Hero.css'
import { RSVP_HREF } from './Header.tsx'
import { logo, orph_scared_b } from '../assets/assets.js';

function Hero() {
  const [curLogo, setCurLogo] = useState(logo);
  function onClicky(){
    //maybe later
    //setCurLogo(curLogo == logo ? orph_scared_b : logo);
  }

  return (
    <section id='hero' className="text-fluid flex min-h-screen items-center w-full md:w-[75%] mx-auto mb-12">
      <div className='flex w-full max-md:flex-col items-center'>
        <div className='half'>
          <button className='logo big' onClick={onClicky}>
            <img className='logo big' src={curLogo}></img>
          </button>
          <p>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
          <a className='rsvp sketchy-border' href={RSVP_HREF} target='_blank'>RSVP</a>
        </div>
        <div className='half'>
          <p>Here should lie a bunch of doodles (and it would be really cool with a shader that shows a pencil slowly drawing them)<br/><br/>Just... add more stuff, so it doesn't look as empty</p>
        </div>
      </div>
    </section>
  );
}

export default Hero