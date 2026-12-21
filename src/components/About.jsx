import '../css/About.css'
import '../css/Animation.css'
import { silly_cat, doodlepack, snake_revolver } from '../assets/assets'
import { DoodleLayer } from './Components'
import { DoodleOverOnView } from './Doodles'
import { WaterImage } from './Animation'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function About() {
    return (
        <section id='about' className='overflow-x-clip relative isolate w-full'>
            <DoodleLayer items={[
                { src: silly_cat, top: '0%', left: '2%' },
                { src: snake_revolver, top: '60%', left: '87%' }
            ]}/>
            <div className='text-fluid flex flex-col md:flex-row gap-8 md:gap-[5vw] w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <div className='flex flex-col gap-3 md:flex-1 md:min-w-0 md:mt-3'>
                    <p className='title-xl-fluid'>What is this?</p>
                    <p className='mb-6'>Doodled is a YSWS program that encourages you to explore your creativity by making your own art and putting it into your own software. Make a game, a visual novel, a website or whatever you’ve been wanting to create.</p>
                </div>
                <div className='md:w-[clamp(220px,30vw,340px)] md:shrink-0'>
                    <DoodleOverOnView className='w-full min-w-[220px] max-w-[340px]'>
                        <img className='w-full aspect-square' src={doodlepack}/>
                    </DoodleOverOnView>
                </div>
            </div>
        </section>
    );
}

export default About