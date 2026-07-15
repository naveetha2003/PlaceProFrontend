import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getJobs } from "../services/jobService";
import { applyJob } from "../services/applicationService";
import { auth } from "../firebase";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const jobs = await getJobs();
      const selectedJob = jobs.find((item) => item._id === id);
      setJob(selectedJob);
    } catch (error) {
      console.log(error);
    }
  };

  const handleApply = async () => {
    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please Login First");
        return;
      }

      const applicationData = {
        studentName: user.displayName || "Student",
        studentEmail: user.email,
        job: job._id,
      };

      await applyJob(applicationData);

      alert("Application Submitted Successfully");
    } catch (error) {
      console.log(error);
      alert("Failed to Apply");
    }
  };

  if (!job) {
    return (
      <div className="text-center mt-20 text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-blue-700">
          {job.title}
        </h1>

        <p className="mt-3">
          <strong>Company:</strong> {job.company}
        </p>

        <p className="mt-2">
          <strong>Location:</strong> {job.location}
        </p>

        <p className="mt-2">
          <strong>Salary:</strong> {job.salary}
        </p>

        <p className="mt-2">
          <strong>Experience:</strong> {job.experience}
        </p>

        <h2 className="text-2xl font-bold mt-8">
          Job Description
        </h2>

        <p className="mt-3">
          {job.description}
        </p>

        <h2 className="text-2xl font-bold mt-8">
          Required Skills
        </h2>

        <ul className="list-disc ml-6 mt-3">
          {job.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>

        <button
          onClick={handleApply}
          className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800"
        >
          Apply Now
        </button>

      </div>
    </div>
  );
}

export default JobDetails;