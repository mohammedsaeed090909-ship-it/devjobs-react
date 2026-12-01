import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import JobCard from "../Component/JobCard";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/Saved.css";

function Saved() {
  const { favorites } = useFavorites();

  return (
    <Container as="section" className="section saved">
      <header className="saved__header">
        <div>
          <p className="eyebrow">Your list</p>
          <h1 className="saved__title">Saved Jobs</h1>
        </div>
        {favorites.length > 0 && (
          <p className="meta saved__count">{favorites.length} saved</p>
        )}
      </header>

      {favorites.length === 0 ? (
        <div className="saved__empty">
          <p className="saved__empty-text">You haven't saved any jobs yet.</p>
          <Link to="/jobs" className="btn btn-primary">
            Browse jobs
          </Link>
        </div>
      ) : (
        <Row className="g-4">
          {favorites.map((job) => (
            <Col key={job.guid} md={6} lg={4}>
              <JobCard job={job} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default Saved;