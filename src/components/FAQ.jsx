import { useEffect, useState } from 'react'
import '../css/FAQ.css'
import '../css/Animation.css'

import { orph_bake1, orph_bake2, no_ai, allowed_ages } from '../assets/assets'
import { WaterImage } from './Animation'

function FAQ() {
  const [frameI, setFrameI] = useState(1);
  const delayBetweenDoodles = 1500;

  useEffect(() => {
    const interval = setInterval(() => setFrameI(i => i + 1), delayBetweenDoodles);
    return () => clearInterval(interval);
  }, [])

  const orph_bake = (frameI % 2) == 0 ? orph_bake1 : orph_bake2;

  return (
    <section id='faq' className="text-fluid flex flex-col w-[90%] md:w-[75%] mx-auto mb-12 gap-4">
      <h2 className='font-bold'>Frequently Asked Questions</h2>

      <div className='flex flex-col gap-5'>
        { /* Participation */ }
        <details className='sketchy-border' style={{ '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Who can join?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
              <p>
                •  Anyone who is 13-18 years old! Feel free to join and make some dope projects &lt;3
              </p>
              <WaterImage url={allowed_ages} className='w-full mx-auto min-w-[220px] max-w-[340px] aspect-square scale-[1.1]'/>
          </div>
        </details>

        { /* Question about AI */ }
        <details className='sketchy-border' style={{ '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Can I use AI?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
              <p>
                  •  Any <span className='sketchy-underline s text-red-500'>AI Art</span> found in your project will make your project be <span className='text-red-500'>rejected</span>.
                  <br/><br/>
                  •  In the case of code, AI can help you with debugging, though we HIGHLY recommend avoiding it, as we're trying to learn new things!
              </p>
              <WaterImage url={no_ai} className='w-full mx-auto min-w-[220px] max-w-[340px] aspect-square scale-[1]'/>
          </div>
        </details>

        { /* Valid ship */ }
        <details className='sketchy-border' style={{ '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>What counts as a valid ship?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  You cannot use already existing artwork, it's gotta be fresh out of the oven and made by you.</p>
            <p>•  You have to show that there's actual effort put into your doodles.</p>
            <WaterImage url={orph_bake} className='w-full mx-auto min-w-[220px] max-w-[340px] aspect-square scale-[1.2]'/>
          </div>
        </details>
      </div>
    </section>
  );
}

export default FAQ