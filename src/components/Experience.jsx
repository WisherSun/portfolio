import { useEffect, useRef } from 'react'
import { experience } from '../data/site.js'
import SectionTitle from './SectionTitle.jsx'

const STAGGER_MS = 100

export default function Experience() {
  const listRef = useRef(null)

  // Entries drop in when they enter the screen and reset when they leave it.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0
        for (const { target, isIntersecting } of entries) {
          const delay = isIntersecting ? order++ * STAGGER_MS : 0
          target.style.setProperty('--delay', `${delay}ms`)
          target.classList.toggle('journey__item--visible', isIntersecting)
        }
      },
      { threshold: 0.2 },
    )
    for (const item of listRef.current.children) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section container" id="experience">
      <SectionTitle>Experience</SectionTitle>
      <ol className="journey" ref={listRef}>
        {experience.map(({ period, title, place, note }) => (
          <li key={title} className="journey__item">
            <div className="journey__content">
              <span className="journey__dot" />
              <h3 className="headline-sm red">{title}</h3>
              <p className="journey__place">{place}</p>
              <p className="journey__period label-sm">{period}</p>
              <p className="journey__note">{note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
