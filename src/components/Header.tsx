import '../css/Header.css'
import { heart, logo } from '../assets/assets';

export const RSVP_HREF = 'https://rsvp.soon.it/doodled-ysws';

function Header() {
  const aboutHref = '#about';

  return (
    <>
      <section className='flex flex-col mx-auto mb-12'>
        <header className='aboutSection'>
          <img src={logo} className='h-full'></img>
          <p className='flex flex-row gap-1'>Made with <img src={heart} className='inline-icon h-4 w-4'/> by @indiesealdev</p>
          <div className='join-us'>
            <a className='no-decoration' href={aboutHref}>ABOUT</a>
            <a className='no-decoration' href={RSVP_HREF} target='_blank'>RSVP</a>
          </div>
        </header>
      </section>
      <div className='flex h-12.5'> </div>
    </>
  );
}

export default Header
