import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { closeProjectModal, projectMediaTriggerId } from '../router'
import type { AppLocation } from '../router'
import type { LocaleContent, LocalizedCaseStudy } from '../types'
import { LanguageToggle } from './LanguageToggle'
import { ProjectDetail } from './ProjectDetail'

type ProjectDialogProps = Readonly<{
  study: LocalizedCaseStudy
  content: LocaleContent
  location: AppLocation
}>

const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

// A short downward exit suggests dismissal without making readers wait for a full slide.
const sheetExit = {
  frames: [{ opacity: 0, transform: 'translateY(32px)' }],
  timing: { duration: 210, easing: 'ease-in', fill: 'forwards' },
} as const

// Ease out just after the 460ms sheet entrance so the artwork settles last.
const artworkEntrance = { duration: 580, easing: 'cubic-bezier(.22,.75,.22,1)' }

function dismiss(panel: HTMLDivElement | null) {
  if (!panel || panel.dataset.leaving) return
  if (!panel.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    closeProjectModal()
    return
  }
  panel.dataset.leaving = 'true'
  const exit = panel.animate([...sheetExit.frames], sheetExit.timing)
  // Browser Back may already have removed the panel during the exit.
  exit.onfinish = () => { if (panel.isConnected) closeProjectModal() }
}

export function ProjectDialog({ study, content, location }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  // Measure the artwork before the sheet animates. Offscreen sources use the sheet entrance alone.
  useLayoutEffect(() => {
    const panel = dialogRef.current
    if (!panel?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const source = document.getElementById(projectMediaTriggerId(study.id))
    const target = panel.querySelector<HTMLElement>('.detail-media')
    if (!target || !source) return
    const from = source.getBoundingClientRect()
    if (!from.height || from.bottom <= 0 || from.top >= window.innerHeight) return
    const to = target.getBoundingClientRect()
    if (!to.width || !to.height) return
    const x = from.left - to.left + (from.width - to.width) / 2
    const y = from.top - to.top + (from.height - to.height) / 2
    const animation = target.animate([
      { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height})` },
      { transform: 'none' },
    ], artworkEntrance)
    return () => animation.cancel()
  }, [study.id])

  useEffect(() => {
    const appRoot = document.getElementById('root')
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingRight
    const previousRestoration = window.history.scrollRestoration
    const previousInert = appRoot?.inert ?? false
    const previousAriaHidden = appRoot?.getAttribute('aria-hidden') ?? null
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    if (appRoot) {
      appRoot.inert = true
      appRoot.setAttribute('aria-hidden', 'true')
    }
    window.history.scrollRestoration = 'manual'
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    dialogRef.current?.querySelector<HTMLButtonElement>('[data-dialog-close]')?.focus({ preventScroll: true })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        dismiss(dialogRef.current)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(focusableSelector))
      const first = focusable[0]
      const last = focusable.at(-1)
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const handleFocusIn = (event: FocusEvent) => {
      const dialog = dialogRef.current
      if (!dialog || dialog.contains(event.target as Node)) return
      dialog.querySelector<HTMLElement>('[data-dialog-close]')?.focus({ preventScroll: true })
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', handleFocusIn)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('focusin', handleFocusIn)
      if (appRoot) {
        appRoot.inert = previousInert
        if (previousAriaHidden === null) appRoot.removeAttribute('aria-hidden')
        else appRoot.setAttribute('aria-hidden', previousAriaHidden)
      }
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPadding
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  const closeButton = (
    <button className="text-control" type="button" onClick={() => dismiss(dialogRef.current)} data-dialog-close>
      {content.detail.close}
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M5 15 15 5" /></svg>
    </button>
  )

  return createPortal(
    <div className="dialog-backdrop" onMouseDown={event => event.target === event.currentTarget && dismiss(dialogRef.current)}>
      <div className="dialog-shell" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={`detail-title-${study.id}`} aria-describedby={`detail-description-${study.id}`}>
        <ProjectDetail
          study={study}
          content={content}
          mode="dialog"
          closeControl={closeButton}
          headerExtra={<LanguageToggle content={content} location={location} />}
        />
      </div>
    </div>,
    document.body,
  )
}
