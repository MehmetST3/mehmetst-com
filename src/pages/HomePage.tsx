import { useState, type MouseEvent } from 'react'
import { getProjects } from '../content'
import { useReveal } from '../hooks/useReveal'
import { homePath, localeRoutes, projectPath, sectionHash } from '../route-manifest'
import { openProjectModal, projectMediaTriggerId, useBackgroundRestore, type AppLocation } from '../router'
import type { LocaleContent, ProjectId } from '../types'
import { AppLink } from '../components/AppLink'
import { Header } from '../components/Header'
import { SiteFooter } from '../components/SiteFooter'
import { Activity } from '../components/Activity'

type Copy = Readonly<{ content: LocaleContent }>

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" />
    </svg>
  )
}

// Keep both extremes inside the landscape's overscan to avoid exposing its edges.
const maxDriftPercent = 0.8

function WindPoster({ content }: Copy) {
  const { locale, hero } = content
  return (
    <section className="poster" aria-labelledby="hero-title"
      onPointerMove={({ currentTarget, clientX, pointerType }) => {
        if (pointerType === 'mouse') {
          const position = 2 * clientX / window.innerWidth - 1
          currentTarget.style.setProperty('--drift', `${position * maxDriftPercent}%`)
        }
      }}
      onPointerLeave={({ currentTarget }) => currentTarget.style.removeProperty('--drift')}
    >
      <div className="landscape">
        <div className="sky">
          <h1 id="hero-title"><span>{hero.title.split(' ').map((word, index) => (
            <span key={word}>{index > 0 && ' '}<em>{word}</em></span>
          ))}</span></h1>
        </div>
      </div>
      <div className="ground">
        <p>{hero.intro}</p>
        <AppLink to={`${homePath(locale)}${sectionHash(locale, 'projects')}`}>
          {hero.projectsCta}<span><Arrow /></span>
        </AppLink>
      </div>
    </section>
  )
}

function WorkIndex({ content }: Copy) {
  const { locale, projectsSection } = content
  const projects = getProjects(locale)
  // Retain the outgoing image for the crossfade, without fetching unseen artwork on load.
  const [{ selectedId, seenIds }, setGallery] = useState(() => {
    const first = projects[0]?.id
    return { selectedId: first, seenIds: new Set<ProjectId>(first ? [first] : []) }
  })

  function select(id: ProjectId) {
    setGallery(previous => ({ selectedId: id, seenIds: new Set(previous.seenIds).add(id) }))
  }
  return (
    <section className="work wrap" id={localeRoutes[locale].hashes.projects} aria-labelledby="projects-title">
      <h2 id="projects-title" data-reveal data-reveal-key="projects-title">{projectsSection.title}</h2>
      <div className="index">
        {projects.map((study) => {
          const active = selectedId === study.id
          const to = projectPath(locale, study.id)
          const open = (event: MouseEvent<HTMLAnchorElement>) => {
            if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            select(study.id)
            openProjectModal(locale, study.id, event.currentTarget.id)
          }
          return (
            <article key={study.id} data-active={active}>
              <div className="entry">
                <h3>
                  <button type="button" aria-pressed={active} aria-controls={`summary-${study.id}`} onClick={(event) => {
                    if (active) openProjectModal(locale, study.id, event.currentTarget.id)
                    else select(study.id)
                  }} id={`project-trigger-${study.id}-title`}>
                    {study.shortTitle}
                  </button>
                </h3>
                <AppLink id={`project-trigger-${study.id}-cta`} to={to} onClick={open}
                  aria-label={content.aria.openProject(study.shortTitle)}>
                  <Arrow />
                </AppLink>
              </div>
              <div className="plate" aria-hidden={!active}>
                <div>
                  <AppLink id={projectMediaTriggerId(study.id)} to={to} onClick={open}
                    tabIndex={active ? 0 : -1} aria-label={content.aria.openProject(study.title)}>
                    {seenIds.has(study.id) && (
                      <img {...study.plate} loading="lazy" decoding="async" alt={study.shortTitle} />
                    )}
                  </AppLink>
                  <p>{study.title}</p>
                </div>
              </div>
              <div className="summary" id={`summary-${study.id}`} aria-hidden={!active}
                onTransitionEnd={event => {
                  if (!active || event.propertyName !== 'grid-template-rows') return
                  const title = document.getElementById(`project-trigger-${study.id}-title`)
                  if (title && title.getBoundingClientRect().top < 0 && document.activeElement === title) {
                    title.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
                  }
                }}>
                <div><p className="abstract">{study.summary}</p></div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export function HomePage({ content, location }: Copy & Readonly<{ location: AppLocation }>) {
  useReveal()
  useBackgroundRestore(`${location.pathname}${location.hash}${location.state?.kind ?? 'home'}`)
  const { hashes } = localeRoutes[content.locale]
  return (
    <>
      <a className="skip-link" href="#main-content">{content.aria.skipHome}</a>
      <Header content={content} location={location} />
      <main id="main-content">
        <WindPoster content={content} />
        <WorkIndex content={content} />
        <section className="bio" id={hashes.about} aria-labelledby="about-title">
          <div className="wrap biography">
            <div className="still" aria-hidden="true">
              <img src="/images/afterwind.webp" width="960" height="1200" loading="lazy" alt="" />
            </div>
            <div className="portrait-copy">
              <h2 id="about-title" data-reveal data-reveal-key="about-title">{content.about.title}</h2>
              <div className="story">
                {content.about.intro.map((paragraph, i) => (
                  <p key={paragraph} data-reveal data-reveal-key={`story-${i}`}>{paragraph}</p>
                ))}
              </div>
              <dl aria-label={content.aria.expertiseList}>
                {content.about.expertise.map((item, i) => (
                  <div key={item.title} data-reveal data-reveal-key={`area-${i}`}>
                    <dt><small aria-hidden="true">0{i + 1}</small>{item.title}</dt><dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <Activity locale={content.locale} />
        <section className="ongoing wrap" id={hashes.ongoing} aria-labelledby="ongoing-title">
          <h2 id="ongoing-title" data-reveal data-reveal-key="ongoing">{content.ongoing.title}</h2>
          <ul aria-label={content.aria.ongoingList}>
            {content.ongoing.items.map((item, i) => (
              <li key={item} data-reveal data-reveal-key={`ongoing-${i}`}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter content={content} />
    </>
  )
}
