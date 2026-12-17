import { useState } from 'react'
import { projects } from '../data/profile.js'

export default function ProjectDex() {
  const [i, setI] = useState(0)
  const p = projects[i]

  return (
    <section className="box dex">
      <h2>Project Dex</h2>
      <ul>
        {projects.map((item, n) => (
          <li key={item.name}>
            <button aria-current={n === i} onClick={() => setI(n)}>
              No.{String(n + 1).padStart(3, '0')} {item.name}
            </button>
          </li>
        ))}
      </ul>
      <article>
        {p.image && <img src={p.image} alt={p.name} />}
        <h3>{p.name}</h3>
        <span className="tag">{p.type}</span>
        <p>{p.description}</p>
        <p>Moves: {p.tech.join(', ')}</p>
        {p.link && <a href={p.link} target="_blank" rel="noreferrer">View project</a>}
      </article>
    </section>
  )
}
