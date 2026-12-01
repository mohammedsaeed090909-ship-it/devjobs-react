import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/jobs", label: "Find Jobs" },
  { to: "/saved", label: "Saved Jobs" },
  { to: "/about", label: "About" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="app-footer">
      <Container>
        <div className="app-footer__grid">
          <div>
            <Link to="/" className="app-footer__logo">
              <span aria-hidden="true">▲</span>
              DevJobs
            </Link>
            <p className="app-footer__text">
              Discover remote job opportunities from top companies around the world.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow">Explore</p>
            <ul className="app-footer__list">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="app-footer__data">
            <p className="eyebrow">Data</p>
            <p>
              Job listings are provided by{" "}
              <a href="https://himalayas.app" target="_blank" rel="noreferrer">
                Himalayas
              </a>
              . Every Apply button opens the job's page on Himalayas.
            </p>
          </div>
        </div>

        <div className="app-footer__bottom">
          <span className="meta">© {year} DevJobs</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;