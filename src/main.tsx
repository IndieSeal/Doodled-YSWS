import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import './css/cursor.css'

//import Loader from './components/Loader'
//import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Make from './components/Make'
import Reason from './components/Reason'
//import Animation from './components/Animation'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
//Will be inteegrated later
//import SkyParticles from './components/SkyParticles'
import { Separator } from './components/Components'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <svg width="0" height="0" style={{ position: 'absolute' }}>
      <filter id="sketchy">
        <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
      </filter>
      <filter id="sketchy2">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="7" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
      </filter>
    </svg>
 
    
    <Hero/>
    {/*<Header/>*/} 
    <About/>
    <Separator/>
    <Make/>
    <Separator/>
    <Reason/>
    <Separator/>
    {/* <Animation/> */}
    {/* <Separator/> */}
    <FAQ/>
    <Footer/>
  </StrictMode>,
)
