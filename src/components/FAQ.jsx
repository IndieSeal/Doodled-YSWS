import { useEffect, useState } from 'react'
import '../css/FAQ.css'
import '../css/Animation.css'
import { DoodleOverOnView } from './Doodles'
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
      <h2 className='title-xl-fluid flex flex-row items-end gap-2'>Frequently Asked Questions<p className='text-xs-fluid'> (probably)</p></h2>

      <div className='flex flex-col gap-5'>
        { /* Legit? */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--hack)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Is this legit?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
              <p>
                •  Yess! Hack Club is a 501(c)(3) nonprofit and the largest teen-led coding community, with more than 50,000 teens building projects! Hack Club is supported by partners like GitHub, AMD, NASA and more!
              </p>
          </div>
        </details>

        { /* Participation */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--hack)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Who can join?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
              <p>•  Anyone who is 13-18 years old! From any part of the whole round globe :D!</p>
              <p>•  Feel free to join and make some dope projects &lt;3</p>
              <DoodleOverOnView>
                <WaterImage url={allowed_ages} className='w-full mx-auto min-w-[220px] max-w-[340px] aspect-square -translate-x-3 -translate-y-3 md:scale-[1.3]'/>
              </DoodleOverOnView>
          </div>
        </details>

        { /* Time spent */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--hack)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>What time counts?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  In this event we are tracking time spent coding tracked using Hackatime.</p>
            <p>•  When doing artwork, you can track your time spent drawing with Lapse, up to 40% of your project’s time.</p>
          </div>
        </details>

        { /* Experience */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--art)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Do I need to know how to draw?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Nope! Doodled is about experimenting and creating your own style. You don’t need prior experience.</p>
          </div>
        </details>

        { /* Clear doodle up */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--art)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Does my art have to look like a doodle?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Nope! We aren’t enforcing a particular art style. Feel free to make hand-drawn or digital drawings, pixel art, vector art, etc. Make art that feels yours!</p>
            <DoodleOverOnView>
              <WaterImage url={orph_bake} className='w-full mx-auto min-w-[220px] max-w-[340px] aspect-square -translate-x-3 md:scale-[1.5]'/>
            </DoodleOverOnView>
          </div>
        </details>

        { /* Art Types */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--art)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>What kind of art can I make?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Any original hand-drawn or digital drawings, pixel art or vector art.</p>
            <p>•  We won’t accept ASCII art or AI-generated images.</p>
            <p>•  It would be awesome if you can make small animations, but it isn’t required.</p>
          </div>
        </details>

        { /* Project Types */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--project)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>What kinds of projects can I submit?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Any software project where your artwork is meaningfully integrated.</p>
            <p>•  Games, websites, visual novels and more are welcome!</p>
            <p>•  We aren’t accepting hardware projects as of now, and it is not planned.</p>
          </div>
        </details>

        { /* AI Usage */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--project)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Can I use AI?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  AI-generated “art” is not allowed and will result in rejection.</p>
            <p>•  For programming, AI may be used to assist you in code debugging, but we’re trying to learn new things, so we don’t encourage it.</p>
            <WaterImage url={no_ai} className='w-full mx-auto min-w-[220px] max-w-[340px] aspect-square scale-[1]'/>
          </div>
        </details>

        { /* Valid ship */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--project)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>What counts as a valid ship?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Artwork in your project must be original and created by you. Third-party artwork shouldn’t be used.</p>
            <p>•  Your art must be meaningfully integrated into your project, it shouldn’t just be added as decoration.</p>
            <p>•  We want to see genuine creative effort and experimentation, you don’t have to strive for artistic perfection.</p>
          </div>
        </details>

        { /* Double dipping */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--project)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>Can I submit projects from other Hack Club programs?</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Nope, sorry! Double dipping isn’t allowed.</p>
          </div>
        </details>

        { /* More */ }
        <details className='sketchy-border' style={{ '--sketch-bg': 'var(--extra)', '--sketch-inset': '-7px', '--sketch-width': '3px' }}>
          <summary>I have more questions!</summary>
          <div className='flex mt-2 pl-6 flex-col'>
            <p>•  Feel free to shoot us a message in Hack Club’s slack, in the <a>#doodled-help</a> channel.</p>
          </div>
        </details>
      </div>
    </section>
  );
}

export default FAQ