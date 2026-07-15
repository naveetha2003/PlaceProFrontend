import { useNavigate } from "react-router-dom";

function ManageJobs() {
  const navigate = useNavigate();

  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      location: "Chennai",
      salary: "8 LPA",
    },
    {
      id: 2,
      title: "React Developer",
      location: "Bangalore",
      salary: "10 LPA",
    },
    {
      id: 3,
      title: "MERN Stack Developer",
      location: "Hyderabad",
      salary: "12 LPA",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Manage Jobs
      </h1>

      <div className="space-y-6 max-w-5xl mx-auto">

        {jobs.map((job) => (

          <div
            key={job.id}
            className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center"
          >

            <div>
              <h2 className="text-xl font-bold">
                {job.title}
              </h2>

              <p>{job.location}</p>

              <p>{job.salary}</p>
            </div>

            <div className="flex gap-3">

              <button
                onClick={() => navigate(`/edit-job/${job.id}`)}
                className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
              >
                Edit
              </button>

              <button
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Delete
              </button>

              <button
                onClick={() => navigate(`/applicants/${job.id}`)}
                className="bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                Applicants
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ManageJobs;