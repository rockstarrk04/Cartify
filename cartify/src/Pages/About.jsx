import { Link } from 'react-router-dom'
import '../assets/style/About.css'
import SafeImage from '../Components/SafeImage'

const principles = [
  {
    number: '01',
    title: 'The everyday, elevated',
    description:
      'Useful, lovely things should fit naturally into real life. We make it easier to find pieces you will reach for again and again.',
  },
  {
    number: '02',
    title: 'A little less searching',
    description:
      'From personal style to home essentials, Cartify brings a considered mix of finds together in one easy place.',
  },
  {
    number: '03',
    title: 'Shopping on your terms',
    description:
      'Browse at your own pace, discover something new, and choose what feels right for you. No fuss, just a better way to shop.',
  },
]

const About = () => {
  return (
    <main className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="about-hero-copy">
          <p className="about-eyebrow">A little about us</p>
          <h1 id="about-title">
            Good finds for
            <br />
            <span>everyday life.</span>
          </h1>
          <p className="about-hero-description">
            Cartify is your feel-good place to discover thoughtful picks,
            fresh styles, and useful little upgrades for wherever life takes
            you.
          </p>
          <Link className="about-button" to="/usersportal/products">
            Find your next favorite <span aria-hidden="true">→</span>
          </Link>
          <p className="about-hero-footnote">
            A more thoughtful way to shop, one good find at a time.
          </p>
        </div>

        <div className="about-hero-visual">
          <SafeImage
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85"
            alt="Friends browsing a clothing rack together"
            fetchPriority="high"
          />
          <div className="about-image-note">
            <span className="about-image-note-icon" aria-hidden="true">✦</span>
            <span>
              <strong>Picked for real life</strong>
              <small>Style, home, and everyday essentials</small>
            </span>
          </div>
        </div>
      </section>

      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story-heading">
          <p className="about-eyebrow">Why Cartify</p>
          <h2 id="about-story-title">
            Shopping should feel
            <br />
            <span>like the fun part.</span>
          </h2>
        </div>
        <div className="about-story-copy">
          <p>
            The best things are often the ones that make an ordinary day a
            little brighter: a comfortable new layer, a useful everyday
            essential, or a detail that makes a space feel more like you.
          </p>
          <p>
            We created Cartify to make those discoveries feel simple. Explore
            a mix of categories, follow your curiosity, and find pieces that
            feel right for your life.
          </p>
        </div>
      </section>

      <section className="about-principles" aria-labelledby="about-principles-title">
        <div className="about-section-heading">
          <div>
            <p className="about-eyebrow">The Cartify point of view</p>
            <h2 id="about-principles-title">Good shopping, by design.</h2>
          </div>
          <p>
            A few simple ideas guide how we bring the everyday together.
          </p>
        </div>
        <div className="about-principle-grid">
          {principles.map((principle) => (
            <article className="about-principle-card" key={principle.number}>
              <span className="about-principle-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
              <span className="about-principle-mark" aria-hidden="true">✳</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-title">
        <div>
          <p className="about-eyebrow">Your next good find is waiting</p>
          <h2 id="about-cta-title">Make yourself at home.</h2>
          <p>Take a look around and see what feels like you.</p>
        </div>
        <Link className="about-button about-button-light" to="/usersportal/products">
          Explore Cartify <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default About
