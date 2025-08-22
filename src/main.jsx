import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SuperHeroesProvider } from './contexts/SuperHeroesContext.jsx'
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById('root')).render(
        <BrowserRouter>
          <StrictMode>
            <SuperHeroesProvider>
              <App />
            </SuperHeroesProvider>
          </StrictMode>
        </BrowserRouter>
)
