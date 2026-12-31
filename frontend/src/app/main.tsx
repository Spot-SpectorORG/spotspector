import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
// import App from './App.tsx'
import RenderLandingPage from '../pages/LandingIntro'
import {TracksPage} from '../pages/TracksPage'
import {AlbumsPage} from '../pages/AlbumsPage'
import {GenresPage} from '../pages/GenresPage'
import { Navbar } from '../widgets/Navbar'
import PlayBar from '../widgets/PlayBar'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <PlayBar/>
      <Routes>

        <Route path='/' element={<>
          <RenderLandingPage />

        </>} />
        <Route path='/tracks' element={
          <>
            <TracksPage />

          </>} />
        <Route path='/albums' element={<>
          <AlbumsPage />

        </>} />
        <Route path='/genres' element={<>
          <GenresPage />

        </>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
