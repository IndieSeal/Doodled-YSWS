import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Animation from './components/Animation'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import { Separator } from './components/Components'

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
