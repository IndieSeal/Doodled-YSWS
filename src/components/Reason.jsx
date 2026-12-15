import { useEffect, useState } from 'react'
import '../css/Reason.css'
import '../css/Animation.css'
import { doodlepack, orph_bake1, orph_bake2, orph_scared_b, orph_scared, dino_nuggie } from '../assets/assets'
import { WaterImage } from './Animation'
import { DoodleOverOnView } from './Doodles'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function Reason() {
    return (
        <section id='reason' className='w-full'>
            <div className='text-fluid flex flex-col md:flex-row gap-8 md:gap-[5vw] w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <div className='flex flex-col md:w-1/3 max-md:items-center'>
                    <p className='font-bold text-2xl title-fluid'>What's the point?</p>
                    <p className='mb-6 max-md:text-center'>Your doodles <b>MUST</b> be an important part of your project.</p>

                    <DoodleOverOnView>
                        <WaterImage url={doodlepack} className='w-full min-w-[220px] max-w-[340px] aspect-square'/>
                    </DoodleOverOnView>
                </div>
                <div className='flex flex-col gap-3 md:gap-10 md:w-2/3 md:mt-3'>
                    <p>We’ve all had ideas that we’ve wanted to bring to life, but sometimes we stop ourselves before even starting.<br/>
                        Maybe you think your drawing skills aren’t good enough. Maybe your idea seems too big, too expensive or too difficult to make.
                        <br/><br/>
                        <p className='font-bold'>We want to break those barriers.</p>
                        <br/>
                        Doodled is a YSWS program that encourages you to explore your creativity by making art and putting it into software. Make a game, a visual novel, a website or whatever you’ve been wanting to create.
                        <br/>
                        And don’t worry about what your art is supposed to look like. It doesn’t need to follow a particular style, be perfectly polished, or even look like what you’d call a doodle. Experiment and make something you’re comfortable with.
                        <br/>
                        You don’t need to be an artist to start creating. And who knows? You might end up liking the result more than you thought.</p>
                </div>
            </div>
        </section>
    );
}

export default Reason