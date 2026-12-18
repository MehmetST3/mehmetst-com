import { useSyncExternalStore } from 'react'
import { transitionView } from '../view-transition'
import { homePath, sectionHash } from '../route-manifest'
import type { AppLocation } from '../router'
import type { LocaleContent } from '../types'
import { AppLink } from './AppLink'
import { LanguageToggle } from './LanguageToggle'
import { LogoMark } from './LogoMark'

type HeaderProps = Readonly<{
  content: LocaleContent
  location: AppLocation
}>

function subscribeTheme(update: () => void) {
  window.addEventListener('wind-theme', update)
  return () => window.removeEventListener('wind-theme', update)
}

type Theme = 'dark' | 'light'
let requestedTheme: Theme | undefined

function applyTheme(theme: Theme) {
  const root = document.documentElement
  if (requestedTheme === theme) requestedTheme = undefined
  root.dataset.theme = theme
  window.dispatchEvent(new Event('wind-theme'))
  try {
    localStorage.setItem('wind-theme', theme)
  } catch { /* The current tab can still switch themes. */ }
}

let pendingSky: HTMLImageElement | undefined

async function toggleTheme(button: HTMLButtonElement) {
  // A second press while loading cancels the first, just like reversing a running wave.
  if (pendingSky) {
    pendingSky = undefined
    return
  }
  const root = document.documentElement
  const target = (requestedTheme ?? root.dataset.theme) === 'light' ? 'dark' : 'light'
  if (document.querySelector('.landscape') && typeof Image.prototype.decode === 'function') {
    const next = target === 'dark' ? 'night' : 'wind'
    const mobile = window.matchMedia('(max-width: 760px)').matches
    const image = new Image()
    pendingSky = image
    image.src = `/images/${next}${mobile ? '-mobile.avif' : '.webp'}`
    try {
      // CSS backgrounds load after the snapshot. Decode before revealing the new sky.
      await image.decode()
    } catch {
      // Keep the theme usable even if the background cannot be downloaded.
    }
    if (pendingSky !== image) return
    pendingSky = undefined
    if (!button.isConnected) return
  }
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyTheme(target)
    return
  }
  const rect = button.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  root.style.setProperty('--origin', `${x}px ${y}px`)
  root.style.setProperty('--radius', `${Math.ceil(radius)}px`)
  requestedTheme = target
  transitionView('sky', () => applyTheme(target))
}

export function Header({ content, location }: HeaderProps) {
  const dark = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme !== 'light', () => true)
  const locale = content.locale
  return (
    <header className="site-header">
      <div className="header-inner">
        <AppLink className="site-brand" to={homePath(locale)} aria-label={content.aria.homeLink}>
          <LogoMark />
        </AppLink>
        <div className="header-controls">
          <nav aria-label={content.aria.mainNav}>
            <AppLink to={`${homePath(locale)}${sectionHash(locale, 'projects')}`}>{content.nav.projects}</AppLink>
            <AppLink className="nav-about" to={`${homePath(locale)}${sectionHash(locale, 'about')}`}>{content.nav.about}</AppLink>
            <AppLink to={`${homePath(locale)}${sectionHash(locale, 'contact')}`}>{content.nav.contact}</AppLink>
          </nav>
          <LanguageToggle content={content} location={location} />
          <button type="button" className="theme" aria-pressed={dark} onClick={event => toggleTheme(event.currentTarget)}
            aria-label={content.aria.darkTheme}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <g className="sun">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
              </g>
              <path className="moon" d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
