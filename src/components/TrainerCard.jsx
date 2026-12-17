import { profile, projects } from '../data/profile.js'

export default function TrainerCard() {
  return (
    <section className="box">
      <h2>Trainer Card</h2>
      <p>Name: {profile.name}</p>
      <p>Class: {profile.role}</p>
      <p>Town: {profile.location}</p>
      <p>Projects caught: {projects.length}</p>
    </section>
  )
}
