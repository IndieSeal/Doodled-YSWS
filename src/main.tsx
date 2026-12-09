import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Header from './Header.tsx'
import Animation from './Animation.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header/>
    <App/>
    <Animation/>
  </StrictMode>,
)
