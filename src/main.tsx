import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { site } from './config/site'

document.title = site.siteTitle
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
