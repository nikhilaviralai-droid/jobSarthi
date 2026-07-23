// import { useState } from "react";
// import "./Hero.css";
// import { useNavigate } from "react-router-dom";
// const Hero = () => {
//   const [search, setSearch] = useState("");
//   const [location, setLocation] = useState("");

//   // const handleSearch = (e) => {
//   //   e.preventDefault();

//   //   console.log("Search:", search);
//   //   console.log("Location:", location);
//   // };
//   const navigate = useNavigate();
//   const handleSearch = (e) => {
//   e.preventDefault();
  

//   const params = new URLSearchParams();

//   if (search.trim()) {
//     params.append("search", search.trim());
//   }

//   if (location.trim()) {
//     params.append("location", location.trim());
//   }

//   navigate(`/jobs?${params.toString()}`);
// };

//   return (
//     <section className="hero">
//       <div className="hero-container">
//         <span className="hero-badge">
//           Fresher Jobs Across India
//         </span>

//         <h1>
//           Your First Job Starts <span>Here</span>
//         </h1>

//         <p className="hero-description">
//           Discover fresher jobs, internships, graduate trainee and entry-level
//           opportunities across India — all in one place.
//         </p>

//         <form className="job-search-form" onSubmit={handleSearch}>
//           <input
//             type="text"
//             placeholder="Job title or keyword"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />

//           <input
//             type="text"
//             placeholder="Location"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//           />

//           <button type="submit">
//             Search Jobs
//           </button>
//         </form>

//         <div className="popular-searches">
//           <span>Popular:</span>
//           <button>Software Developer</button>
//           <button>React</button>
//           <button>Internship</button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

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

    navigate(`/jobs?${params.toString()}`);
  };


const handlePopularSearch = (keyword) => {
  navigate(`/jobs?search=${encodeURIComponent(keyword)}`);
};

  return (
    <section className="hero">
      <div className="hero-container">
        <span className="hero-badge">
          Fresher Jobs Across India
        </span>

        <h1>
          Your First Job Starts <span>Here</span>
        </h1>

        <p className="hero-description">
          Discover fresher jobs, internships, graduate trainee and entry-level
          opportunities across India — all in one place.
        </p>

        <form className="job-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Job title or keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <button type="submit">
            Search Jobs
          </button>
        </form>

        <div className="popular-searches">
  <span>Popular:</span>

  <button onClick={() => handlePopularSearch("Sales")}>
    Sales
  </button>

  <button onClick={() => handlePopularSearch("Intern")}>
    Intern
  </button>

  <button onClick={() => handlePopularSearch("Fresher")}>
    Fresher 
  </button>

  {/* <button onClick={() => handlePopularSearch("Node")}>
    F
  </button> */}

  <button onClick={() => handlePopularSearch("Walk-In")}>
    Walk-In
  </button>
</div>
      </div>
    </section>
  );
};

export default Hero;