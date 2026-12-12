import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { fullName, portfolio } from './data/portfolio'
import './styles.css'
import './dark-mode.css'

document.title = [fullName, portfolio.roles[0]].filter(Boolean).join(' | ')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
