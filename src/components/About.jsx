import { languages, site, tools } from '../data/site.js'
import SectionTitle from './SectionTitle.jsx'

function Chips({ title, items }) {
  return (
    <div className="about__chips">
      <h4 className="about__chips-title label-sm">{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item} className="label-sm">{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default function About() {
  return (
    <section className="section container" id="about">
      <SectionTitle>About Olena</SectionTitle>
      <div className="about__grid">
        <figure className="about__photo">
          <img
            src="/images/portrait.webp"
            alt="Portrait of Olena Kolomiichuk"
            width="870"
            height="870"
            loading="lazy"
          />
          <figcaption className="label-sm">{site.name}</figcaption>
        </figure>
        <div>
          <p className="label-sm red">The Background</p>
          <h3 className="about__lead">
            A hybrid discipline of design craft and contemporary digital interaction.
          </h3>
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
          <Chips title="Core Tools &amp; Technologies" items={tools} />
          <Chips title="Languages" items={languages} />
        </div>
      </div>
    </section>
  )
}
