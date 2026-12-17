import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <section className="box">
      <h2>Contact</h2>
      <p>A wild opportunity appeared? Send me a message.</p>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
    </section>
  )
}
