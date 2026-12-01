import { site, tools } from '../data/site.js'
import SectionTitle from './SectionTitle.jsx'

export default function About() {
  return (
    <section className="section container" id="about">
      <SectionTitle>About Olena</SectionTitle>
      <div className="about__grid">
        <figure className="about__photo">
          <img
            src="/images/portrait.webp"
            alt="Olena Kolomiichuk at a desk in the studio"
            width="1024"
            height="1024"
            loading="lazy"
          />
          <figcaption className="label-sm">{site.name}</figcaption>
        </figure>
        <div>
          <p className="label-sm red">The Background</p>
          <h3 className="about__lead">
            A pure hybrid discipline of classical print craft and contemporary digital interaction.
          </h3>
          <div className="about__text">
            <p>
              My creative trajectory began in traditional typography, layout architecture, and
              visual identity systems. Over seven years of hands-on practice, I developed an
              obsession with the subtle spatial dynamics that give letterforms rhythm, weight, and
              emotional authority.
            </p>
            <p>
              That discipline naturally expanded into vector illustration and digital stock
              curation — publishing thousands of commercial assets used by brands across the globe.
              Rather than handing off static prototypes, I learned to write front-end code, ensuring
              that editorial intent, typographic scale, and micro-interactions transition seamlessly
              into the browser.
            </p>
          </div>
          <h4 className="about__tools-title label-sm">Core Tools &amp; Technologies</h4>
          <ul className="about__tools">
            {tools.map((tool) => (
              <li key={tool} className="label-sm">{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
