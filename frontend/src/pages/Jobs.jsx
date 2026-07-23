
// export const Jobs = () => {
//   return (
//     <div>
//         <h1>Welcome to jobs page </h1>
//     </div>
//   )
// }
import JobSearchBar from "../components/JobSearchBar";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import JobCard from "../components/JobCard";
import { fetchJobs } from "../features/jobs/jobsSlice";
import "./Jobs.css";

const Jobs = () => {
  const dispatch = useDispatch();

 const {
  jobs,
  loading,
  error,
  totalJobs,
  currentPage,
  totalPages,
} = useSelector((state) => state.jobs);
  //  const [searchParams] = useSearchParams();
  const [searchParams, setSearchParams] = useSearchParams();

const search = searchParams.get("search") || "";
const location = searchParams.get("location") || "";
const jobType = searchParams.get("jobType") || "";
const page = Number(searchParams.get("page")) || 1;

//   useEffect(() => {
//   dispatch(
//     fetchJobs({
//       page: 1,
//       limit: 10,
//       search,
//       location,
//     })
//   );
// }, [dispatch, search, location]);
 useEffect(() => {
  dispatch(
    fetchJobs({
      page: page,
      limit: 12,
      search,
      location,
      jobType,
    })
  );
}, [dispatch, search,page, location, jobType]);
const handleJobTypeFilter = (type) => {
  const params = new URLSearchParams(searchParams);

  if (type) {
    params.set("jobType", type);
  } else {
    params.delete("jobType");
  }

  setSearchParams(params);
};
const handlePageChange = (newPage) => {
  if (newPage < 1 || newPage > totalPages) return;

  const params = new URLSearchParams(searchParams);

  params.set("page", newPage.toString());

  setSearchParams(params);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
  return (
    <main className="all-jobs-page">
      <section className="all-jobs-container">
        <div className="all-jobs-header">
          {/* <span className="section-label">
            Fresher Opportunities
          </span> */}

          <h1>Find Jobs for Freshers in India</h1>

          <p>
            Explore internships, graduate trainee and entry-level jobs requiring
            up to 1 year of experience.
          </p>
          <JobSearchBar
  initialSearch={search}
  initialLocation={location}
/>
<div className="quick-filters">
  {/* <button
    className={!jobType ? "active-filter" : ""}
    onClick={() => handleJobTypeFilter("")}
  >
    All Jobs
  </button> */}

  {/* <button
    className={jobType === "Internship" ? "active-filter" : ""}
    onClick={() => handleJobTypeFilter("Internship")}
  >
    Internships
  </button> */}
</div>
          {!loading && !error && (
            <span className="jobs-count">
              {totalJobs} jobs found
            </span>
          )}
        </div>

        {loading && (
          <p className="jobs-status">
            Loading jobs...
          </p>
        )}

        {error && (
          <p className="jobs-status jobs-error">
            {error}
          </p>
        )}

        {!loading && !error && jobs.length === 0 && (
          <p className="jobs-status">
            No jobs found.
          </p>
        )}
        {(search || location) && (
  <p className="active-search-text">
    Showing results
    {search && <> for <strong>"{search}"</strong></>}
    {location && <> in <strong>{location}</strong></>}
  </p>
)}
        {!loading && !error && jobs.length > 0 && (
          <div className="jobs-grid">
            {jobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
              />
            ))}
          </div>
        )}
        {!loading && !error && totalPages > 1 && (
  <div className="pagination">

  <button
    className="page-btn"
    disabled={currentPage === 1}
    onClick={() => handlePageChange(currentPage - 1)}
  >
    ← Previous
  </button>

  <div className="page-numbers">
    {[...Array(totalPages)].map((_, index) => (
      <button
        key={index}
        className={`page-number ${
          currentPage === index + 1 ? "active" : ""
        }`}
        onClick={() => handlePageChange(index + 1)}
      >
        {index + 1}
      </button>
    ))}
  </div>

  <button
    className="page-btn"
    disabled={currentPage === totalPages}
    onClick={() => handlePageChange(currentPage + 1)}
  >
    Next →
  </button>

</div>
)}
      </section>
    </main>
  );
};

export default Jobs;
