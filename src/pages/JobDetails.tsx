import { Container, Badge, Alert } from "react-bootstrap";
import { Link, useLocation, useParams } from "react-router-dom";
import DOMPurify from "dompurify";
import type { Job } from "../types/job";
import { formatSalary } from "../utils/formatSalary";
import "../styles/JobDetails.css";

function loadJob(guid: string | undefined, stateJob: Job | undefined): Job | null {
  if (stateJob) return stateJob;
  if (!guid) return null;
  try {
    const saved = sessionStorage.getItem(`job:${guid}`);
    return saved ? (JSON.parse(saved) as Job) : null;
  } catch {
    return null;
  }
}

function JobDetails() {
  const { guid } = useParams();
  const location = useLocation();
  const job = loadJob(guid, (location.state as { job?: Job } | null)?.job);

  if (!job) {
    return (
      <Container as="section" className="section job-details job-details__missing">
        <p className="eyebrow">Job</p>
        <Alert variant="warning">
          We couldn't load this job. Please open it from the jobs list.
        </Alert>
        <Link to="/jobs" className="btn btn-outline-primary">
          Back to jobs
        </Link>
      </Container>
    );
  }

  const cleanHtml = DOMPurify.sanitize(job.description ?? "");
  const hasSalary = job.minSalary != null && job.maxSalary != null;

  return (
    <Container as="article" className="section job-details">
      <Link to="/jobs" className="job-details__back">
        ← Back to jobs
      </Link>

      <header className="job-details__header">
        {job.companyLogo && (
          <img
            src={job.companyLogo}
            alt=""
            className="job-details__logo"
          />
        )}
        <div>
          <h1 className="job-details__title">{job.title}</h1>
          <span className="meta">{job.companyName}</span>
        </div>
      </header>

      <div className="job-details__tags">
        <Badge>{job.employmentType}</Badge>
        {job.seniority.map((s) => (
          <Badge key={s}>{s}</Badge>
        ))}
      </div>

      <dl className="job-details__facts">
        <dt>Location</dt>
        <dd>{job.locationRestrictions.join(", ") || "Worldwide"}</dd>

        <dt>Salary</dt>
        <dd className={hasSalary ? "accent" : undefined}>
          {formatSalary(job)}
        </dd>

        <dt>Updated</dt>
        <dd>{new Date(job.pubDate * 1000).toLocaleDateString()}</dd>
      </dl>

      <div className="job-details__cta">
        <a
          href={job.applicationLink}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Apply now
        </a>
      </div>

      <h2 className="job-details__section-title">About the job</h2>
      <div
        className="job-details__body"
        dangerouslySetInnerHTML={{ __html: cleanHtml }}
      />
    </Container>
  );
}

export default JobDetails;