import { useNavigate } from "react-router-dom";

function JobCard() {
  const navigate = useNavigate();

  const jobs = [
    {
      title: "Frontend Developer",
      company: "Google",
      location: "Bangalore",
    },
    {
      title: "Backend Developer",
      company: "Amazon",
      location: "Hyderabad",
    },
    {
      title: "Full Stack Developer",
      company: "Microsoft",
      location: "Chennai",
    },
    {
      title: "UI/UX Designer",
      company: "Adobe",
      location: "Pune",
    },
    {
      title: "Java Developer",
      company: "Oracle",
      location: "Bangalore",
    },
    {
      title: "React Developer",
      company: "IBM",
      location: "Chennai",
    },
  ];

  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Latest Jobs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {jobs.map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-bold">{job.title}</h3>

              <p className="text-gray-600 mt-2">
                {job.company}
              </p>

              <p className="text-gray-500">
                {job.location}
              </p>

              <button
                onClick={() => navigate("/jobs")}
                className="mt-5 w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800"
              >
                Apply Now
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default JobCard;