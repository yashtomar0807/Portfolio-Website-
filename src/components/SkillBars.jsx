import { skills } from '../data/profile.js'

export default function SkillBars() {
  return (
    <section className="box">
      <h2>Skills</h2>
      {skills.map((s) => (
        <div className="skill" key={s.name}>
          <span>{s.name}</span>
          <meter min="0" max="100" value={s.level} />
          <span>Lv.{s.level}</span>
        </div>
      ))}
    </section>
  )
}
