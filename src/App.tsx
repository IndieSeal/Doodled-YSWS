import { useState } from 'react'
import './App.css'
import { RSVP_HREF } from './Header.tsx'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className='halfer'>
          <div className='half'>
            <img src=''></img>
            <p>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
            <button className='rsvp' onClick={() => window.open(RSVP_HREF, "_blank")}>RSVP</button>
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
