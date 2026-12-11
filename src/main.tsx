import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import About from './components/About.jsx'
import Animation from './components/Animation.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'
import { Separator } from './components/Components.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header/>
    <Hero/>
    <Separator/>
    <About/>
    <Separator/>
    <Animation/>
    <Separator/>
    <FAQ/>
    <Footer/>
  </StrictMode>,
)
