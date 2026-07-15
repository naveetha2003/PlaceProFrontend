

function StudentDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      
      <div className="flex-1 p-6">

        <h1 className="text-3xl font-bold mb-8">
          Student Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-xl font-semibold">
              Applied Jobs
            </h2>

            <p className="text-4xl font-bold text-blue-700 mt-4">
              0
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-xl font-semibold">
              Shortlisted
            </h2>

            <p className="text-4xl font-bold text-green-600 mt-4">
              0
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6">
            <h2 className="text-xl font-semibold">
              Interviews
            </h2>

            <p className="text-4xl font-bold text-purple-600 mt-4">
              0
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;