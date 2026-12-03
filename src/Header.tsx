import { useState } from 'react'
import './App.css'
import logo from './assets/react.svg';

export const RSVP_HREF = 'https://rsvp.soon.it/doodled-ysws';

function Header() {
  const [count, setCount] = useState(0);

  const aboutHref = '#about';

  return (
    <>
      <section id="center">
        <header className='aboutSection'>
          <img src={logo} alt='doodled logo'></img>
          <p>Made with ❤️ by @indiesealdev</p>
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
