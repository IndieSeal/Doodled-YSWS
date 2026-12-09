import { useState } from 'react'
import './App.css'
import { RSVP_HREF } from './Header.tsx'
import logo from './assets/react.svg';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section className="center">
        <div className='halfer'>
          <div className='half'>
            <img className='logo big' src={logo}></img>
            <p>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
            <a className='rsvp' href={RSVP_HREF} target='_blank'>RSVP</a>
          </div>
          <div className='half'>
            <p>Here should lie a bunch of doodles</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default App
