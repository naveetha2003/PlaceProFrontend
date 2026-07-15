import { useState } from "react";
import { addJob } from "../services/jobService";

function AddJob() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    experience: "Fresher",
    skills: "",
    description: "",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const jobData = {
        ...job,
        skills: job.skills.split(",").map((skill) => skill.trim()),
      };

      await addJob(jobData);

      alert("Job Added Successfully!");

      setJob({
        title: "",
        company: "",
        location: "",
        salary: "",
        experience: "Fresher",
        skills: "",
        description: "",
      });
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to Add Job");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Add New Job
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={job.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={job.company}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={job.location}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="salary"
            placeholder="Salary (Example: 8 LPA)"
            value={job.salary}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="experience"
            placeholder="Experience"
            value={job.experience}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (Example: HTML, CSS, React)"
            value={job.skills}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            rows="5"
            name="description"
            placeholder="Job Description"
            value={job.description}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
          >
            Post Job
          </button>

        </form>

      </div>
    </div>
  );
}

export default AddJob;