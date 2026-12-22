import '../css/Hero.css'
import '../css/Animation.css'
import { RSVP_HREF } from './Header.jsx'
import { fat_seal, dead_fish, orph_scared, heart, ink_waves, logo, logo_black, rsvp_mountain, orph_scared_b } from '../assets/assets';
import { DoodleOverOnView } from './Doodles'
import { DoodleLayer } from './Components'

function Footer() {
  return (
    <footer className='overflow-clip relative isolate mt-16 md:mt-8 text-white'>
      <DoodleLayer items={[
          { src: orph_scared, top: '6%', left: '0%' }
        ]}/>
      <div className='flex flex-col items-center w-[90%] md:w-[75%] mx-auto text-black'>
        <p className='md:absolute self-start md:m-[1.2em]'>psst.. you should totally rsvp</p>
        
        <DoodleOverOnView scale={1}>
          <a href={RSVP_HREF} target='_blank'>
            <img className='w-[30em] scale-[1.2] object-contain md:-mb-[1em]' src={rsvp_mountain}/>  
          </a>
        </DoodleOverOnView>
      </div>
      <div className="flex w-full h-[5em] md:h-[12.75em] overflow-hidden">
        <div className="ink-drip rev" style={{'--ink-path': `url(${ink_waves})`}}/>
      </div>
      <section className="-mt-px relative isolate hero-color text-fluid flex flex-col items-center w-full pb-12">
        <DoodleLayer items={[
          { src: fat_seal, top: '20%', left: '75%' },
          { src: dead_fish, top: '-40%', left: '70%' }
        ]}/>
        <div className='flex flex-row w-full justify-evenly items-center my-8 gap-4 -mt-[1.25em] md:-mt-[2.5em]'>
          <div className='flex flex-col w-[90%] mx-auto'>
            <img src={logo} className='w-32 mb-2'/>
            <b>Make something awesome!</b>
            <div className='flex flex-col md:flex-row gap-[5%] md:items-center'>
              <p className='text-fluid w-full md:w-[40%]'>
                Hack Club is a 501(c)(3) nonprofit. We believe you learn best by building, so we’re creating community and providing grants so you can make awesome projects.
                <br/>Read about Hack Club in The Wall Street Journal, CBS News, and NASA.gov, or watch us on stage with AMD CEO Lisa Su at CES.
              </p>
              <div className='flex flex-col gap-4 max-md:mt-6'>
                <div className='flex flex-col gap-2 w-fit'>
                  <a href='https://hackclub.com/' target='_blank' className='sketchy-underline s'>Hack Club</a>
                  <a href='https://forms.hackclub.com/bounty' target='_blank' className='sketchy-underline s'>Fulfillment Bounty</a>
                  <a href='https://hackclub.com/privacy-and-terms' target='_blank' className='sketchy-underline s'>Terms & Privacy</a>
                  <a href='https://security.hackclub.com/' target='_blank' className='sketchy-underline s'>Security</a>
                  <div className='mt-4'>
                    <span><WithLove/></span>
                    <p>Sponsored by <span className='sponsored'>@MostLime</span> (ty &lt;3)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}

function WithLove(){
  return (
    <p className='flex flex-row gap-1'>Made with <img src={heart} className='inline-icon h-2 md:h-4 w-2 md:w-4 translate-y-1.5'/> by <span className='sponsored'>@indiesealdev</span></p>
  );
}

export default Footer