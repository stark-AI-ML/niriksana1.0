import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import IndiaCyberMap from './indiaMap.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <IndiaCyberMap></IndiaCyberMap> */}
    <App></App>
  </StrictMode>,
)
