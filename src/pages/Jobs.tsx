import { useState } from "react";
import { Container, Row, Col, Alert, Button, Form } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import JobCard from "../Component/JobCard";
import { useJobs } from "../hooks/useJobs";
import { useDebounce } from "../hooks/useDebounce";
import "../styles/Jobs.css";

function Jobs() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [seniority, setSeniority] = useState("");
  const debouncedQuery = useDebounce(query.trim());

  const { jobs, loading, loadingMore, error, hasMore, loadMore } = useJobs(
    debouncedQuery,
    seniority
  );

  return (
    <Container as="section" className="section jobs">
      <header className="jobs__header">
        <p className="eyebrow">Browse</p>
        <h1 className="jobs__title">Find Jobs</h1>
      </header>

      <div className="jobs__filters">
        <Form.Control
          type="text"
          placeholder="Search for jobs..."
          aria-label="Search for jobs"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Form.Select
          aria-label="Filter by seniority"
          value={seniority}
          onChange={(e) => setSeniority(e.target.value)}
        >
          <option value="">All levels</option>
          <option value="Entry-level">Entry-level</option>
          <option value="Mid-level">Mid-level</option>
          <option value="Senior">Senior</option>
          <option value="Manager">Manager</option>
          <option value="Executive">Executive</option>
          <option value="Director">Director</option>
        </Form.Select>
      </div>

      {loading && (
        <div className="jobs__status" role="status">
          <span className="jobs__loader" aria-hidden="true">▲</span>
          Loading jobs
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && jobs.length === 0 && (
        <p className="meta jobs__empty">No jobs found.</p>
      )}

      <Row className="g-4">
        {jobs.map((job) => (
          <Col key={job.guid} md={6} lg={4}>
            <JobCard job={job} />
          </Col>
        ))}
      </Row>

      {hasMore && !loading && (
        <div className="jobs__more">
          <Button
            variant="outline-primary"
            onClick={loadMore}
            disabled={loadingMore}
          >
            {loadingMore ? (
              <>
                <span className="jobs__loader" aria-hidden="true">▲</span>{" "}
                Loading
              </>
            ) : (
              "Load more"
            )}
          </Button>
        </div>
      )}
    </Container>
  );
}

export default Jobs;