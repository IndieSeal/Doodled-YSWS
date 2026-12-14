import '../css/Hero.css'
import { RSVP_HREF } from './Header.tsx'
import { heart, rsvp_mountain } from '../assets/assets';
import { DoodleOverOnView } from './Doodles'

function Footer() {
  return (
    <section className="text-fluid flex flex-col items-center size-full mt-12 md:mt-4 max-md:mb-12">
      <div className='flex flex-col items-center w-[90%] md:w-[75%] mx-auto'>
        <p className='md:absolute self-start md:m-[1.2em]'>psst.. you should totally rsvp</p>
        
        <DoodleOverOnView scale={0.8}>
          <a href={RSVP_HREF} target='_blank'>
            <img className='w-[30em] object-contain md:-mb-[1em]' src={rsvp_mountain}/>  
          </a>
        </DoodleOverOnView>
      </div>
      <div className='flex flex-row w-full h-24 p-4 justify-evenly items-center pb-4 gap-8'>
        <div className='flex flex-col'>
          <p>Hii, I don't have info for this footer as of now so...</p>
          <p>This will later be an ACTUAL working footer later (OR A FOOT? oh no)</p>
          <span className='md:hidden'><WithLove/></span>
        </div>
        <span className='max-md:hidden'><WithLove/></span>
      </div>
    </section>
  );
}

function WithLove(){
  return (
    <p className='flex flex-row gap-1'>Made with <img src={heart} className='inline-icon h-2 md:h-4 w-2 md:w-4 translate-y-1.5'/> by @indiesealdev</p>
  );
}

export default Footer