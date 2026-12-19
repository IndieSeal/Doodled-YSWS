import '../css/Animation.css'
import '../css/Make.css'
import { astronaut_gravity, enjoying_gravity } from '../assets/assets'
import { DoodleLayer } from './Components'

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function Make() {
    return (
        <section id='make' className='overflow-x-clip relative isolate w-full'>
            <DoodleLayer items={[
                { src: astronaut_gravity, top: '5%', left: '2%' },
                { src: enjoying_gravity, top: '65%', left: '80%' }
            ]}/>
            <div className='text-fluid flex flex-col items-center gap-4 md:gap-[16] w-full md:w-[65%] mx-auto px-6 md:px-0'>
                <p className='title-xl-fluid'>Make it happen!</p>
                <div className='flex flex-col md:flex-row gap-4'>
                    <Box title='Get an idea!' numb={1}
                        text='Start by imagining an idea or pick up an unfinished project. Try out different art styles and mediums, and do whatever you enjoyed doing most!'/>
                    <Box title='Create it!' numb={2}
                        text='Once you’ve got something you like, start drawing whatever your project may need (characters, backgrounds, interfaces and more :0).'/>
                    
                </div>
                <Box title='Build & Ship' numb={3}
                    text='Then put everything you’ve done together and ship it!'/>
            </div>
        </section>
    );
}

function Box({title = '', text = '', numb = 1}){
    return (
        <div className='flex flex-col gap-2 sketchy-border padded box'>
            <div className='flex flex-row title'>
                <div className='number'>{numb}</div>
                <b>{title}</b>
            </div>
                    
            <p>{text}</p>
        </div>
    );
}

export default Make