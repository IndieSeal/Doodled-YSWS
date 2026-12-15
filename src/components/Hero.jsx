import { useState } from 'react'
import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.tsx'
import { logo, ink_waves } from '../assets/assets.js';
import { DoodleOver } from './Doodles'

function Hero() {
  const [logoLoaded, setLogoLoaded] = useState(false);

  return (
    <section id='hero' className="flex flex-col min-h-screen">
      <span className='hero-color flex w-full h-[80svh]'>
        <div className='title-fluid flex flex-col text-center justify-center items-center w-[90%] md:w-[75%] mx-auto'>
          <img className={`logo big`} src={logo} onLoad={() => setLogoLoaded(true)}/>

          <p>Make original artwork, add it to your project and win prizes!</p>
          <a className='rsvp sketchy-border' href={RSVP_HREF} target='_blank'>RSVP</a>
        </div>
      </span>
      <div className='flex w-full h-[20svh] overflow-hidden'>
        <img className='size-full object-fill scale-[1.01]' src={ink_waves}/>
      </div>
    </section>
  );
}

export default Hero