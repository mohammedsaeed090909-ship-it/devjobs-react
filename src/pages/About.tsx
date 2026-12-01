import { Container, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/About.css";

const STEPS = [
  {
    num: "01",
    title: "Search",
    text: "Look up roles by keyword and filter by seniority. Results come straight from the Himalayas remote jobs feed.",
  },
  {
    num: "02",
    title: "Save",
    text: "Tap the heart on any job to keep it for later. Saved jobs live in your browser, so there is no account to create.",
  },
  {
    num: "03",
    title: "Apply",
    text: "Open a job for the full description, then apply on Himalayas in one click.",
  },
];

const STACK = ["React", "TypeScript", "Vite", "React Router", "React Bootstrap"];

// TODO: fill in your own details (or delete the "Built by" block below)
const AUTHOR = {
  name: "Your Name",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-profile",
};

function About() {
  return (
    <Container as="section" className="section about">
      <div className="about__content">
        <p className="eyebrow">About</p>
        <h1 className="about__title">About DevJobs</h1>
        <p className="about__text">
          DevJobs helps you discover remote job opportunities from top companies around the world.
        </p>
      </div>

      <section className="about__block" aria-labelledby="about-how">
        <p className="eyebrow">How it works</p>
        <h2 id="about-how" className="about__heading">Three steps, no sign-up</h2>
        <ol className="about__steps">
          {STEPS.map((s) => (
            <li key={s.num} className="about__step">
              <span className="meta about__step-num">{s.num}</span>
              <h3 className="about__step-title">{s.title}</h3>
              <p className="about__step-text">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about__block" aria-labelledby="about-data">
        <p className="eyebrow">Data</p>
        <h2 id="about-data" className="about__heading">Where the jobs come from</h2>
        <div className="about__panel">
          <p>
            Job listings are provided by{" "}
            <a href="https://himalayas.app" target="_blank" rel="noreferrer">
              Himalayas
            </a>
            , a remote job board with over 100,000 open roles.
          </p>
          <p>
            Every Apply button opens the job's page on Himalayas, where the application happens.
          </p>
        </div>
      </section>

      <section className="about__block" aria-labelledby="about-stack">
        <p className="eyebrow">Stack</p>
        <h2 id="about-stack" className="about__heading">Built with</h2>
        <div className="about__tags">
          {STACK.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </section>

      <section className="about__block" aria-labelledby="about-author">
        <p className="eyebrow">Author</p>
        <h2 id="about-author" className="about__heading">Built by {AUTHOR.name}</h2>
        <div className="about__links">
          <a href={AUTHOR.github} target="_blank" rel="noreferrer" className="btn btn-outline-primary">
            GitHub
          </a>
          <a href={AUTHOR.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline-primary">
            LinkedIn
          </a>
        </div>
      </section>

      <div className="about__block about__cta">
        <Link to="/jobs" className="btn btn-primary">Browse jobs</Link>
      </div>
    </Container>
  );
}

export default About;