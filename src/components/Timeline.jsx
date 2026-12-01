import SectionTitle from './SectionTitle.jsx'

export default function Timeline({ id, heading, items }) {
  return (
    <section className="section container" id={id}>
      <SectionTitle>{heading}</SectionTitle>
      <ol className="timeline">
        {items.map(({ period, title, place }) => (
          <li key={title} className="timeline__row">
            <span className="timeline__period label-sm">{period}</span>
            <h3 className="headline-sm">{title}</h3>
            <p className="timeline__place">{place}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
