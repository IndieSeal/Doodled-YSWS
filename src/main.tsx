import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import App from './components/App.tsx'
import Header from './components/Header.tsx'
import Animation from './components/Animation.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header/>
    <App/>
    <Animation/>
  </StrictMode>,
)
