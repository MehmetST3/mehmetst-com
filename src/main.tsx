import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { readLocation } from './router'
import './styles.css'

document.documentElement.classList.add('js')

const root = document.getElementById('root')!
const initialLocation = readLocation()
const app = (
  <StrictMode>
    <App initialLocation={initialLocation} />
  </StrictMode>
)

if (root.childElementCount > 0 && initialLocation.route.kind === 'home') {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
