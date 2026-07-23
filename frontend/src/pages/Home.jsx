import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Hero from "../components/Hero";
import JobCard from "../components/JobCard";
import { fetchJobs } from "../features/jobs/jobsSlice";
import "./Home.css";

const Home = () => {
  const dispatch = useDispatch();

  const { jobs, loading, error } = useSelector(
    (state) => state.jobs
  );

  // useEffect(() => {
  //   dispatch(fetchJobs());
  // }, [dispatch]);

  useEffect(() => {
  dispatch(
    fetchJobs({
      page: 1,
      limit: 6,
    })
  );
}, [dispatch]);
  return (
    <>
      <Hero />

      <section className="latest-jobs-section">
        <div className="latest-jobs-header">
          <div>
            <span className="section-label">Latest Opportunities</span>
            <h2>Latest Fresher Jobs</h2>
            <p>
              Explore recent internships, graduate trainee and entry-level
              opportunities across India.
            </p>
          </div>
        </div>

        {loading && (
          <p className="jobs-status">Loading jobs...</p>
        )}

        {error && (
          <p className="jobs-status jobs-error">{error}</p>
        )}

        {!loading && !error && (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;