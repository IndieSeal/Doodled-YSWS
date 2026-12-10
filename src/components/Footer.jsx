import '../css/Hero.css'
import { RSVP_HREF } from './Header.tsx'
import { heart } from '../assets/assets';

function Footer() {
  return (
    <section className="center">
      <div className='flex flex-row w-full h-24 justify-center items-end pb-4 gap-8'>
        <p>Hii</p>
        <p>This will later be an actual working footer later (OR A FOOT? oh no)</p>
        <p className='flex flex-row gap-1'>Made with <img src={heart} className='inline-icon h-2 md:h-4 w-2 md:w-4 translate-y-1.5'/> by @indiesealdev</p>
      </div>
    </section>
  );
}

export default Footer