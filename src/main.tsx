import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import Header from './components/Header.tsx'
import App from './components/App.tsx'
import About from './components/About.jsx'
import Animation from './components/Animation.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header/>
    <App/>
    <About/>
    <Animation/>
  </StrictMode>,
)
