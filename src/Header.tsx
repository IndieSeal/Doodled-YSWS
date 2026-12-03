import { useState } from 'react'
import './App.css'
import logo from './assets/react.svg';

function Header() {
  const [count, setCount] = useState(0);

  const aboutHref = '#about';
  const rsvpHref = 'https://rsvp.soon.it/doodled-ysws';

  return (
    <>
      <section id="center">
        <header className='aboutSection'>
          <img src={logo} alt='doodled logo'></img>
          <p>Made with ❤️ by @indiesealdev</p>
          <div className='join-us'>
            <a className='no-decoration' href={aboutHref}>ABOUT</a>
            <a className='no-decoration' href={rsvpHref} target='_blank'>RSVP</a>
          </div>
        </header>
      </section>
    </>
  );
}

export default Header
