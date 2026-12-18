import { useState } from 'react'
import { PROJECT_IDS } from '../route-manifest'
import type { LocaleContent, LocalizedCaseStudy } from '../types'
import { ResponsiveImage } from './ResponsiveImage'

type ProjectDetailProps = Readonly<{
  study: LocalizedCaseStudy
  content: LocaleContent
  mode: 'dialog' | 'page'
  closeControl: React.ReactNode
  headerExtra?: React.ReactNode
}>

export function ProjectDetail({ study, content, mode, closeControl, headerExtra }: ProjectDetailProps) {
  const [alternate, setAlternate] = useState(false)
  const number = String(PROJECT_IDS.indexOf(study.id) + 1).padStart(2, '0')
  return (
    <article className={`project-detail project-detail--${mode}`}>
      <header className="detail-heading-row">
        <p className="detail-context"><b>{number}</b> {content.detail.context}</p>
        <div className="detail-heading-controls">{headerExtra}{closeControl}</div>
      </header>
      <div className="case-layout">
        <div className="detail-header">
          <h1 id={`detail-title-${study.id}`}>{study.title}</h1>
          <p id={`detail-description-${study.id}`}>{study.summary}</p>
        </div>
        <figure className="detail-media">
          <div className="art-frame" data-alternate={alternate}>
            <div aria-hidden={alternate}><img {...study.plate} alt={study.shortTitle} /></div>
            <div aria-hidden={!alternate}>
              <ResponsiveImage base={study.base} alt={study.alt} width={study.width} height={study.height}
                eager sizes="(max-width: 760px) 100vw, 560px" />
            </div>
            <button type="button" aria-pressed={alternate} onClick={() => setAlternate(value => !value)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h17l-5-5m6 13H4l5 5" /></svg>
              {content.detail.switchArt}
            </button>
          </div>
        </figure>
        <div className="detail-sections">
          {(['what', 'why', 'result'] as const).map(key => (
            <section key={key}><h2>{content.detail[key]}</h2><p>{study[key]}</p></section>
          ))}
        </div>
      </div>
      <footer className="detail-footer">{closeControl}</footer>
    </article>
  )
}
