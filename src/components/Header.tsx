import '../css/Header.css'
import { heart, logo } from '../assets/assets';

export const RSVP_HREF = 'https://rsvp.soon.it/doodled-ysws';

function Header() {
  const heroHref = '#hero';
  const aboutHref = '#about';
  const animationHref = '#animation';

  return (
    <section className='flex flex-col mx-auto mb-12 text-s md:text-lg'>
      <header className='aboutSection'>
        <a href={heroHref} className='h-full'>
          <img src={logo} className='h-full'></img>
        </a>
        <p className='flex flex-row gap-1'>Made with <img src={heart} className='inline-icon h-2 md:h-4 w-2 md:w-4 translate-y-1.5'/> by @indiesealdev</p>
        <div className='join-us gap-1 md:gap-8'>
          <a className='no-decoration' href={aboutHref}>ABOUT</a>
          <a className='no-decoration' href={animationHref}>ANIMATION</a>
          <a className='no-decoration' href={RSVP_HREF} target='_blank'>RSVP</a>
        </div>
      </header>
    </section>
  );
}

export default Header