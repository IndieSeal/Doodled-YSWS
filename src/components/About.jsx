import '../css/About.css'
import '../css/Animation.css'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function About() {
    return (
        <section id='about' className='w-full'>
            <div className='text-fluid flex flex-col md:flex-row gap-8 md:gap-[5vw] w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <div className='flex flex-col gap-3 md:gap-10 md:w-2/3 md:mt-3'>
                    <p className='font-bold text-2xl title-fluid'>What is this?</p>
                    <p className='mb-6'>Doodled is a YSWS program that encourages you to explore your creativity by making your own art and putting it into your own software. Make a game, a visual novel, a website or whatever you’ve been wanting to create.</p>
                </div>
            </div>
        </section>
    );
}

export default About