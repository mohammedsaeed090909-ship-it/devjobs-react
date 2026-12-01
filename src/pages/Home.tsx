import { Container, Row, Col, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import Hero from "../Component/Hero";
import JobCard from "../Component/JobCard";
import { useJobs } from "../hooks/useJobs";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();
  const { jobs, loading, error } = useJobs("", "");

  const handleSearch = (query: string) => {
    navigate(query ? `/jobs?q=${encodeURIComponent(query)}` : "/jobs");
  };

  return (
    <>
      <Hero onSearch={handleSearch} />

      <Container as="section" className="section home-latest">
        <div className="home-latest__header">
          <div>
            <h2 className="home-latest__title">Latest Jobs</h2>
            <p className="home-latest__subtitle">
              Explore the latest opportunities from top companies.
            </p>
          </div>
          <Link to="/jobs" className="btn btn-outline-primary">
            View all jobs
          </Link>
        </div>

        {loading && (
          <div className="home-latest__status" role="status">
            <span className="home-latest__loader" aria-hidden="true">▲</span>
            Loading jobs
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && jobs.length === 0 && (
          <p className="meta">No jobs found.</p>
        )}

        <Row className="g-4">
          {jobs.slice(0, 6).map((job) => (
            <Col key={job.guid} md={6} lg={4}>
              <JobCard job={job} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default Home;