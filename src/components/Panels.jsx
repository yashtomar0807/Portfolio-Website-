import { profile, projects, skills } from '../data/profile.js';
import PixelIcon from '../assets/game/Icons.jsx';
export function AboutPanel() {
  return <div className="about-panel"><p className="panel-lead">{profile.summary}</p><div className="achievement-note"><PixelIcon name="star" size={18} /><strong>{profile.achievement}</strong><span>A problem-solving mindset.</span></div><h3 className="section-label">THE JOURNEY SO FAR</h3><div className="education-list">{profile.education.map(e => <article key={e.school}><span className="timeline-dot" /><p className="education-period">{e.period}</p><h4>{e.title}</h4><p>{e.school}</p><small>{e.detail}</small></article>)}</div></div>;
}
export function ProjectsPanel() {
  return <div className="project-list">
    {projects.map((p, i) => <article className="project-card" key={p.name}>
      <div className={`project-art project-art-${i}`}>
        <PixelIcon name={i === 0 ? 'code' : 'globe'} size={37} />
        <span>{p.name.toUpperCase()}</span><i className="project-art-dot" />
      </div>
      <div className="project-body">
        <div className="project-meta">{p.category}<span>{p.period}</span></div>
        <h3><a className="project-title-link" href={p.website} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} website (opens in a new tab)`}>{p.name}</a></h3>
        <p>{p.description}</p>
        <div className="tech-tags">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
        <details><summary>Inside the project</summary><ul>{p.highlights.map(h => <li key={h}>{h}</li>)}</ul></details>
        <div className="project-actions">
          <a className="project-link project-website" href={p.website} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name} website (opens in a new tab)`}>Visit website <PixelIcon name="globe" size={13} /></a>
          <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">View on GitHub <PixelIcon name="code" size={13} /></a>
        </div>
      </div>
    </article>)}
  </div>;
}
export function SkillsPanel() {
  return <div className="skills-grid">{skills.map(s => <section className="skill-group" key={s.name}><h3>{s.name}</h3><div className="tech-tags">{s.items.map(t => <span key={t}>{t}</span>)}</div></section>)}</div>;
}
export function ContactPanel() {
  return <div className="contact-panel"><div className="contact-envelope"><PixelIcon name="mail" size={44} /></div><h3>Good things start with a hello.</h3><p>Have a project in mind, a question, or just want to connect?</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a><div className="contact-methods"><a href={`tel:${profile.phone}`}><span>PHONE</span>{profile.phone}</a><span><span>BASED IN</span>{profile.location}</span></div><div className="contact-links">{profile.links.map(l => <a href={l.url} target="_blank" rel="noreferrer" key={l.label}>{l.label}</a>)}</div></div>;
}
