import { site, skillGroups } from '../data/site.js'
import { useReveal } from '../useReveal.js'
import SectionTitle from './SectionTitle.jsx'

export default function About() {
  const skillsRef = useReveal()

  return (
    <section className="section container" id="about">
      <SectionTitle>About me</SectionTitle>
      <div className="about__intro">
        <div className="about__photo">
          <img
            src="/images/portrait.webp"
            alt="Portrait of Olena Kolomiichuk"
            width="740"
            height="873"
            loading="lazy"
          />
        </div>
        <div>
          <h3 className="about__name">{site.name}</h3>
          <p className="about__role">{site.role}</p>
          <div className="about__text">
            <p>
              I’m an experienced graphic designer focused on typography and visual identity, and I
              also draw by hand. Since 2019 I have published more than 3,300 design assets on
              Freepik and Shutterstock, and I have designed for Envato Elements.
            </p>
            <p>
              I’m studying front-end development to combine design with code. I hold a Master’s
              degree in Computer Science and have taught HTML, CSS and JavaScript. I love new
              challenges.
            </p>
          </div>
        </div>
      </div>
      <div className="skills" ref={skillsRef}>
        {skillGroups.map(({ title, items }) => (
          <div key={title} className="skills__row">
            <h4 className="skills__title">{title}</h4>
            <ul className="skills__list">
              {items.map(({ name, level }, i) => (
                <li key={name} style={{ '--i': i }}>
                  <span>
                    {name}
                    {level && <span className="skills__level"> — {level}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
