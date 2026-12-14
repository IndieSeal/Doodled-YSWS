import { useState } from 'react';
import { useInView } from "react-intersection-observer";
import { dino_nuggie, doodle_over } from '../assets/assets';
import '../css/Doodled.css';

/*function Doodle(){
    return (
        <img className='doodle [transform:rotateY(180deg)]' src={dino_nuggie}></img>
    );
}*/

export function DoodleOver({children}){
    const [opacity, setOpacity] = useState(0);
    const [inverseOpacity, setInverseOpacity] = useState(1);
    const [startOpacity, setStartOpacity] = useState(false);
    
    const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.1,
        onChange: (inView, entry) => {
            if(inView) setTimeout(() => { setStartOpacity(true); setOpacity(1); setInverseOpacity(0); }, 1000);
        }
     });
    
    return (
        <div ref={ref} className='relative inline-block'>
            <img className='absolute size-full object-fill pointer-events-none z-10' style={{ opacity: inverseOpacity, transition: 'opacity 1.5s' }} src={doodle_over} />
            <div style={{ opacity: opacity, transition: 'opacity 1.5s' }}>
                {children}
            </div>
        </div>
    );
}

// I'm unsure on why tab got so HUGE, and I honestly got no idea on how to fix it
function Doodles() {
    /*const containerRef = useRef(null);
    
    function spawnDoodle(){
        const container = containerRef.current;

        const maxX = Math.max(0, container.clientWidth - 100);
        const maxY = Math.max(0, container.clientHeight - 100);
        const angle = Math.floor(Math.random() * 31) - 15;
    }*/

    return (
        <section className='flex flex-col absolute gap-30'>
            <img className='doodle' src={dino_nuggie}></img>    
            <img className='doodle' src={dino_nuggie}></img>
        </section>
    );
}

export default Doodles