import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import activity from '../activity.json'
import type { Locale } from '../types'

const { start, counts, login } = activity
const total = counts.reduce((sum, count) => sum + count, 0)
const activeDays = counts.filter(Boolean).length
const DAYS_PER_WEEK = 7
const weeks = Math.ceil(counts.length / DAYS_PER_WEEK)
const pitch = 16
const dates = counts.map((_, i) => new Date(Date.parse(start) + i * 86400000))
// Local buckets distinguish occasional contributions from busy days, not GitHub's quartiles.
const contributionThresholds = [0, 1, 4, 10, 20]
const offsets: Record<string, number> = {
  ArrowLeft: -DAYS_PER_WEEK, ArrowRight: DAYS_PER_WEEK, ArrowUp: -1, ArrowDown: 1,
}
type Inspection = { day: number; tip?: { left: number; top: number } }
const subscribe = () => () => {}
const copy = {
  tr: { count: 'katkı', active: 'aktif gün', hint: 'GitHub katkıları. Gün seçmek için ok tuşlarını kullan' },
  en: { count: 'contributions', active: 'active days', hint: 'GitHub contributions. Use arrow keys to choose a day' },
}

export function Activity({ locale }: Readonly<{ locale: Locale }>) {
  const labels = copy[locale]
  const [{ day, tip }, setInspection] = useState<Inspection>({ day: counts.length - 1 })
  function hide() {
    setInspection(previous => previous.tip ? { day: previous.day } : previous)
  }
  // Render the interactive SVG after hydration; keep 370 marks out of the initial HTML.
  const interactive = useSyncExternalStore(subscribe, () => true, () => false)
  const frame = useRef<HTMLDivElement>(null)
  function inspect(cell: SVGRectElement, index: number) {
    const bounds = frame.current!.getBoundingClientRect()
    const rect = cell.getBoundingClientRect()
    setInspection({ day: index, tip: { left: rect.left + rect.width / 2 - bounds.left, top: rect.top - bounds.top } })
  }
  const visible = tip !== undefined
  useEffect(() => {
    if (!visible) return
    const outside = (event: PointerEvent) => {
      if (!frame.current?.contains(event.target as Node)) hide()
    }
    window.addEventListener('pointerdown', outside)
    window.addEventListener('resize', hide)
    return () => {
      window.removeEventListener('pointerdown', outside)
      window.removeEventListener('resize', hide)
    }
  }, [visible])
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
  const range = `${start} / ${dates.at(-1)!.toISOString().slice(0, 10)}`
  const value = `${date.format(dates[day])} · ${counts[day]} ${labels.count}`

  return (
    <div className="activity wrap" id="github">
      <figure>
        <figcaption>
          <a href={`https://github.com/${login}`} target="_blank" rel="noreferrer">
            GitHub <span>@{login}</span> <span aria-hidden="true">↗</span>
          </a>
          <span>{range}</span>
        </figcaption>
        <p><strong>{total}</strong> {labels.count} <strong>{activeDays}</strong> {labels.active}</p>
        <div ref={frame} className="calendar-frame" onPointerLeave={event => {
          if (event.pointerType === 'mouse') hide()
        }}>
        <div className="calendar-window" onScroll={hide}>
          {interactive && <svg className="calendar" viewBox={`0 0 ${pitch * weeks} 136`}
            role="slider" tabIndex={0} aria-label={labels.hint} onBlur={hide}
            aria-valuemin={0} aria-valuemax={counts.length - 1} aria-valuenow={day} aria-valuetext={value}
            onKeyDown={event => {
              if (event.key === 'Escape') hide()
              const offset = offsets[event.key]
              if (!offset) return
              event.preventDefault()
              const next = Math.min(counts.length - 1, Math.max(0, day + offset))
              const cell = event.currentTarget.querySelectorAll('rect')[next]!
              cell.scrollIntoView({ block: 'nearest', inline: 'nearest' })
              inspect(cell, next)
              requestAnimationFrame(() => {
                if (cell.isConnected && cell.ownerSVGElement === document.activeElement) inspect(cell, next)
              })
            }}>
            {dates.map((d, i) => {
              const x = Math.floor(i / DAYS_PER_WEEK) * pitch
              const count = counts[i]!
              const level = contributionThresholds.filter(min => count >= min).length - 1
              return <g key={i}>
                {d.getUTCDate() === 1 && i < counts.length - 2 * DAYS_PER_WEEK && <text x={x} y="14">{month.format(d)}</text>}
                <rect x={x + 1} y={24 + (i % DAYS_PER_WEEK) * pitch} width="13" height="13" rx="3"
                  data-level={level} data-current={visible && day === i}
                  onPointerOver={event => {
                    if (event.pointerType !== 'touch') inspect(event.currentTarget, i)
                  }}
                  onClick={event => inspect(event.currentTarget, i)} />
              </g>
            })}
          </svg>}
        </div>
        {tip && <span role="tooltip" className="day-tip" style={{ top: tip.top, left: `clamp(100px, ${tip.left}px, 100% - 100px)` }}>{value}</span>}
        </div>
        <div className="activity-key">
          <div>{contributionThresholds.map((min, level) => (
            <span key={min}><i data-level={level} />{min}{min > 0 && '+'}</span>
          ))}</div>
        </div>
      </figure>
    </div>
  )
}
