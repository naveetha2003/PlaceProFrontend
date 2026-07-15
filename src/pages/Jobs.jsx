import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getJobs } from "../services/jobService";

function Jobs() {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);

  const [companySearch, setCompanySearch] = useState("");
  const [roleSearch, setRoleSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    let filtered = jobs;

    if (companySearch) {
      filtered = filtered.filter((job) =>
        job.company.toLowerCase().includes(companySearch.toLowerCase())
      );
    }

    if (roleSearch) {
      filtered = filtered.filter((job) =>
        job.title.toLowerCase().includes(roleSearch.toLowerCase())
      );
    }

    setFilteredJobs(filtered);
  }, [companySearch, roleSearch, jobs]);

  const fetchJobs = async () => {
    try {
      const data = await getJobs();
      setJobs(data);
      setFilteredJobs(data);
    } catch (error) {
      console.log(error);
      alert("Failed to Load Jobs");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-10">
        Available Jobs
      </h1>

      {/* Search */}

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg mb-10">

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Search Company"
            value={companySearch}
            onChange={(e) => setCompanySearch(e.target.value)}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Search Role"
            value={roleSearch}
            onChange={(e) => setRoleSearch(e.target.value)}
            className="border p-3 rounded-lg"
          />

        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {filteredJobs.length === 0 ? (
          <h2 className="text-center text-xl col-span-3">
            No Jobs Found
          </h2>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-bold">
                {job.title}
              </h2>

              <p className="mt-2 text-gray-600">
                <strong>Company:</strong> {job.company}
              </p>

              <p className="text-gray-600">
                <strong>Location:</strong> {job.location}
              </p>

              <p className="text-gray-600">
                <strong>Experience:</strong> {job.experience}
              </p>

              <p className="text-blue-700 font-semibold mt-2">
                Salary: {job.salary}
              </p>

              <button
                onClick={() => navigate(`/job/${job._id}`)}
                className="mt-5 w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800"
              >
                View Details
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Jobs;