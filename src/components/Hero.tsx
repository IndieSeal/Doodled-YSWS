import '../css/Hero.css'
import { RSVP_HREF } from './Header.tsx'
import {logo} from '../assets/assets.js';

function Hero() {
  return (
    <section id='hero' className="text-fluid flex min-h-screen items-center w-full md:w-[75%] mx-auto mb-12">
      <div className='flex w-full max-md:flex-col items-center'>
        <div className='half'>
          <img className='logo big' src={logo}></img>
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