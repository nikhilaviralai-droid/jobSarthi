import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./JobDetails.css";
import {
  FaMapMarkerAlt,
  FaBriefcase,
  FaMoneyBillWave,
  FaBuilding,
} from "react-icons/fa";

import { MdWorkHistory } from "react-icons/md";
import { HiOutlineGlobeAlt } from "react-icons/hi2";

const JobDetails = () => {
  const { id } = useParams();

const [job, setJob] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
useEffect(() => {
  const fetchJob = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/jobs/${id}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch job");
      }

      const data = await response.json();
       console.log(data);
      setJob(data.job);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  fetchJob();
}, [id]);

  console.log(id);

 if (loading) return <h2>Loading...</h2>;

if (error) return <h2>{error}</h2>;
if (!job) return <h2>Job not found</h2>;

return (
  <div className="job-details-page">
    <div className="job-details-card">
      <h1>{job.title}</h1>

      <h2>{job.company}</h2>

      <div className="job-meta">
        {/* <div className="job-info-item">
    <FaMapMarkerAlt className="job-icon" />
    <div>
      <p>{job.location}</p>
    </div>
  </div> */}
  <div className="job-info-item">
    <FaMapMarkerAlt className="job-icon" />
    <span>{job.location}</span>
</div>
        <div className="job-info-item">
    <FaBriefcase className="job-icon" />
    <span>{job.jobType}</span>
</div>

<div className="job-info-item">
    <MdWorkHistory className="job-icon" />
    <span>{job.experience}</span>
</div>

<div className="job-info-item">
    <FaMoneyBillWave className="job-icon" />
    <span>{job.salary || "Not Disclosed"}</span>
</div>

<div className="job-info-item">
    <HiOutlineGlobeAlt className="job-icon" />
    <span>{job.source}</span>
</div>
        {/* <div className="job-info-item">
    <MdWorkHistory className="job-icon" />
    <span>{job.experience}</span>
</div> */}

{/* <div className="job-info-item">
    <FaMoneyBillWave className="job-icon" />
    <span>{job.salary || "Not Disclosed"}</span>
</div> */}

{/* <div className="job-info-item">
    <HiOutlineGlobeAlt className="job-icon" />
    <span>{job.source}</span>
</div> */}
      </div>

      <button
        className="apply-btn"
        onClick={() => window.open(job.applyLink, "_blank")}
      >
        Apply Now
      </button>

      <hr />

      <h3>Job Description</h3>

      <p className="description">
        {job.description}
      </p>
    </div>
  </div>
);

};

export default JobDetails;