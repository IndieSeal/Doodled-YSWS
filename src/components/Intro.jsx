import { useState } from 'react';

import '../css/Intro.css';
import { logo } from '../assets/assets';

function Intro({children}) {
    const [loaded, setLoaded] = useState(false);
    const [introLoaded, setIntroLoaded] = useState(false);
    const [opacityVal, setOpacityVal] = useState(0);

    function onIntroDone(){
        setIntroLoaded(true);

        const duration = 1000;
        const startTime = performance.now();

        function fade(timestamp) {
            const progress = Math.min((timestamp - startTime) / duration, 1);

            setOpacityVal(1 - Math.pow(1 - progress, 3));
            if (progress < 1) requestAnimationFrame(fade);
        }

        requestAnimationFrame(fade);
    }

    return (
        <>
            <section className='flex flex-col relative min-h-screen text-center justify-center items-center w-[90%] md:w-[75%] mx-auto mb-12'>
                <img src={logo} id="intro-element" onAnimationEnd={onIntroDone} className={`${ loaded ? 'loaded' : ''} ${ introLoaded ? 'introLoaded' : ''} h-full max-h-[500px]`} onLoad={() => setLoaded(true)}></img>
            </section>
            <div style={{opacity: opacityVal}}>
                {children}
            </div>  
        </>
  );
}

export default Intro