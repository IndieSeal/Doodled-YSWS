import { useEffect, useState } from 'react'
import '../css/About.css'
import '../css/Animation.css'
import { doodlepack, orph_bake1, orph_bake2 } from '../assets/assets'
import { WaterImage } from './Animation'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function About() {
    return (
        <section id='about' className='flex flex-col md:flex-row gap-8 md:gap-[5vw] w-full md:w-[65%] mx-auto px-6 md:px-0'>
            <div className='flex flex-col md:w-1/3 max-md:items-center'>
                <p className='font-bold text-2xl md:text-[clamp(1.5rem,2.4vw,3rem)]'>About</p>
                <p className='mb-6 max-md:text-center md:text-[clamp(1rem,1.7vw,2rem)]'>Your doodles <b>MUST</b> be an important part of your project.</p>

                <WaterImage url={doodlepack} className='w-full min-w-[220px] max-w-[340px] aspect-square scale-[1.2]'/>
            </div>
            <div className='flex flex-col gap-3 md:gap-10 md:w-2/3 md:mt-3 text-base md:text-[clamp(1rem,1.7vw,2rem)]'>
                <p><b>Doodled</b> is a (draft)YSWS Program where we want you to take the first step, to stop feeling afraid about your art skills.
                <br/><br/>You make games, websites or anything that involves making visuals! Then, make it exist and make sure that those doodles are a core part of your project.
                </p>
            </div>
        </section>
    );
}

export default About