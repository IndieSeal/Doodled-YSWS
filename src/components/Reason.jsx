import { useEffect, useState } from 'react'
import '../css/Reason.css'
import '../css/Animation.css'
import { doodlepack, duck, vampire_f, axolotl, orph_bake1, orph_bake2, orph_scared_b, orph_scared, dino_nuggie, ink_splat } from '../assets/assets'
import { WaterImage } from './Animation'
import { DoodleOverOnView } from './Doodles'
import { DoodleLayer } from './Components'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function Reason() {
    return (
        <section id='reason' className='overflow-x-clip relative isolate w-full'>
            <DoodleLayer items={[
                { src: duck, top: '5%', left: '2%' },
                { src: dino_nuggie, top: '25%', left: '80%' },
                { src: vampire_f, top: '60%', left: '0%' },
                { src: axolotl, top: '85%', left: '84%' }
            ]}/>
            <div className='text-fluid flex flex-col items-center gap-2 md:gap-4 w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <p className='title-xl-fluid text-center'>What's the point?</p>
                <div className='flex flex-col items-center gap-3 md:gap-10'>
                    <p className='text-center'>We’ve all had ideas that we’ve wanted to bring to life, but sometimes we stop ourselves before even starting.<br/>
                        Maybe you think your drawing skills aren’t good enough. Maybe your idea seems too big, too expensive or too difficult to make.
                    </p>
    
                    <h1 className='text-center broken-font title-fluid font-normal rotate-[-1deg] max-md:my-4'><span className='sketchy-underline'>We want to break those barriers.</span></h1>
    
                    <div className='wrapper md:mt-3'>
                        <div className='col'>
                            <p className='sketchy-border padded item anim-hover text-center' style={{ order: 1, '--sketch-bg': 'var(--white)' }}>Doodled is a YSWS program that encourages you to explore your creativity by making art and putting it into software.</p>
                            <p className='sketchy-border padded item anim-hover text-center' style={{ order: 3, '--sketch-bg': 'var(--yellow)', '--degree': '-1deg' }}>Make a game, a visual novel, a website or whatever you’ve been wanting to create.<br/><br/>We want to see the different mediums you use and how you apply your artwork in it!</p>
                        </div>
                        <div className='col col-offset'>
                            <p className='sketchy-border padded item anim-hover text-center' style={{ order: 2, '--sketch-bg': 'var(--yellow)' }}>And don’t worry about what your art is supposed to look like. It doesn’t need to follow a particular style, be perfectly polished, or even look like what you’d call a doodle. Experiment and make something you’re comfortable with.</p>
                            <p className='sketchy-border padded item anim-hover text-center' style={{ order: 4, '--sketch-bg': 'var(--white)', '--degree': '-1deg' }}>You don’t need to be an artist to start creating. And who knows? You might end up liking the result more than you thought.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Reason