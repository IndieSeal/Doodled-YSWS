import '../css/App.css'
import { RSVP_HREF } from './Header.tsx'
import {logo} from '../assets/assets';

function App() {
  return (
    <>
      <section className="center">
        <div className='flex w-full'>
          <div className='half'>
            <img className='logo big' src={logo}></img>
            <p>A YSWS program where you bring your software projects to life, by lowering the scope a little and doodling!</p>
            <a className='rsvp' href={RSVP_HREF} target='_blank'>RSVP</a>
          </div>
          <div className='half'>
            <p>Here should lie a bunch of doodles (and it would be really cool with a shader that shows a pencil slowly drawing them)</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default App
