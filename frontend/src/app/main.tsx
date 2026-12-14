import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
// import App from './App.tsx'
import RenderLandingPage from '../pages/LandingIntro'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      {/* <App /> */}
      <RenderLandingPage />
    </BrowserRouter>
  </StrictMode>,
)
