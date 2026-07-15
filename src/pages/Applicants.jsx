import { useEffect, useState } from "react";
import { getApplications, updateStatus } from "../services/applicationService";

function Applicants() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await getApplications();
      setApplications(data);
    } catch (error) {
      console.log(error);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await updateStatus(id, status);
      alert("Status Updated Successfully");
      fetchApplications();
    } catch (error) {
      console.log(error);
      alert("Failed to Update Status");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Applicants
      </h1>

      <div className="space-y-6 max-w-5xl mx-auto">

        {applications.length === 0 ? (
          <h2 className="text-center text-xl">
            No Applications
          </h2>
        ) : (
          applications.map((application) => (
            <div
              key={application._id}
              className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center"
            >
              <div>
                <h2 className="text-xl font-bold">
                  {application.studentName}
                </h2>

                <p>{application.studentEmail}</p>

                <p>
                  <strong>Job:</strong> {application.job.title}
                </p>

                <p>
                  <strong>Status:</strong> {application.status}
                </p>
              </div>

              <div className="flex gap-3">

                <button
                  onClick={() =>
                    changeStatus(application._id, "Shortlisted")
                  }
                  className="bg-green-600 text-white px-4 py-2 rounded-lg"
                >
                  Shortlist
                </button>

                <button
                  onClick={() =>
                    changeStatus(application._id, "Rejected")
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  Reject
                </button>

                <button
                  onClick={() =>
                    changeStatus(application._id, "Selected")
                  }
                  className="bg-blue-700 text-white px-4 py-2 rounded-lg"
                >
                  Select
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Applicants;