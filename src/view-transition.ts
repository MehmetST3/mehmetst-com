let current: symbol | undefined

// Only the newest snapshot owns the motion styles, including during rapid reversals.
export function transitionView(kind: 'sky' | 'tr' | 'en', update: () => void) {
  const root = document.documentElement
  const scene = document.querySelector<HTMLElement>('.landscape')
  if (scene && !current) {
    root.style.setProperty('--held-scene', getComputedStyle(scene).transform)
  }
  // Capture only the outgoing theme. The incoming page stays live under the fading snapshot.
  root.classList.toggle('capture-sky', kind === 'sky')
  root.classList.toggle('changing-sky', kind === 'sky')
  root.dataset.motion = kind
  // Commit the held transform before the browser captures the outgoing frame.
  if (scene) void scene.offsetWidth
  const owner = Symbol(kind)
  current = owner
  const transition = document.startViewTransition(() => {
    if (current === owner) root.classList.remove('capture-sky')
    update()
  })
  const release = () => {
    if (current !== owner) return
    current = undefined
    delete root.dataset.motion
    root.classList.remove('changing-sky', 'capture-sky')
    root.style.removeProperty('--held-scene')
  }
  void transition.finished.then(release, release)
}
