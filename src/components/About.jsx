import { useEffect, useState } from 'react'
import '../css/About.css'
import '../css/Animation.css'
import { doodlepack, orph_bake1, orph_bake2, orph_scared_b, orph_scared, dino_nuggie } from '../assets/assets'
import { WaterImage } from './Animation'
import { DoodleOverOnView } from './Doodles'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function About() {
    return (
        <section id='about' className='w-full'>
            <div className='text-fluid flex flex-col md:flex-row gap-8 md:gap-[5vw] w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <div className='flex flex-col md:w-1/3 max-md:items-center'>
                    <p className='font-bold text-2xl title-fluid'>About</p>
                    <p className='mb-6 max-md:text-center'>Your doodles <b>MUST</b> be an important part of your project.</p>

                    <DoodleOverOnView onDone={null} >
                        <WaterImage url={doodlepack} className='w-full min-w-[220px] max-w-[340px] aspect-square'/>
                    </DoodleOverOnView>
                </div>
                <div className='flex flex-col gap-3 md:gap-10 md:w-2/3 md:mt-3'>
                    <p><b>Doodled</b> is a (draft)YSWS Program where we want you to take the first step, to stop feeling afraid about your art skills.
                    <br/><br/>You make games, websites or anything that involves making visuals! Then, make it exist and make sure that those doodles are a core part of your project.
                    </p>
                    <div className='flex flex-col w-full'>
                        <p>Take it from idea, and make it into something real!</p>
                        <div className='flex flex-row w-full justify-center items-center gap-4'>
                            <img className='min-w-[112px] max-w-[224px] object-contain' src={orph_scared_b}/>
                            <p> --&gt; </p>
                            <img className='min-w-[64px] max-w-[128px] object-contain' src={orph_scared}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About