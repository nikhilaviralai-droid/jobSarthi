import "./JobCard.css";
import { useNavigate } from "react-router-dom";
const getDaysAgo = (date) => {
  if (!date) return "Recently added";

  const createdDate = new Date(date);

  if (Number.isNaN(createdDate.getTime())) {
    return "Recently added";
  }

  const today = new Date();

  const differenceInMilliseconds = today - createdDate;

  const differenceInDays = Math.max(
    0,
    Math.floor(
      differenceInMilliseconds / (1000 * 60 * 60 * 24)
    )
  );

  if (differenceInDays === 0) {
    return "Today";
  }

  if (differenceInDays === 1) {
    return "1 day ago";
  }

  return `${differenceInDays} days ago`;
};
const JobCard = ({ job }) => {
    const navigate = useNavigate();
  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <h3 className="job-title">{job.title}</h3>
          <p className="job-company">{job.company}</p>
        </div>

        <span className="job-type">
          {job.jobType || "Entry Level"}
        </span>
      </div>

      <div className="job-info">
        <span> {job.location}</span>
      </div>
         <span className="job-posted-time">
    {getDaysAgo(job.createdAt)}
  </span>
      <div className="job-card-bottom">
        <span className="fresher-badge">Fresher Friendly</span>

        <button
  className="view-job-btn"
  onClick={() => navigate(`/jobs/${job._id}`)}
>
  View Details
</button>
      </div>
    </article>
  );
};

export default JobCard;