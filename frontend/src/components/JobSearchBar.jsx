import { useState } from "react";
import { useNavigate } from "react-router-dom";

const JobSearchBar = ({
  initialSearch = "",
  initialLocation = "",
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [location, setLocation] = useState(initialLocation);

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (search.trim()) {
      params.append("search", search.trim());
    }

    if (location.trim()) {
      params.append("location", location.trim());
    }

    const queryString = params.toString();

    navigate(
      queryString ? `/jobs?${queryString}` : "/jobs"
    );
  };

  return (
    <form className="job-search-form" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Job title or keyword"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="text"
        placeholder="City or location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <button type="submit">
        Search Jobs
      </button>
    </form>
  );
};

export default JobSearchBar;