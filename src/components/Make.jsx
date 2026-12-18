import '../css/Animation.css'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function Make() {
    return (
        <section id='make' className='overflow-x-clip relative isolate w-full'>
            <div className='text-fluid flex flex-col md:flex-row gap-8 md:gap-[5vw] w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <div className='flex flex-col gap-3 md:gap-10 md:w-2/3 md:mt-3'>
                    <p className='title-xl-fluid'>Make it happen!</p>
                    <p>Finally make that project you’ve been wanting to make!</p>
                    <p>Start by imagining an idea or pick up an unfinished project. Try out different art styles and mediums, and do whatever you enjoyed doing most!</p>
                    <p>Once you’ve got something you like, start drawing whatever your project may need (characters, backgrounds, interfaces and more :0).</p>
                    <p>Then put everything you’ve done together and ship it!</p>
                </div>
            </div>
        </section>
    );
}

export default Make