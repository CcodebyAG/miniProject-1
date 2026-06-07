import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // ✅ Add this line (may already be there)
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)