import { useState, useSyncExternalStore } from 'react'
import activity from '../activity.json'
import type { Locale } from '../types'

const { start, counts, login } = activity
const total = counts.reduce((sum, count) => sum + count, 0)
const activeDays = counts.filter(Boolean).length
const weeks = Math.ceil(counts.length / 7)
const pitch = 16
const dates = counts.map((_, i) => new Date(Date.parse(start) + i * 86400000))
const levels = [0, 1, 4, 10, 20]
const subscribe = () => () => {}
const copy = {
  tr: { count: 'katkı', active: 'aktif gün', table: 'Günlük veriler', hint: 'Gün seçmek için ok tuşlarını kullan' },
  en: { count: 'contributions', active: 'active days', table: 'Daily data', hint: 'Use arrow keys to choose a day' },
}

export function Activity({ locale }: Readonly<{ locale: Locale }>) {
  const labels = copy[locale]
  const [day, setDay] = useState(counts.length - 1)
  // Render the interactive SVG after hydration; keep 370 marks out of the initial HTML.
  const interactive = useSyncExternalStore(subscribe, () => true, () => false)
  const [expanded, setExpanded] = useState(false)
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
        <div className="calendar-window">
          {interactive && <svg className="calendar" viewBox={`0 0 ${pitch * weeks} 136`}
            role="slider" tabIndex={0} aria-label={`${labels.table}. ${labels.hint}`}
            aria-valuemin={0} aria-valuemax={counts.length - 1} aria-valuenow={day} aria-valuetext={value}
            onKeyDown={event => {
              const offsets: Record<string, number> = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }
              const offset = offsets[event.key]
              if (!offset) return
              event.preventDefault()
              const next = Math.min(counts.length - 1, Math.max(0, day + offset))
              setDay(next)
              event.currentTarget.querySelectorAll('rect')[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
            }}>
            <title>GitHub · {total} {labels.count} · {range}</title>
            {dates.map((d, i) => {
              const x = Math.floor(i / 7) * pitch
              const count = counts[i]!
              const level = levels.filter(min => count >= min).length - 1
              return <g key={i}>
                {d.getUTCDate() === 1 && i < counts.length - 14 && <text x={x} y="14">{month.format(d)}</text>}
                <rect x={x + 1} y={24 + (i % 7) * pitch} width="13" height="13" rx="3"
                  data-level={level} data-current={day === i} onPointerEnter={() => setDay(i)} onClick={() => setDay(i)} />
              </g>
            })}
          </svg>}
        </div>
        <div className="activity-key">
          <span>{interactive && value}</span>
          <div>{levels.map((min, level) => <span key={min}><i data-level={level} />{min}{min > 0 && '+'}</span>)}</div>
        </div>
        <details onToggle={event => setExpanded(event.currentTarget.open)}>
          <summary>{labels.table}</summary>
          {expanded && <div className="days" tabIndex={0}><table>
          <caption>{labels.table} · GitHub</caption>
          <tbody>{dates.map((d, i) => <tr key={i}>
            <th scope="row">{date.format(d)}</th><td>{counts[i]} {labels.count}</td>
          </tr>)}</tbody>
          </table></div>}
        </details>
      </figure>
    </div>
  )
}
