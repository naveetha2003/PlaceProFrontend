import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { getApplications } from "../services/applicationService";

function AppliedJobs() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getApplications();

      const user = auth.currentUser;

      if (!user) return;

      const myApplications = data.filter(
        (item) => item.studentEmail === user.email
      );

      setApplications(myApplications);
    } catch (error) {
      console.log(error);
      alert("Failed to Load Applications");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-10">
        Applied Jobs
      </h1>

      <div className="max-w-4xl mx-auto space-y-5">

        {applications.length === 0 ? (
          <h2 className="text-center text-xl">
            No Applied Jobs
          </h2>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-bold">
                  {application.job.title}
                </h2>

                <p className="text-gray-600">
                  {application.job.company}
                </p>
              </div>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                {application.status}
              </span>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default AppliedJobs;