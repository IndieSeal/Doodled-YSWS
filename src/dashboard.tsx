import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import './css/cursor.css'

import Account from './components/dashboard/Account'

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
 
    <Account/>
  </StrictMode>,
)