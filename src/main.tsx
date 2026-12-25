import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './assets/fonts/icons.css'
import './index.css'
import App from './App.tsx'
import { articleSlug, loadArticle } from './blog/store'

async function start() {
  const root = document.getElementById('root')!
  // An article's text must be here before React takes over its pre-written page.
  const slug = articleSlug(window.location.pathname)
  if (slug) await loadArticle(slug).catch(() => {})

  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )
  // The not-found file answers every unknown address, so it is drawn afresh.
  if (root.firstElementChild && !root.hasAttribute('data-not-found')) hydrateRoot(root, app)
  else createRoot(root).render(app)
}

start()
