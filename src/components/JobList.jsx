import { useEffect, useState } from "react";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch jobs");
      }

      const data = await response.json();
      setJobs(data.slice(0, 8)); // show only 8 jobs
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(); // first load

    const intervalId = setInterval(() => {
      fetchJobs(); // auto refresh
    }, 10000); // 10 seconds

    return () => clearInterval(intervalId); // cleanup
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Job Listings</h2>

      {/* Loader */}
      {loading && <p>⏳ Loading jobs...</p>}

      {/* Error */}
      {error && <p style={{ color: "red" }}>❌ {error}</p>}

      {/* Job Data */}
      {!loading && !error && (
        <ul>
          {jobs.map((job) => (
            <li key={job.id} style={{ marginBottom: "12px" }}>
              <strong>{job.title}</strong>
              <p>{job.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default JobList;
