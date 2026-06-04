import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8080/jobs");
      setJobs(response.data);
      setFeaturedJobs(response.data.slice(0, 6));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    navigate("/jobs", { state: { searchTerm, location } });
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Your Career <span className="highlight">Starts Here</span>
          </h1>
          <p className="hero-subtitle">
            Browse jobs from top companies hiring freshers and graduates right now.
          </p>
          
          {/* Search Box */}
          <div className="search-container">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Job Title, Keyword or Company"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <div className="search-box">
              <span className="search-icon">📍</span>
              <input
                type="text"
                placeholder="City, State, Zip Code or Remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="search-input"
              />
            </div>
            <button onClick={handleSearch} className="search-btn">
              Find Jobs
            </button>
          </div>

          {/* Stats */}
          <div className="stats-container">
            <div className="stat-item">
              <span className="stat-number">10,000+</span>
              <span className="stat-label">Jobs Posted</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">5,000+</span>
              <span className="stat-label">Companies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50,000+</span>
              <span className="stat-label">Candidates</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Jobs Section */}
      <div className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Jobs</h2>
          <p className="section-subtitle">Browse jobs from top companies</p>
          
          <div className="jobs-grid">
            {loading ? (
              <div className="loading-spinner">Loading jobs...</div>
            ) : (
              featuredJobs.map((job) => (
                <div key={job.id} className="job-card" onClick={() => navigate(`/jobs/${job.id}`)}>
                  <div className="job-card-content">
                    <div className="job-icon">💼</div>
                    <h3 className="job-title">{job.title || job.jobTitle}</h3>
                    <p className="job-company">{job.company || "Top Company"}</p>
                    <div className="job-meta">
                      <span>📍 {job.location || "Remote"}</span>
                      <span>💵 {job.salary || "Negotiable"}</span>
                    </div>
                    <span className="job-type">{job.type || "Full-time"}</span>
                  </div>
                </div>
              ))
            )}
          </div>
          
          <button onClick={() => navigate("/jobs")} className="view-all-btn">
            Explore All Jobs →
          </button>
        </div>
      </div>

      {/* Call to Action */}
      <div className="cta-section">
        <div className="container">
          <h2>Ready to start your career journey?</h2>
          <p>Connect with employers hiring freshers across India</p>
          <div className="cta-buttons">
            <button className="cta-primary" onClick={() => navigate("/register")}>
              Register Now
            </button>
            <button className="cta-secondary" onClick={() => navigate("/jobs")}>
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;