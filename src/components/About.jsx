import { useEffect, useState } from 'react'
import '../css/About.css'
import '../css/Animation.css'
import { doodlepack, orph_bake1, orph_bake2 } from '../assets/assets'
import { WaterImage } from './Animation'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function About() {
    const [frameI, setFrameI] = useState(1);
    const delayBetweenDoodles = 1500;

    useEffect(() => {
        const interval = setInterval(() => setFrameI(i => i + 1), delayBetweenDoodles);
        return () => clearInterval(interval);
    }, [])

    const orph_bake = (frameI % 2) == 0 ? orph_bake1 : orph_bake2;

    return (
        <section id='about' className='flex justify-left flex-row w-[65%] mx-auto mt-12'>
            <div className='flex flex-col w-[28%] mr-24'>
                <p className='text-xl font-bold'>About</p>
                <p className='w-full h-20'>Your doodles <b>MUST</b> be an important part of your project.</p>
                <div className='flex flex-col gap-8'>
                    <WaterImage url={doodlepack} className='w-full aspect-square'/>
                    <WaterImage url={orph_bake} className='w-full aspect-square scale-[1.25]'/>
                </div>
            </div>
            <div className='flex flex-col mt-3 gap-2 w-[60%]'>
                <p><b>Doodled</b> is a (draft)YSWS Program where we want you to take the first step, to stop feeling afraid about your art skills.
                You make games, websites or anything that involves making visuals! Then, make it exist and make sure that those doodles are a core part of your project.
                </p>
                <p>You cannot use already existing artwork, it's gotta be fresh out of the oven and made by you.</p>
                <p>You have to show that there's actual effort put into your doodles.</p>
                <p>Any <span className='sketchy-underline s text-red-500'>AI Art</span> found in your project will make your project be <span className='text-red-500'>rejected</span>.</p>
            </div>
        </section>
    );
}

export default About