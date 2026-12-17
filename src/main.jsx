import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/exo'
import '@fontsource-variable/exo-2'
import './index.css'
import App from './App.jsx'
import { LangProvider } from './i18n.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>,
)
