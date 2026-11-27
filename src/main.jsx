import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { holdMedia } from './lib/release.js'

// The hero art loads first; App releases the rest of the page's media as the intro plays (lib/release.js).
holdMedia()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
