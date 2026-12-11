import { useState, useRef } from 'react'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.tsx'
import { logo, orph_scared_b } from '../assets/assets.js';

function Hero() {
  const [curLogo, setCurLogo] = useState(logo);
  function onClicky(){
    //maybe later
    //setCurLogo(curLogo == logo ? orph_scared_b : logo);
  }

  return (
    <section id='hero' className="title-fluid flex flex-col min-h-screen text-center justify-center items-center w-[90%] md:w-[75%] mx-auto mb-12">
      <button className='logo big' onClick={onClicky}>
        <img className='logo big' src={curLogo}></img>
      </button>
      <p>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
      <a className='rsvp sketchy-border' href={RSVP_HREF} target='_blank'>RSVP</a>
    </section>
  );
}

export default Hero