import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PostsList from './text.jsx'
import NamesList from './text.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <NamesList/>
  </StrictMode>,
)

