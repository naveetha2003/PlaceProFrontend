import { Link } from "react-router-dom";

function RecruiterDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-8">
        Recruiter Dashboard
      </h1>

      {/* Statistics */}

      <div className="grid md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold">
            Total Jobs
          </h2>

          <p className="text-4xl text-blue-700 font-bold mt-4">
            15
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold">
            Applicants
          </h2>

          <p className="text-4xl text-green-600 font-bold mt-4">
            120
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold">
            Selected
          </h2>

          <p className="text-4xl text-purple-600 font-bold mt-4">
            25
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold">
            Pending
          </h2>

          <p className="text-4xl text-red-600 font-bold mt-4">
            35
          </p>
        </div>

      </div>

      {/* Quick Actions */}

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

          <Link
            to="/add-company"
            className="bg-blue-700 text-white text-center py-4 rounded-lg hover:bg-blue-800"
          >
            Add Company
          </Link>

          <Link
            to="/add-job"
            className="bg-green-600 text-white text-center py-4 rounded-lg hover:bg-green-700"
          >
            Add Job
          </Link>

          <Link
            to="/manage-jobs"
            className="bg-purple-600 text-white text-center py-4 rounded-lg hover:bg-purple-700"
          >
            Manage Jobs
          </Link>

          <Link
            to="/applicants/1"
            className="bg-orange-500 text-white text-center py-4 rounded-lg hover:bg-orange-600"
          >
            View Applicants
          </Link>

        </div>

      </div>

    </div>
  );
}

export default RecruiterDashboard;