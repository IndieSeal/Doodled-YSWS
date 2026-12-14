import { dino_nuggie } from '../assets/assets'
import '../css/Doodled.css'

/*function Doodle(){
    return (
        <img className='doodle [transform:rotateY(180deg)]' src={dino_nuggie}></img>
    );
}*/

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