import { Card, Badge } from "react-bootstrap";
import { Link } from "react-router-dom";
import type { Job } from "../types/job";
import { formatSalary } from "../utils/formatSalary";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/JobCard.css";

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function JobCard({ job }: { job: Job }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(job.guid);
  const hasSalary = job.minSalary != null && job.maxSalary != null;

  const saveJob = () => {
    try {
      sessionStorage.setItem(`job:${job.guid}`, JSON.stringify(job));
    } catch {
      // مفيش مشكلة لو التخزين فشل، الـ state هيكفي
    }
  };

  return (
    <Card className="h-100 job-card">
      <Card.Body className="d-flex flex-column">
        <div className="job-card__header">
          {job.companyLogo && (
            <img
              src={job.companyLogo}
              alt=""
              className="job-card__logo"
              loading="lazy"
            />
          )}
          <span className="meta job-card__company">{job.companyName}</span>

          <button
            type="button"
            className="job-card__save"
            onClick={() => toggleFavorite(job)}
            aria-label={saved ? "Remove from saved jobs" : "Save job"}
            aria-pressed={saved}
          >
            <HeartIcon filled={saved} />
          </button>
        </div>

        <h3 className="job-card__title">{job.title}</h3>
        <p className="meta job-card__location">
          {job.locationRestrictions.join(", ") || "Worldwide"}
        </p>
        <p className="job-card__excerpt">{job.excerpt}</p>

        <div className="job-card__tags">
          <Badge>{job.employmentType}</Badge>
          {job.seniority.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>

        <div className={`job-card__salary ${hasSalary ? "accent" : "meta"}`}>
          {formatSalary(job)}
        </div>

        <div className="job-card__actions">
          <Link
            to={`/jobs/${encodeURIComponent(job.guid)}`}
            state={{ job }}
            onClick={saveJob}
            className="btn btn-primary flex-fill"
          >
            View details
          </Link>
          <a
            href={job.applicationLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-primary flex-fill"
          >
            Apply
          </a>
        </div>
      </Card.Body>
    </Card>
  );
}

export default JobCard;