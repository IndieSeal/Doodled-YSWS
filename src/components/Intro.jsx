import { useState } from 'react';

import '../css/Intro.css';
import { logo } from '../assets/assets';

function Header() {
    const [loaded, setLoaded] = useState(false);

    return (
        <section className='flex flex-col min-h-screen text-center justify-center items-center w-[90%] md:w-[75%] mx-auto mb-12'>
            <img src={logo} id="intro-element" className={`${ loaded ? 'loaded' : ''} h-full max-h-[500px]`} onLoad={() => setLoaded(true)}></img>
        </section>
  );
}

export default Header
